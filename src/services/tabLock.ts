/**
 * BUG-076: "check what is saved, then save" in one tab at a time. Without Web Locks (or when the
 * tab that holds the lock does not answer) it runs at once: it still reads the latest data first,
 * and only a save in the very same moment could slip through.
 */
const NAME = 'spendy.save';
const MAX_WAIT_MS = 3000;
/** Another tab sees a localStorage write a moment later: keep it waiting until then. */
const SETTLE_MS = 100;

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function withTabLock<T>(job: () => T): Promise<T> {
  const locks = typeof navigator === 'undefined' ? undefined : navigator.locks;
  if (!locks) return job();
  const giveUp = new AbortController();
  const timer = setTimeout(() => giveUp.abort(), MAX_WAIT_MS);
  return new Promise<T>((resolve, reject) => {
    let started = false;
    const run = () => {
      started = true;
      clearTimeout(timer);
      try {
        resolve(job());
      } catch (e) {
        reject(e instanceof Error ? e : new Error(String(e)));
      }
    };
    locks
      .request(NAME, { signal: giveUp.signal }, () => {
        run();
        return sleep(SETTLE_MS);
      })
      .catch(() => {
        if (!started) run();
      });
  });
}
