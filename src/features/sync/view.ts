/** What the sync bar on Home says, from the store and the queue (design omx-066-sync, 3, 4 and 7). */
import { processingCount, type QueueItem } from '../../store/queueStore';
import type { LastRun, SyncPhase } from '../../store/folderSyncStore';

export type SyncBar =
  | { kind: 'grant' | 'denied' | 'deniedAgain' | 'error' }
  | {
      kind: 'reading' | 'found';
      /** Slips the user still has to look at. */
      total: number;
      /** Of those, the ones that could not be read (BUG-079): not called new slips. */
      failed: number;
      /** Read and waiting in Review. */
      ready: number;
      /** 1-based slip being read. */
      index: number;
      /** The reader itself is still on its way (BUG-077): how much of it has come in, 0–100. */
      loading: number | null;
      /** How far the slips are, 0–100, with the part of the one being read. */
      percent: number;
      /** Left in the folders because the queue is full. */
      rest: number;
      /** `rest` is not exact yet. */
      counting: boolean;
      folders: { name: string; count: number }[];
    };

export interface SyncViewInput {
  phase: SyncPhase;
  last: (Pick<LastRun, 'remaining'> & Partial<LastRun>) | null;
  requests: readonly string[];
  showSkipped: boolean;
  paused: boolean;
}

export function syncBar(s: SyncViewInput, queue: readonly QueueItem[]): SyncBar | null {
  const rest = s.last?.remaining ?? 0;
  const open = queue.filter(
    (i) => i.status !== 'cancelled' && (s.showSkipped || i.decision !== 'skipped'),
  );
  // With slips left behind, everything in the full queue has to go first — also hand-picked ones.
  const mine = rest > 0 ? open : open.filter((i) => i.syncKey);
  if (mine.length) {
    const busy = processingCount(mine);
    const folders = new Map<string, number>();
    const now = queue.find((i) => i.status === 'loadingModel' || i.status === 'recognizing');
    const part = now?.status === 'recognizing' && mine.includes(now) ? now.progress / 100 : 0;
    for (const i of mine)
      if (i.folder && i.status !== 'failed')
        folders.set(i.folder, (folders.get(i.folder) ?? 0) + 1);
    return {
      kind: busy ? 'reading' : 'found',
      total: mine.length,
      failed: mine.filter((i) => i.status === 'failed').length,
      ready: mine.filter((i) => i.status === 'done').length,
      index: Math.min(mine.length, mine.length - busy + 1),
      loading: busy && now?.status === 'loadingModel' ? now.progress : null,
      percent: Math.round(((mine.length - busy + part) / mine.length) * 100),
      rest,
      counting: !!s.last?.counting,
      folders: [...folders].map(([name, count]) => ({ name, count })),
    };
  }
  if (s.paused) return null;
  if (s.phase === 'needsGesture')
    // asked and closed without an answer: the same way on as a refusal
    return { kind: s.requests.at(-1)?.endsWith('→prompt') ? 'denied' : 'grant' };
  if (s.phase === 'denied')
    return { kind: s.requests.at(-1)?.startsWith('denied→denied') ? 'deniedAgain' : 'denied' };
  if (s.phase === 'error') return { kind: 'error' };
  return null;
}
