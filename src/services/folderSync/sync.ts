/**
 * OMX-066a spike — pure folder-sync logic (no DOM, no IndexedDB): which sub-folders to open, which
 * files are new, dedupe, permission and missing-folder handling. Read-only: nothing here writes,
 * moves or deletes a file, and nothing leaves the device.
 */
import type {
  DirHandleLike,
  FileLike,
  FolderReport,
  FolderStatus,
  PermState,
  PickedSlip,
  ScanResult,
  SyncConfig,
  SyncState,
} from './types';

/** Ticked by default when found under `Pictures`. */
export const DEFAULT_SLIP_FOLDERS = ['K PLUS', 'Krungthai NEXT', 'MAKE by KBank'] as const;

/**
 * Not ready for sync (QA, OMX-057 AC1b): PaoTang can read a wrong amount without a warning (BUG-040)
 * and is counted twice together with top-ups (BUG-044). Never ticked, opened or added.
 */
export const LOCKED_FOLDERS = ['Krungsri', 'PaoTang'] as const;

export const FIRST_SYNC_DAYS = 30;
const DAY_MS = 86_400_000;
const MAX_KNOWN_HASHES = 3000;
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

/** Case- and whitespace-insensitive folder key ("MAKE by KBank" = "makebykbank"). */
export const folderKey = (name: string): string => name.toLowerCase().replace(/\s+/g, '');

export function isLockedFolder(name: string): boolean {
  const k = folderKey(name);
  return LOCKED_FOLDERS.some((d) => folderKey(d) === k);
}

export function isDefaultSlipFolder(name: string): boolean {
  const k = folderKey(name);
  return DEFAULT_SLIP_FOLDERS.some((d) => folderKey(d) === k);
}

/**
 * Lists the sub-folder NAMES of the picked parent. Only reads the parent's directory listing —
 * never opens a sub-folder or a file (LINE, Messenger… stay untouched).
 */
export async function listSubfolders(root: DirHandleLike): Promise<string[]> {
  const names: string[] = [];
  for await (const entry of root.values()) if (entry.kind === 'directory') names.push(entry.name);
  return names.sort((a, b) => a.localeCompare(b));
}

export const defaultSelection = (names: readonly string[]): string[] =>
  names.filter(isDefaultSlipFolder);

/** Handles whose permission decides whether a scan may run. */
export const permissionHandles = (c: SyncConfig): DirHandleLike[] =>
  c.mode === 'root' ? [c.root] : c.folders;

/**
 * Worst permission over the config's handles. `interactive` = we are inside a user gesture and may
 * call requestPermission (the browser shows its prompt); otherwise only queryPermission is used.
 */
export async function checkPermission(
  c: SyncConfig,
  interactive: boolean,
  onRequest?: (before: PermState, after: PermState) => void,
): Promise<PermState> {
  let worst: PermState = 'granted';
  for (const h of permissionHandles(c)) {
    let p: PermState = (await h.queryPermission?.({ mode: 'read' })) ?? 'granted';
    if (p === 'prompt' && interactive && h.requestPermission) {
      const after = await h.requestPermission({ mode: 'read' });
      onRequest?.(p, after);
      p = after;
    }
    if (p === 'denied') return 'denied';
    if (p === 'prompt') worst = 'prompt';
  }
  return worst;
}

function statusOf(e: unknown): FolderStatus {
  const name = (e as { name?: string } | null)?.name;
  if (name === 'NotFoundError') return 'missing';
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'denied';
  return 'error';
}

/** The folders a scan opens: ticked sub-folders of the parent, or the individually picked ones. */
async function resolveSources(
  c: SyncConfig,
): Promise<{ name: string; dir: DirHandleLike | null; status: FolderStatus }[]> {
  if (c.mode === 'folders')
    return c.folders
      .filter((dir) => !isLockedFolder(dir.name))
      .map((dir) => ({ name: dir.name, dir, status: 'ok' }));
  const out = [];
  for (const name of c.selected.filter((n) => !isLockedFolder(n))) {
    try {
      out.push({ name, dir: await c.root.getDirectoryHandle(name), status: 'ok' as const });
    } catch (e) {
      out.push({ name, dir: null, status: statusOf(e) });
    }
  }
  return out;
}

const fileKey = (folder: string, f: { name: string; size: number; lastModified: number }) =>
  `${folderKey(folder)}|${f.name}|${f.size}|${f.lastModified}`;
