/**
 * Tesseract.js engine (OMX-005). Exactly one worker, lazily created and reused.
 * All assets (worker, WASM core, tha+eng traineddata) are served from our own origin
 * under `${BASE_URL}tesseract/` — copied from pinned npm packages at build time (ADR-0001).
 */
import type { Page, RecognizeOptions, Worker } from 'tesseract.js';
import { findAmountRegion, hasAmount, type OcrLine } from '../../domain/slip/amountRegion';
import { cropImage, preprocessImage } from './preprocess';
import { coreFile, downloadReader } from './readerFiles';
import { OcrError, type OcrEngine, type OcrProgress, type OcrResult } from './types';

const LANGS = 'tha+eng';

function assetUrl(path: string): string {
  return new URL(`${import.meta.env.BASE_URL}tesseract/${path}`, window.location.href).href;
}

function linesOf(data: Page): OcrLine[] {
  return (data.blocks ?? []).flatMap((b) =>
    b.paragraphs.flatMap((p) =>
      p.lines.map((l) => ({
        text: l.text,
        words: l.words.map((w) => ({ text: w.text, ...w.bbox })),
      })),
    ),
  );
}

/** Digit height of the second read: not the size of the first, so the same slip-up is unlikely. */
const REREAD_HEIGHT = 48;
/** BUG-057: it normally takes well under a second; after this the worker counts as stuck. */
export const REREAD_TIMEOUT_MS = 10_000;
const TIMED_OUT = Symbol('timed out');

type Reread = Pick<OcrResult, 'amountReread' | 'amountRereadConfidence'>;
const UNCHECKED: Reread = { amountReread: null };

/**
 * BUG-048: read the amount again, alone. The first read sees it in one row with the QR code, which
 * can add or change digits, and the text alone cannot show that. Never fails the slip: UNCHECKED means
 * the amount could not be checked (BUG-057), {} that the slip has no amount to check.
 */
async function rereadAmount(
  w: Worker,
  data: Page,
  canvas: HTMLCanvasElement | null,
): Promise<Reread> {
  try {
    if (!canvas) return UNCHECKED;
    const region = findAmountRegion(linesOf(data), canvas.width);
    if (!region) return hasAmount(data.text ?? '') ? UNCHECKED : {};
    const word = region.kind === 'word';
    const height = region.y1 - region.y0;
    const crop = await cropImage(
      canvas,
      region,
      word ? height * 0.4 : 0,
      word ? REREAD_HEIGHT / height : 1,
    );
    if (!crop) return UNCHECKED;
    // Tesseract variables given here apply to this call only (7 = one line, 6 = a block).
    const options = { tessedit_pageseg_mode: word ? '7' : '6' } as Partial<RecognizeOptions>;
    const second = (await w.recognize(crop, options)).data;
    return { amountReread: second.text ?? '', amountRereadConfidence: second.confidence };
  } catch {
    return UNCHECKED;
  }
}

function withTimeout<T>(job: Promise<T>, ms: number): Promise<T | typeof TIMED_OUT> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<typeof TIMED_OUT>((resolve) => {
    timer = setTimeout(() => resolve(TIMED_OUT), ms);
  });
  return Promise.race([job, timeout]).finally(() => clearTimeout(timer));
}

export function createTesseractEngine(): OcrEngine {
  let worker: Worker | null = null;
  let workerPromise: Promise<Worker> | null = null;
  /** The load that may set `worker`; a cancelled one may not. */
  let loading: object | null = null;
  let listener: ((p: OcrProgress) => void) | null = null;
  let ready = false;

  async function getWorker(): Promise<Worker> {
    if (worker) return worker;
    if (!workerPromise) {
      const load = {};
      loading = load;
      workerPromise = (async () => {
        const { createWorker, OEM } = await import('tesseract.js');
        let downloaded = 0;
        await downloadReader(assetUrl, (progress) => {
          downloaded = progress;
          if (loading === load) listener?.({ phase: 'loadingModel', progress });
        });
        if (loading !== load) throw new OcrError('cancelled');
        const w = await createWorker(LANGS, OEM.LSTM_ONLY, {
          workerPath: assetUrl('worker.min.js'),
          corePath: assetUrl(coreFile()),
          langPath: assetUrl('lang'),
          gzip: true,
          // Load the worker script directly (same origin) instead of via a blob: URL.
          workerBlobURL: false,
          logger: (m: { status: string; progress: number }) => {
            if (!listener || loading !== load) return;
            if (m.status === 'recognizing text')
              listener({ phase: 'recognizing', progress: m.progress });
            else listener({ phase: 'loadingModel', progress: downloaded });
          },
        });
        // Slips are mostly sparse blocks of text.
        await w.setParameters({ preserve_interword_spaces: '1' });
        if (loading !== load) {
          // Cancelled while it was loading, and another one may be there by now.
          void w.terminate().catch(() => undefined);
          throw new OcrError('cancelled');
        }
        worker = w;
        ready = true;
        return w;
      })().catch((e: unknown) => {
        if (loading === load) workerPromise = null;
        throw e instanceof OcrError ? e : new OcrError('model', String(e));
      });
    }
    return workerPromise;
  }

  /** A stuck worker would block every later slip: drop it, the next slip starts a new one. */
  function discard(w: Worker): void {
    if (worker === w) {
      worker = null;
      workerPromise = null;
      ready = false;
      void w.terminate().catch(() => undefined);
    }
  }

  return {
    name: 'tesseract',
    isReady: () => ready,
    async recognize(image, _fileName, onProgress) {
      listener = onProgress;
      const prepared = await preprocessImage(image);
      if (!ready) onProgress({ phase: 'loadingModel', progress: 0 });
      const w = await getWorker();
      onProgress({ phase: 'recognizing', progress: 0 });
      try {
        const { data } = await w.recognize(prepared.blob, {}, { text: true, blocks: true });
        listener = null; // the second read must not move the progress bar back
        const second = await withTimeout(rereadAmount(w, data, prepared.canvas), REREAD_TIMEOUT_MS);
        if (second === TIMED_OUT) discard(w);
        const reread = second === TIMED_OUT ? UNCHECKED : second;
        onProgress({ phase: 'recognizing', progress: 1 });
        return { text: data.text ?? '', confidence: data.confidence ?? 0, ...reread };
      } catch (e) {
        throw new OcrError('corrupt', String(e));
      } finally {
        listener = null;
      }
    },
    async terminate() {
      const w = worker;
      worker = null;
      workerPromise = null;
      loading = null;
      ready = false;
      listener = null;
      if (w) await w.terminate();
    },
  };
}
