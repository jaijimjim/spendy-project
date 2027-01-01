/** A reader that hangs must not stop the slips behind it. Synthetic, no real OCR. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STALL_MS, withStallGuard } from './stallGuard';
import type { OcrEngine, OcrProgress, OcrResult } from './types';

let visible: DocumentVisibilityState = 'visible';
beforeEach(() => {
  visible = 'visible';
  vi.useFakeTimers();
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visible);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function setUp() {
  let progress: (p: OcrProgress) => void = () => undefined;
  let finish: (r: OcrResult) => void = () => undefined;
  const terminate = vi.fn(async () => undefined);
  const engine: OcrEngine = {
    name: 'tesseract',
    isReady: () => false,
    recognize: (_i, _n, onProgress) => {
      progress = onProgress;
      return new Promise((resolve) => (finish = resolve));
    },
    terminate,
  };
  const guarded = withStallGuard(engine);
  const seen = vi.fn();
  const state = { value: 'reading' as unknown };
  const read = () => {
    state.value = 'reading';
    void guarded.recognize(new Blob(), 'a.png', seen).then(
      () => (state.value = 'done'),
      (e: { reason: string }) => (state.value = e.reason),
    );
  };
  read();
  return {
    guarded,
    terminate,
    seen,
    state,
    read,
    move: () => progress({ phase: 'loadingModel', progress: 0.5 }),
    finish: () => finish({ text: '', confidence: 0 }),
  };
}
const wait = (ms: number) => vi.advanceTimersByTimeAsync(ms);

describe('a reader without progress', () => {
  it('is dropped after 60 seconds and the slip can be tried again', async () => {
    const t = setUp();
    await wait(STALL_MS - 1000);
    expect(t.state.value).toBe('reading');
    await wait(1000);
    expect(t.state.value).toBe('stalled');
    expect(t.terminate).toHaveBeenCalledTimes(1);
    t.move(); // the dropped reader has nothing more to say
    expect(t.seen).not.toHaveBeenCalled();
    t.read();
    t.finish();
    await wait(0);
    expect(t.state.value).toBe('done');
  });

  it('every progress report starts the 60 seconds again', async () => {
    const t = setUp();
    for (let i = 0; i < 4; i++) {
      await wait(STALL_MS - 1000);
      t.move();
    }
    expect(t.state.value).toBe('reading');
    expect(t.seen).toHaveBeenCalledTimes(4);
  });

  it('time in a hidden tab does not count', async () => {
    const t = setUp();
    await wait(30_000);
    visible = 'hidden';
    await wait(STALL_MS * 10);
    visible = 'visible';
    await wait(29_000);
    expect(t.state.value).toBe('reading');
    await wait(1000);
    expect(t.state.value).toBe('stalled');
  });

  it('a finished or cancelled slip never stops the reader of the next one', async () => {
    const done = setUp();
    done.finish();
    const cancelled = setUp();
    await cancelled.guarded.terminate();
    await wait(STALL_MS * 2);
    expect(done.terminate).not.toHaveBeenCalled();
    expect(cancelled.terminate).toHaveBeenCalledTimes(1); // the cancel itself
  });
});
