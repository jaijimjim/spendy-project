/**
 * QA, BUG-048 re-test: what is left after the second read of the amount. Synthetic text only.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { findAmountRegion, type OcrLine } from '../../domain/slip/amountRegion';
import { parseSlip } from '../../domain/slip/parseSlip';
import { createTesseractEngine, REREAD_TIMEOUT_MS } from './tesseractEngine';
import type { OcrResult } from './types';

const { recognize, terminate, createWorker, preprocessImage, cropImage } = vi.hoisted(() => ({
  recognize: vi.fn(),
  terminate: vi.fn(async () => undefined),
  createWorker: vi.fn(),
  preprocessImage: vi.fn(),
  cropImage: vi.fn(),
}));
vi.mock('tesseract.js', () => ({ OEM: { LSTM_ONLY: 1 }, createWorker }));
vi.mock('./readerFiles', () => ({ coreFile: () => 'core', downloadReader: async () => undefined }));
vi.mock('./preprocess', () => ({ preprocessImage, cropImage }));

beforeEach(() => {
  vi.clearAllMocks();
  recognize.mockReset();
  createWorker.mockImplementation(async () => ({
    recognize,
    terminate,
    setParameters: async () => undefined,
  }));
  preprocessImage.mockResolvedValue({ blob: new Blob(), canvas: { width: 1000, height: 1000 } });
  cropImage.mockResolvedValue(new Blob());
});
afterEach(() => vi.useRealTimers());

const slip = (amount: string[], fee = '0.00 บาท') => [
  'โอนเงินสำเร็จ',
  '13 พ.ย. 69 14:35 น.',
  'นาย ทดสอบ ก',
  'XXX-X-X1111-X',
  'จำนวน',
  ...amount,
  'ค่าธรรมเนียม',
  fee,
];
/** 10 px per character, one line every 50 px; `lost` leaves the space of a line OCR did not see. */
const layout = (lines: string[], lost = -1): OcrLine[] =>
  lines.map((text, i) => {
    const y0 = (lost >= 0 && i >= lost ? i + 1 : i) * 50;
    return {
      text,
      words: [...text.matchAll(/\S+/g)].map((m) => ({
        text: m[0],
        x0: m.index * 10,
        x1: (m.index + m[0].length) * 10,
        y0,
        y1: y0 + 30,
      })),
    };
  });

const firstRead = (lines: string[]) => ({
  data: {
    text: lines.join('\n'),
    confidence: 90,
    blocks: [
      {
        paragraphs: [
          {
            lines: layout(lines).map((l) => ({
              text: l.text,
              words: l.words.map(({ text, ...bbox }) => ({ text, bbox })),
            })),
          },
        ],
      },
    ],
  },
});
const run = (engine = createTesseractEngine()) =>
  engine.recognize(new Blob(), 'a.png', () => undefined);
const outcome = (r: OcrResult) => {
  const p = parseSlip(r.text, '2026-12-31', r.amountReread, r.amountRereadConfidence);
  return { satang: p.amountSatang, warned: p.flags.amountFallback || p.flags.noAmount };
};

async function readSlip(lines: string[], second: () => Promise<unknown>) {
  recognize.mockResolvedValueOnce(firstRead(lines));
  recognize.mockImplementationOnce(second);
  const r = await run();
  expect(recognize).toHaveBeenCalledTimes(2);
  return outcome(r);
}

describe('BUG-048 through the engine', () => {
  it('a different second read is flagged', async () => {
    const r = await readSlip(slip(['920.00 บาท']), async () => ({ data: { text: '120.00' } }));
    expect(r).toEqual({ satang: 12000, warned: true });
  });
  it('an empty second read is flagged', async () => {
    const r = await readSlip(slip(['920.00 บาท']), async () => ({ data: { text: '' } }));
    expect(r).toEqual({ satang: 92000, warned: true });
  });
  it('BUG-057: a second read that fails is flagged, the amount was not checked', async () => {
    const r = await readSlip(slip(['920.00 บาท']), () => Promise.reject(new Error('worker')));
    expect(r).toEqual({ satang: 92000, warned: true });
  });
});

