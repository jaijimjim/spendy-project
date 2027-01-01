/**
 * OMX-066 — pure folder-sync logic (no DOM, no IndexedDB): which sub-folders to open, which
 * files are new, dedupe, permission and missing-folder handling. Read-only: nothing here writes,
 * moves or deletes a file, and nothing leaves the device.
 */
import type {
  Candidate,
  DirHandleLike,
  FileMark,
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
 * Not ready for sync (QA, OMX-057 AC1b): PaoTang can read a wrong amount without a warning
 * (BUG-040). Never ticked, opened or added. Krungsri was unlocked by the user on 1 Jan 2027.
 */
export const LOCKED_FOLDERS = ['PaoTang'] as const;

/** Amounts are read well but dates are not (0 of 3): the user is told to check every date. */
export const CHECK_DATE_FOLDERS = ['Krungsri'] as const;

export const FIRST_SYNC_DAYS = 30;
const DAY_MS = 86_400_000;
const MAX_KNOWN_HASHES = 3000;
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

/** Case- and whitespace-insensitive folder key ("MAKE by KBank" = "makebykbank"). */
export const folderKey = (name: string): string => name.toLowerCase().replace(/\s+/g, '');

const isOneOf = (list: readonly string[], name: string): boolean =>
  list.some((d) => folderKey(d) === folderKey(name));

export const isLockedFolder = (name: string): boolean => isOneOf(LOCKED_FOLDERS, name);
export const isCheckDateFolder = (name: string): boolean => isOneOf(CHECK_DATE_FOLDERS, name);
export const isDefaultSlipFolder = (name: string): boolean => isOneOf(DEFAULT_SLIP_FOLDERS, name);

/** A folder that holds slips itself, so picking it means "use this one", not "look inside". */
export const isBankFolder = (name: string): boolean =>
  isDefaultSlipFolder(name) || isCheckDateFolder(name) || isLockedFolder(name);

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
  c.mode === 'root' ? [c.root, ...(c.extra ?? [])] : c.folders;

/**
 * How many images a folder holds and, with `ages`, when each was last modified. Reads the listing
 * and file metadata only, never the image itself.
 */
export async function countImages(
  dir: DirHandleLike,
  ages: boolean,
): Promise<{ total: number; times: number[] }> {
  let total = 0;
  const times: number[] = [];
  for await (const entry of dir.values()) {
    if (entry.kind !== 'file' || !IMAGE_EXT.test(entry.name)) continue;
    total++;
    if (ages) times.push((await entry.getFile()).lastModified);
  }
  return { total, times };
}

/**
 * Permission of every handle. `interactive` = we are inside a user gesture and may call
 * requestPermission (the browser shows its prompt); otherwise only queryPermission is used.
 * One refusal does not stop the others: what is allowed is still read.
 */
export async function readPermissions(
  c: SyncConfig,
  interactive: boolean,
  onRequest?: (before: PermState, after: PermState) => void,
): Promise<PermState[]> {
  const all: PermState[] = [];
  for (const h of permissionHandles(c)) {
    let p: PermState = (await h.queryPermission?.({ mode: 'read' })) ?? 'granted';
    if (p !== 'granted' && interactive && h.requestPermission) {
      // throws when the tap is too long ago (several folders, slow answers): still "prompt"
      const after = await h.requestPermission({ mode: 'read' }).catch(() => p);
      onRequest?.(p, after);
      p = after;
    }
    all.push(p);
  }
  return all;
}

export const worstPermission = (all: readonly PermState[]): PermState =>
  all.includes('denied') ? 'denied' : all.includes('prompt') ? 'prompt' : 'granted';

export const checkPermission = async (
  ...args: Parameters<typeof readPermissions>
): Promise<PermState> => worstPermission(await readPermissions(...args));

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
  const single = (c.mode === 'folders' ? c.folders : (c.extra ?? []))
    .filter((dir) => !isLockedFolder(dir.name))
    .map((dir) => ({ name: dir.name, dir, status: 'ok' as const }));
  if (c.mode === 'folders') return single;
  const out = [];
  for (const name of c.selected.filter((n) => !isLockedFolder(n))) {
    try {
      out.push({ name, dir: await c.root.getDirectoryHandle(name), status: 'ok' as const });
    } catch (e) {
      out.push({ name, dir: null, status: statusOf(e) });
    }
  }
  return [...out, ...single];
}

const fileKey = (folder: string, f: { name: string; size: number; lastModified: number }) =>
  `${folderKey(folder)}|${f.name}|${f.size}|${f.lastModified}`;