const keyTime = (key: string) => Number(key.slice(key.lastIndexOf('|') + 1));
const keyFolder = (key: string) => key.slice(0, key.indexOf('|'));

/** Mark files as finished: they are never pulled again. */
export function markDone(
  state: SyncState,
  items: readonly { key: string; hash: string }[],
): SyncState {
  return {
    ...state,
    done: [...new Set([...state.done, ...items.map((i) => i.key)])],
    hashes: [...new Set([...state.hashes, ...items.map((i) => i.hash)])].slice(-MAX_KNOWN_HASHES),
  };
}

export interface ScanOptions {
  now: number;
  /** How many slips the queue can take right now (MAX_QUEUE − items already queued). */
  limit: number;
  /** Hashes of saved transactions (slip.imageHash) — finished, never queued again. */
  savedHashes?: ReadonlySet<string>;
  /** Files pulled earlier that still wait in the queue / Review — skipped, but not finished. */
  queuedKeys?: ReadonlySet<string>;
  /** Hashes of everything in the queue, incl. images the user picked by hand. */
  queuedHashes?: ReadonlySet<string>;
  hash(data: ArrayBuffer): Promise<string>;
  firstSyncDays?: number;
}

/**
 * One sync round. Per folder: list images, keep those with lastModified ≥ the folder cursor
 * (first sync: the last 30 days) that are not finished or queued — only these are read and hashed.
 * Newest first, up to `limit`; the rest stay for the next round (`remaining`). Pulled files are
 * not finished yet: if the tab closes before Review, the next open pulls them again.
 */
export async function scanForNew(
  config: SyncConfig,
  state: SyncState,
  opts: ScanOptions,
): Promise<ScanResult> {
  const firstSince = opts.now - (opts.firstSyncDays ?? FIRST_SYNC_DAYS) * DAY_MS;
  const reports: FolderReport[] = [];
  const candidates: { key: string; folder: string; file: FileLike }[] = [];
  const done = new Set(state.done);
  const since = { ...state.since };

  for (const src of await resolveSources(config)) {
    const report: FolderReport = { name: src.name, status: src.status, images: 0, candidates: 0 };
    reports.push(report);
    if (!src.dir) continue;
    const k = folderKey(src.name);
    const from = (since[k] ??= firstSince);
    let newest = from;
    let waiting = false;
    try {
      for await (const entry of src.dir.values()) {
        if (entry.kind !== 'file' || !IMAGE_EXT.test(entry.name)) continue;
        report.images++;
        const file = await entry.getFile(); // metadata only; bytes are read for candidates below
        if (file.lastModified < from) continue;
        // a wrong future date must not hide every later slip
        newest = Math.max(newest, Math.min(file.lastModified, opts.now));
        const key = fileKey(src.name, file);
        if (done.has(key)) continue;
        waiting = true;
        if (opts.queuedKeys?.has(key)) continue;
        report.candidates++;
        candidates.push({ key, folder: src.name, file });
      }
      if (!waiting) since[k] = newest;
    } catch (e) {
      report.status = statusOf(e);
    }
  }

  candidates.sort(
    (a, b) => b.file.lastModified - a.file.lastModified || a.key.localeCompare(b.key),
  );
  const finished = new Set([...(opts.savedHashes ?? []), ...state.hashes]);
  const queued = new Set(opts.queuedHashes);
  const batch: PickedSlip[] = [];
  const duplicates: { key: string; hash: string }[] = [];
  let handled = 0;
  for (const { key, folder, file } of candidates) {
    if (batch.length >= opts.limit) break;
    let hash: string;
    try {
      hash = await opts.hash(await file.arrayBuffer());
    } catch {
      continue; // unreadable now (moved/deleted mid-scan) — try again next round
    }
    handled++;
    if (finished.has(hash) || queued.has(hash)) {
      duplicates.push({ key, hash });
      continue;
    }
    queued.add(hash);
    batch.push({ file, name: file.name, folder, hash, key });
  }

  // A copy of a queued slip is not finished: its original may still be lost with the tab.
  const next = markDone(
    state,
    duplicates.filter((d) => finished.has(d.hash)),
  );
  return {
    batch,
    folders: reports,
    duplicates: duplicates.length,
    remaining: candidates.length - handled,
    state: {
      ...next,
      since,
      done: next.done.filter((key) => keyTime(key) >= (since[keyFolder(key)] ?? 0)),
    },
  };
}
