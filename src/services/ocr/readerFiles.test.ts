/** BUG-078: a slow download is progress, not a reader that hangs. Synthetic server. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { coreFile, downloadReader, FILE_BYTES } from './readerFiles';
import { STALL_MS, withStallGuard } from './stallGuard';
import type { OcrEngine } from './types';

const PIECE = 16 * 1024;
let asked: { url: string; signal: AbortSignal }[] = [];
/** ms between two pieces; null = the connection is dead. */
let every: number | null = 1000;

beforeEach(() => {
  vi.useFakeTimers();
  asked = [];
  every = 1000;
  vi.stubGlobal('fetch', async (url: string, { signal }: { signal: AbortSignal }) => {
    asked.push({ url, signal });
    let left = Math.ceil(FILE_BYTES[url]! / PIECE);
    const read = () =>
      new Promise((resolve, reject) => {
        signal.addEventListener('abort', () => reject(new Error('aborted')));
        if (every === null) return;
        setTimeout(
          () => resolve(left-- > 0 ? { value: new Uint8Array(PIECE) } : { done: true }),
          every,
        );
      });
    return { ok: true, body: { getReader: () => ({ read }) } };
  });
});
afterEach(async () => {
  await vi.advanceTimersByTimeAsync(STALL_MS * 20);
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

/** The engine as far as loading goes, behind the real 60-second guard. */
const guarded = () =>
  withStallGuard({
    name: 'tesseract',
    isReady: () => false,
    terminate: async () => undefined,
    async recognize(_image, _name, onProgress) {
      await downloadReader(
        (f) => f,
        (progress) => onProgress({ phase: 'loadingModel', progress }),
      );
      return { text: 'ok', confidence: 90 };
    },
  } satisfies OcrEngine);

function read(engine: OcrEngine) {
  const state = { value: 'reading', progress: [] as number[] };
  void engine
    .recognize(new Blob(), 'a.png', (p) => state.progress.push(p.progress))
    .then(
      () => (state.value = 'done'),
      (e: { reason: string }) => (state.value = e.reason),
    );
  return state;
}

describe('downloading the reader', () => {
  it('at 16 KB a second it takes minutes, moves all the time and is not cut off', async () => {
    const s = read(guarded());
    await vi.advanceTimersByTimeAsync(3 * 60_000);
    expect(s.value).toBe('reading');
    expect(s.progress).toEqual([...s.progress].sort((a, b) => a - b));
    expect(s.progress.at(-1)).toBeGreaterThan(0.5);
    await vi.advanceTimersByTimeAsync(2 * 60_000);
    expect(s).toMatchObject({ value: 'done' });
    expect(s.progress.at(-1)).toBe(1);
  });

  it('a dead connection is cut off after 60 seconds; the next slip starts a new download', async () => {
    every = null;
    const engine = guarded();
    const first = read(engine);
    await vi.advanceTimersByTimeAsync(STALL_MS);
    expect(first.value).toBe('stalled');
    every = 1;
    const second = read(engine);
    await vi.advanceTimersByTimeAsync(STALL_MS);
    expect(second.value).toBe('done');
    expect(asked).toHaveLength(8);
    expect(asked.slice(0, 4).every((a) => a.signal.aborted)).toBe(true);
  });

  it('after a cancel the next slip goes on with the same download', async () => {
    const engine = guarded();
    read(engine);
    await vi.advanceTimersByTimeAsync(60_000);
    await engine.terminate();
    await vi.advanceTimersByTimeAsync(5000);
    const next = read(engine);
    await vi.advanceTimersByTimeAsync(0);
    expect(next.progress[0]).toBeGreaterThan(0.2);
    await vi.advanceTimersByTimeAsync(4 * 60_000);
    expect(next.value).toBe('done');
    expect(asked).toHaveLength(4);
  });

  it('files that cannot be fetched are left to tesseract.js', async () => {
    vi.stubGlobal('fetch', () => Promise.reject(new TypeError('offline')));
    await downloadReader((f) => f, vi.fn());
  });
});

it('has a size for the build this device gets', () => {
  expect(Object.keys(FILE_BYTES)).toContain(coreFile());
});