const keyTime = (key: string) => Number(key.slice(key.lastIndexOf('|') + 1));
const keyFolder = (key: string) => key.slice(0, key.indexOf('|'));

/** Mark files as finished: they are never pulled again. */
export function markDone(state: SyncState, items: readonly FileMark[]): SyncState {
  return {
    ...state,
    done: [...new Set([...state.done, ...items.map((i) => i.key)])],
    hashes: [...new Set([...state.hashes, ...items.map((i) => i.hash)])].slice(-MAX_KNOWN_HASHES),
  };
}

/** Skipped files stay away like finished ones, but the user can ask for them back. */
export function markSkipped(state: SyncState, items: readonly FileMark[]): SyncState {
  const keys = new Set(items.map((i) => i.key));
  return {
    ...state,
    skipped: [
      ...(state.skipped ?? []).filter((i) => !keys.has(i.key)),
      ...items.map(({ key, hash }) => ({ key, hash })),
    ].slice(-MAX_KNOWN_HASHES),
  };
}

export function unmarkSkipped(state: SyncState, keys: ReadonlySet<string>): SyncState {
  return { ...state, skipped: (state.skipped ?? []).filter((i) => !keys.has(i.key)) };
}

/** Forget what was skipped and move the cursors back so the next round sees those files. */
export function bringBackSkipped(state: SyncState): SyncState {
  const since = { ...state.since };
  for (const { key } of state.skipped ?? []) {
    const k = keyFolder(key);
    since[k] = Math.min(since[k] ?? Infinity, keyTime(key));
  }
  return { ...state, since, skipped: [] };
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
  /** Checked between files: switched off or cleared meanwhile ⇒ read nothing more. */
  stopped?(): boolean;
}

/** Every image that is never pulled again. */
export const finishedHashes = (state: SyncState, saved: ReadonlySet<string> = new Set()) =>
  new Set([...saved, ...state.hashes, ...(state.skipped ?? []).map((i) => i.hash)]);

/**
 * BUG-081: which of the files left for later are copies of slips that are finished already (saved
 * from a manual upload, for example), so that they are not counted as waiting. Reads every file, so
 * it runs after the first slips are in the queue.
 */
export async function finishedIn(
  rest: readonly Candidate[],
  state: SyncState,
  opts: Pick<ScanOptions, 'savedHashes' | 'queuedHashes' | 'hash' | 'stopped'> & {
    /** Hashes from an earlier count, by file key: those files are not read again. */
    cache?: Map<string, string>;
  },
): Promise<{ finished: FileMark[]; copies: number }> {
  const known = finishedHashes(state, opts.savedHashes);
  const seen = new Set(opts.queuedHashes);
  const finished: FileMark[] = [];
  let copies = 0;
  for (const { key, file } of rest) {
    if (opts.stopped?.()) break;
    const hash =
      opts.cache?.get(key) ??
      (await file
        .arrayBuffer()
        .then((bytes) => opts.hash(bytes))
        .catch(() => null));
    if (hash === null) continue; // unreadable just now: may still be a new slip
    opts.cache?.set(key, hash);
    if (known.has(hash)) finished.push({ key, hash });
    else if (seen.has(hash)) copies++;
    else seen.add(hash);
  }
  return { finished, copies };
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
  const candidates: Candidate[] = [];
  const skipped = state.skipped ?? [];
  const done = new Set([...state.done, ...skipped.map((i) => i.key)]);
  const stopped = () => opts.stopped?.() ?? false;
  const since = { ...state.since };

  for (const src of await resolveSources(config)) {
    const report: FolderReport = { name: src.name, status: src.status, images: 0, candidates: 0 };
    reports.push(report);
    if (!src.dir || stopped()) continue;
    const k = folderKey(src.name);
    const from = (since[k] ??= firstSince);
    let newest = from;
    let waiting = false;
    try {
      for await (const entry of src.dir.values()) {
        if (stopped()) break;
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
  const finished = finishedHashes(state, opts.savedHashes);
  const queued = new Set(opts.queuedHashes);
  const batch: PickedSlip[] = [];
  const duplicates: { key: string; hash: string }[] = [];
  let handled = 0;
  let looked = 0;
  for (const { key, folder, file } of candidates) {
    if (batch.length >= opts.limit || stopped()) break;
    looked++;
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
    rest: candidates.slice(looked),
    state: {
      ...next,
      since,
      done: next.done.filter((key) => keyTime(key) >= (since[keyFolder(key)] ?? 0)),
    },
  };
}