describe('BUG-057: the amount could not be checked', () => {
  const lines = slip(['920.00 บาท']);
  const unchecked = { satang: 92000, warned: true };

  it.each([
    ['the crop is empty', () => cropImage.mockResolvedValue(null)],
    ['the crop fails', () => cropImage.mockRejectedValue(new Error('canvas'))],
    [
      'there is no canvas',
      () => preprocessImage.mockResolvedValue({ blob: new Blob(), canvas: null }),
    ],
  ])('is flagged when %s', async (_name, arrange) => {
    arrange();
    recognize.mockResolvedValueOnce(firstRead(lines));
    expect(outcome(await run())).toEqual(unchecked);
  });

  it('is flagged when the second read hangs, and the next slip gets a fresh worker', async () => {
    vi.useFakeTimers();
    const engine = createTesseractEngine();
    recognize.mockResolvedValueOnce(firstRead(lines));
    recognize.mockImplementationOnce(() => new Promise(() => undefined));
    const pending = run(engine);
    await vi.advanceTimersByTimeAsync(REREAD_TIMEOUT_MS);
    expect(outcome(await pending)).toEqual(unchecked);
    expect(terminate).toHaveBeenCalledTimes(1);
    expect(engine.isReady()).toBe(false);

    recognize.mockResolvedValueOnce(firstRead(lines));
    recognize.mockResolvedValueOnce({ data: { text: '920.00' } });
    expect(outcome(await run(engine))).toEqual({ satang: 92000, warned: false });
    expect(createWorker).toHaveBeenCalledTimes(2);
  });

  it('a cancelled second read does not stop the worker of the next slip', async () => {
    vi.useFakeTimers();
    const engine = createTesseractEngine();
    recognize.mockResolvedValueOnce(firstRead(lines));
    recognize.mockImplementationOnce(() => new Promise(() => undefined));
    void run(engine);
    await vi.advanceTimersByTimeAsync(0);
    await engine.terminate();
    recognize.mockResolvedValueOnce(firstRead(lines));
    recognize.mockResolvedValueOnce({ data: { text: '920.00' } });
    await run(engine);
    await vi.advanceTimersByTimeAsync(REREAD_TIMEOUT_MS);
    expect(engine.isReady()).toBe(true);
    expect(terminate).toHaveBeenCalledTimes(1);
  });

  it('is flagged when the spot of the amount is unknown', async () => {
    const first = firstRead(lines);
    first.data.blocks = [];
    recognize.mockResolvedValueOnce(first);
    expect(outcome(await run())).toEqual(unchecked);
  });
  it('a slip without any amount needs no second read', async () => {
    recognize.mockResolvedValueOnce(firstRead(['โอนเงินสำเร็จ', '13 พ.ย. 69 14:35 น.']));
    const r = await run();
    expect(r.amountReread).toBeUndefined();
    expect(outcome(r)).toEqual({ satang: null, warned: true });
  });

  it('is not flagged when the second read agrees', async () => {
    const r = await readSlip(lines, async () => ({ data: { text: '920.00' } }));
    expect(r).toEqual({ satang: 92000, warned: false });
  });
  it('is not flagged when no second read was asked for', () => {
    expect(outcome({ text: lines.join('\n'), confidence: 90 }).warned).toBe(false);
  });
});

describe('BUG-056: both reads agree but the second one is not sure', () => {
  const read = (text: string, confidence: number) =>
    readSlip(slip(['890.00 บาท']), async () => ({ data: { text, confidence } }));

  it('is flagged when the confidence is low', async () => {
    expect(await read('890.00', 74)).toEqual({ satang: 89000, warned: true });
  });
  it('is not flagged when the confidence is normal', async () => {
    expect(await read('890.00', 90)).toEqual({ satang: 89000, warned: false });
  });
  it('still uses a different second read', async () => {
    expect(await read('390.00', 74)).toEqual({ satang: 39000, warned: true });
  });
});

describe('BUG-058: amount line lost and the fee is not 0', () => {
  it('is at least flagged', () => {
    const p = parseSlip(slip([], '10.00 บาท').join('\n'), '2026-12-31', '10.00');
    expect(p.flags.amountFallback).toBe(true);
  });
  it('looks again at the space above the fee, not at the fee', () => {
    const region = findAmountRegion(layout(slip([], '10.00 บาท'), 5), 1000);
    expect(region?.kind).toBe('gap');
  });
  it.each([
    ['fee', 'ค่าธรรมเนียม'],
    ['balance', 'ยอดเงินคงเหลือ'],
  ])('leaves the amount empty: the number under the %s label is not the amount', (_n, label) => {
    const p = parseSlip(['โอนเงินสำเร็จ', 'จำนวน', label, '10.00 บาท'].join('\n'), '2026-12-31');
    expect(p.amountSatang).toBeNull();
    expect(p.flags.noAmount).toBe(true);
  });
  it('leaves it empty with OCR junk between the fee label and the fee', () => {
    const p = parseSlip('โอนเงินสำเร็จ\nจำนวน\nค่าธรรมเนียม\n[EE\n10.00 บาท', '2026-12-31');
    expect(p.amountSatang).toBeNull();
  });
  it('still uses another amount on the slip', () => {
    const two = 'โอนเงินสำเร็จ\nจำนวน\nค่าธรรมเนียม\n10.00 บาท\n120.00 บาท';
    expect(parseSlip(two, '2026-12-31').amountSatang).toBe(12000);
    const oneLine = 'โอนเงินสำเร็จ\nค่าธรรมเนียม 10.00 บาท\n120.00 บาท';
    expect(parseSlip(oneLine, '2026-12-31').amountSatang).toBe(12000);
  });
  it('uses the second read of the lost line', async () => {
    const lines = slip([], '10.00 บาท');
    const first = firstRead(lines);
    first.data.blocks[0]!.paragraphs[0]!.lines = layout(lines, 5).map((l) => ({
      text: l.text,
      words: l.words.map(({ text, ...bbox }) => ({ text, bbox })),
    }));
    recognize.mockResolvedValueOnce(first);
    recognize.mockResolvedValueOnce({ data: { text: '120.00 บาท' } });
    expect(outcome(await run())).toEqual({ satang: 12000, warned: true });
  });
});

describe('OMX-066b: a worker that hangs while loading', () => {
  it('is replaced; when it turns up late it is thrown away', async () => {
    const engine = createTesseractEngine();
    const late = { recognize: vi.fn(), terminate: vi.fn(async () => undefined) };
    let arrive: (w: unknown) => void = () => undefined;
    createWorker.mockImplementationOnce(() => new Promise((r) => (arrive = r)));
    const first = run(engine).catch((e: { reason: string }) => e.reason);
    await vi.waitFor(() => expect(createWorker).toHaveBeenCalledTimes(1));
    await engine.terminate();

    const lines = slip(['920.00 บาท']);
    recognize.mockResolvedValueOnce(firstRead(lines));
    recognize.mockResolvedValueOnce({ data: { text: '920.00' } });
    expect(outcome(await run(engine))).toEqual({ satang: 92000, warned: false });
    arrive({ ...late, setParameters: async () => undefined });
    expect(await first).toBe('cancelled');
    expect(late.terminate).toHaveBeenCalledTimes(1);
    expect(engine.isReady()).toBe(true); // the new worker stays
  });
});
