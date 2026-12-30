/**
 * OMX-066a spike — pure folder-sync logic (no DOM, no IndexedDB): which sub-folders to open, which
 * files are new, dedupe, permission and missing-folder handling. Read-only: nothing here writes,
 * moves or deletes a file, and nothing leaves the device.
 */
import type {
  DirHandleLike,
  FileHandleLike,
  FolderReport,
  FolderStatus,
  PermState,
  PickedSlip,
  ScanResult,
  SyncConfig,
  SyncState,
} from './types';

/** Slip folders seen on the product owner's phone (Internal storage/Pictures, 30 ธ.ค. 69). */
export const DEFAULT_SLIP_FOLDERS = [
  'K PLUS',
  'Krungsri',
  'Krungthai NEXT',
  'MAKE by KBank',
  'PaoTang',
] as const;

export const FIRST_SYNC_DAYS = 30;
const DAY_MS = 86_400_000;
const MAX_KNOWN_HASHES = 3000;
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

/** Case- and whitespace-insensitive folder key ("MAKE by KBank" = "makebykbank"). */
export const folderKey = (name: string): string => name.toLowerCase().replace(/\s+/g, '');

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
  if (c.mode === 'folders') return c.folders.map((dir) => ({ name: dir.name, dir, status: 'ok' }));
  const out = [];
  for (const name of c.selected) {
    try {
      out.push({ name, dir: await c.root.getDirectoryHandle(name), status: 'ok' as const });
    } catch (e) {
      out.push({ name, dir: null, status: statusOf(e) });
    }
  }
  return out;
}

const fileKey = (f: { name: string; size: number; lastModified: number }) =>
  `${f.name}|${f.size}|${f.lastModified}`;

export interface ScanOptions {
  now: number;
  /** How many slips the queue can take right now (MAX_QUEUE − items already queued). */
  limit: number;
  /** Hashes of saved transactions (slip.imageHash) — never queued again. */
  knownHashes?: ReadonlySet<string>;
  hash(data: ArrayBuffer): Promise<string>;
  firstSyncDays?: number;
}

/**
 * One sync round. Per folder: list images, keep those with lastModified ≥ the folder cursor
 * (first sync: the last 30 days) that were not handled yet — only these are read and hashed.
 * Oldest first, up to `limit`; the rest stay for the next round (`remaining`).
 */
export async function scanForNew(
  config: SyncConfig,
  state: SyncState,
  opts: ScanOptions,
): Promise<ScanResult> {
  const firstSince = opts.now - (opts.firstSyncDays ?? FIRST_SYNC_DAYS) * DAY_MS;
  const reports: FolderReport[] = [];
  const candidates: { key: string; folder: string; handle: FileHandleLike; lm: number }[] = [];
  const files = new Map<FileHandleLike, Awaited<ReturnType<FileHandleLike['getFile']>>>();

  for (const src of await resolveSources(config)) {
    const report: FolderReport = { name: src.name, status: src.status, images: 0, candidates: 0 };
    reports.push(report);
    if (!src.dir) continue;
    const cursor = state.folders[folderKey(src.name)];
    const since = cursor?.since ?? firstSince;
    const seen = new Set(cursor?.seen ?? []);
    try {
      for await (const entry of src.dir.values()) {
        if (entry.kind !== 'file' || !IMAGE_EXT.test(entry.name)) continue;
        report.images++;
        const f = await entry.getFile(); // metadata only; bytes are read for candidates below
        if (f.lastModified < since || seen.has(fileKey(f))) continue;
        report.candidates++;
        files.set(entry, f);
        candidates.push({ key: fileKey(f), folder: src.name, handle: entry, lm: f.lastModified });
      }
    } catch (e) {
      report.status = statusOf(e);
    }
  }

  candidates.sort((a, b) => a.lm - b.lm || a.key.localeCompare(b.key));
  const known = new Set([...(opts.knownHashes ?? []), ...state.hashes]);
  const batch: PickedSlip[] = [];
  const handled: typeof candidates = [];
  const newHashes: string[] = [];
  let duplicates = 0;
  for (const c of candidates) {
    if (batch.length >= opts.limit) break;
    const file = files.get(c.handle)!;
    handled.push(c);
    let hash = '';
    try {
      hash = await opts.hash(await file.arrayBuffer());
    } catch {
      // unreadable now (moved/deleted mid-scan) — skip it this round
      handled.pop();
      continue;
    }
    if (known.has(hash)) {
      duplicates++;
      continue;
    }
    known.add(hash);
    newHashes.push(hash);
    batch.push({ file, name: c.handle.name, folder: c.folder, hash });
  }

  // Advance each folder's cursor over what was handled (a prefix of the oldest-first list, so every
  // unhandled candidate is at/after the new `since`).
  const next: SyncState = {
    folders: { ...state.folders },
    hashes: [...state.hashes, ...newHashes].slice(-MAX_KNOWN_HASHES),
  };
  for (const r of reports) {
    if (r.status !== 'ok') continue;
    const k = folderKey(r.name);
    const prev = state.folders[k] ?? { since: firstSince, seen: [] };
    const mine = handled.filter((h) => h.folder === r.name);
    const since = Math.max(prev.since, ...mine.map((h) => h.lm));
    const seen = [...prev.seen, ...mine.map((h) => h.key)].filter(
      (key) => Number(key.slice(key.lastIndexOf('|') + 1)) >= since,
    );
    next.folders[k] = { since, seen };
  }

  return {
    batch,
    folders: reports,
    duplicates,
    remaining: candidates.length - handled.length,
    state: next,
  };
}
