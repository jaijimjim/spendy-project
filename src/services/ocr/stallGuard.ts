/**
 * OMX-066b: the first read and the model load had no time limit, so one stuck worker stopped the
 * whole queue for good. Wraps the engine instead of changing how it reads.
 */
import { OcrError, type OcrEngine } from './types';

/** No progress at all for this long, while the user can see the tab. */
export const STALL_MS = 60_000;
const TICK_MS = 1000;

export function withStallGuard(engine: OcrEngine): OcrEngine {
  const watching = new Set<() => void>();
  return {
    ...engine,
    recognize(image, fileName, onProgress) {
      return new Promise((resolve, reject) => {
        let idle = 0;
        const stop = () => {
          clearInterval(timer);
          watching.delete(stop);
        };
        // Counted in ticks, not by the clock: a hidden or sleeping tab adds nothing.
        const timer = setInterval(() => {
          if (document.visibilityState !== 'visible') return;
          idle += TICK_MS;
          if (idle < STALL_MS) return;
          stop();
          void engine.terminate().catch(() => undefined);
          reject(new OcrError('stalled'));
        }, TICK_MS);
        watching.add(stop);
        engine
          .recognize(image, fileName, (p) => {
            if (!watching.has(stop)) return;
            idle = 0;
            onProgress(p);
          })
          .then(resolve, reject)
          .finally(stop);
      });
    },
    terminate() {
      for (const stop of [...watching]) stop();
      return engine.terminate();
    },
  };
}
