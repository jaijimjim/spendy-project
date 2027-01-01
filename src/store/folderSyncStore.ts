/**
 * OMX-066b — folder sync controller. Set up once (pick `Pictures` and tick slip folders, or add
 * slip folders one by one); afterwards every app open / return to the tab scans by itself when the
 * browser still reports `granted`. If it reports `prompt`, Home shows one button ("ดึงสลิปใหม่") —
 * the browser only lets requestPermission run inside a tap. New images go to the normal OCR queue →
 * Review; every amount is still confirmed by the user.
 */
import { create } from 'zustand';
import { MAX_QUEUE } from '../domain/file';
import { sha256Hex } from '../services/hash';
import { idbKv, memoryKv, type Kv } from '../services/folderSync/kv';
import {
  bringBackSkipped,
  countImages,
  defaultSelection,
  FIRST_SYNC_DAYS,
  finishedHashes,
  finishedIn,
  folderKey,
  isBankFolder,
  isLockedFolder,
  listSubfolders,
  markDone,
  markSkipped,
  readPermissions,
  scanForNew,
  unmarkSkipped,
  worstPermission,
} from '../services/folderSync/sync';
import {
  EMPTY_STATE,
  type Candidate,
  type DirHandleLike,
  type FileMark,
  type FolderReport,
  type PermState,
  type SyncConfig,
  type SyncState,
} from '../services/folderSync/types';
import { useAppStore } from './appStore';
import { useQueueStore, type QueueItem } from './queueStore';

type PickerWindow = Window & {
  showDirectoryPicker?: (o?: {
    mode?: 'read';
    id?: string;
    startIn?: string;
  }) => Promise<DirHandleLike>;
};

export const folderSyncSupported = (): boolean =>
  typeof window !== 'undefined' &&
  typeof (window as PickerWindow).showDirectoryPicker === 'function';

export type SyncPhase =
  | 'unsupported'
  | 'loading'
  | 'notSetUp'
  | 'idle'
  | 'scanning'
  | 'needsGesture'
  | 'denied'
  | 'error';

export interface LastRun {
  at: number;
  trigger: 'open' | 'visible' | 'tap';
  seen: number;
  candidates: number;
  queued: number;
  /** Still in the folders: the queue was full. */
  remaining: number;
  /** `remaining` may still hold slips that were saved before (BUG-081). */
  counting: boolean;
  duplicates: number;
  /** Files the queue refused (not an image, > 10 MB). */
  refused: number;
  folders: FolderReport[];
}

/** Images in a folder; `times` only for a folder that has never been pulled (how many will come). */
export type FolderCount = 'counting' | 'error' | { total: number; times: number[] | null };

/** The folder list being edited at #/sync. Nothing is read or remembered until it is saved. */
export interface FolderDraft {
  root: DirHandleLike | null;
  /** Sub-folder names of `root`. */
  names: string[];
  /** Folders picked one by one. */
  folders: DirHandleLike[];
  /** Ticked names, of both kinds. */
  selected: string[];
  /** Picked one by one but not ready for sync (PaoTang). */
  locked: string[];
  counts: Record<string, FolderCount>;
  days: number;
  /** `root` cannot be listed until the user allows access again. */
  needsAccess: boolean;
}

interface FolderSyncState {
  phase: SyncPhase;
  config: SyncConfig | null;
  /** queryPermission result the first time this page load checked (the S25 Ultra question). */
  permAtOpen: PermState | null;
  permNow: PermState | null;
  last: LastRun | null;
  /** Last finished round, also from before the app was opened. */
  lastRound: SyncState['last'] | null;
  /** How many slips the user skipped or removed. */
  skippedCount: number;
  /** The user asked for skipped slips back: show them although top-ups start skipped. */
  showSkipped: boolean;
  /** Error name only — a browser message may hold a file name. */
  errorText: string | null;
  /** The picker closed without a folder (cancel, refuse and an Android block all look the same). */
  pickFailed: boolean;
  pickerAborts: number;
  /** requestPermission outcomes this page load, e.g. ['prompt→denied', 'prompt→granted']. */
  requests: string[];
  /** "ไว้ทีหลัง": the Home card stays away; Settings and the Add sheet still lead here. */
  dismissed: boolean;
  draft: FolderDraft | null;
  init(): Promise<void>;
  sync(trigger: LastRun['trigger']): Promise<void>;
  dismiss(): void;
  /** Both resolve to true when there is a folder list to look at. */
  pickRoot(): Promise<boolean>;
  addFolder(): Promise<boolean>;
  edit(): Promise<void>;
  allowRoot(): Promise<void>;
  toggle(name: string): void;
  setDays(days: number): void;
  save(): Promise<void>;
  setPaused(paused: boolean): Promise<void>;
  bringBack(): Promise<void>;
  seenSkipped(): void;
  reset(): Promise<void>;
}

const CONFIG_KEY = 'config';
const STATE_KEY = 'state';

let kvInstance: Kv | null = null;
/** For unit tests. */
export const setSyncKv = (next: Kv | null): void => void (kvInstance = next);
const kv = (): Kv => (kvInstance ??= typeof indexedDB === 'undefined' ? memoryKv() : idbKv);

/**
 * "Folder sync is set up on this device". Without it the app never touches IndexedDB and never
 * asks for a folder by itself.
 */
const FLAG = 'spendy.folder-sync';
const LATER = 'spendy.folder-sync-later';
const hasFlag = (key: string): boolean => {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
};
const setFlag = (key: string, on: boolean): void => {
  try {
    if (on) localStorage.setItem(key, '1');
    else localStorage.removeItem(key);
  } catch {
    // storage blocked: it works until the tab closes
  }
};
const isSetUp = () => hasFlag(FLAG);

const errorName = (e: unknown) => (e as { name?: string } | null)?.name ?? 'Error';
const has = (names: readonly string[], name: string) =>
  names.some((n) => folderKey(n) === folderKey(name));

/** The sync in progress; reset() drops it, so its late results are ignored. */
let running: object | null = null;
let state: SyncState = EMPTY_STATE;
const mirror = () => ({ lastRound: state.last ?? null, skippedCount: state.skipped?.length ?? 0 });
const adopt = (next: SyncState) => {
  state = next;
  useFolderSyncStore.setState(mirror());
};
/** SHA-256 of files left in the folders, by file key, until the app is closed. */
const hashCache = new Map<string, string>();
/** Changes on their way to disk. */
let writing = 0;
let writes: Promise<unknown> = Promise.resolve();
/**
 * BUG-080: every tab has its own copy of the history, so a tab never writes its copy. The change is
 * made here at once, and again on what is on disk, where other tabs add theirs.
 */
const changeState = (change: (s: SyncState) => SyncState): Promise<void> => {
  adopt(change(state));
  if (!isSetUp()) return Promise.resolve();
  writing++;
  const write = writes.then(async () => {
    try {
      const next = await kv().update<SyncState>(STATE_KEY, (now) =>
        isSetUp() ? change(now ?? EMPTY_STATE) : undefined,
      );
      if (writing === 1 && next && isSetUp()) adopt(next);
    } finally {
      writing--;
    }
  });
  writes = write.catch(() => undefined);
  return write;
};
/** What other tabs have finished or skipped meanwhile. */
const readState = async (): Promise<void> => {
  if (!isSetUp()) return;
  await writes;
  const next = await kv().get<SyncState>(STATE_KEY);
  if (next && !writing && isSetUp()) adopt(next);
};
const saveConfig = async (config: SyncConfig): Promise<void> => {
  await kv().set(CONFIG_KEY, config);
  setFlag(FLAG, true);
};

const emptyDraft = (): FolderDraft => ({
  root: null,
  names: [],
  folders: [],
  selected: [],
  locked: [],
  counts: {},
  days: FIRST_SYNC_DAYS,
  needsAccess: false,
});

function draftOf(c: SyncConfig): FolderDraft {
  const open = (f: DirHandleLike) => !isLockedFolder(f.name);
  const folders = (c.mode === 'root' ? (c.extra ?? []) : c.folders).filter(open);
  const ticked = c.mode === 'root' ? c.selected.filter((n) => !isLockedFolder(n)) : [];
  return {
    ...emptyDraft(),
    root: c.mode === 'root' ? c.root : null,
    names: ticked,
    folders,
    selected: [...ticked, ...folders.map((f) => f.name)],
    days: c.days ?? FIRST_SYNC_DAYS,
  };
}

/** True when the folder has never been pulled: the chosen number of days applies to it. */
export const isNewFolder = (name: string): boolean => state.since[folderKey(name)] === undefined;

const savedHashes = (): Set<string> =>
  new Set(useAppStore.getState().transactions.flatMap((t) => t.slip?.imageHash ?? []));

/** Saved or removed since `before` — and which files were skipped or taken back. */
function queueChanges(now: QueueItem[], before: QueueItem[]) {
  const done: FileMark[] = [];
  const skipped: FileMark[] = [];
  const back = new Set<string>();
  const old = new Map(before.map((i) => [i.id, i]));
  const mark = (i: QueueItem): FileMark => ({ key: i.syncKey!, hash: i.hash });
  for (const i of now) {
    const was = old.get(i.id)?.decision;
    old.delete(i.id);
    if (!i.syncKey || was === undefined || was === i.decision) continue;
    if (i.decision === 'skipped') skipped.push(mark(i));
    else if (was === 'skipped') back.add(i.syncKey);
  }
  // Taken out because another tab had finished or skipped it: that is known already.
  const known = new Set([...state.done, ...(state.skipped ?? []).map((i) => i.key)]);
  const left = [...old.values()].filter((i) => i.syncKey);
  if (left.length) {
    const saved = savedHashes();
    for (const i of left)
      if (saved.has(i.hash)) done.push(mark(i));
      else if (!known.has(i.syncKey!)) skipped.push(mark(i));
  }
  return { done, skipped, back };
}

export const useFolderSyncStore = create<FolderSyncState>((set, get) => {
  const pick = async (id: string): Promise<DirHandleLike | null> => {
    try {
      const open = (window as PickerWindow).showDirectoryPicker!;
      const dir = await open.call(window, { mode: 'read', id, startIn: 'pictures' });
      set({ pickFailed: false, errorText: null });
      return dir;
    } catch (e) {
      const aborted = errorName(e) === 'AbortError';
      set((s) => ({
        pickFailed: true,
        pickerAborts: s.pickerAborts + (aborted ? 1 : 0),
        errorText: aborted ? s.errorText : errorName(e),
      }));
      return null;
    }
  };

  const startDraft = (): FolderDraft => {
    const { draft, config } = get();
    return draft ?? (config ? draftOf(config) : emptyDraft());
  };

  /** Counts the ticked folders only: a folder that is not ticked is never opened (AC1c, AC1e). */
  const count = () => {
    const d = get().draft;
    if (!d) return;
    const todo = d.selected.filter((n) => d.counts[n] === undefined);
    if (!todo.length) return;
    const put = (name: string, c: FolderCount) =>
      set(({ draft }) =>
        draft ? { draft: { ...draft, counts: { ...draft.counts, [name]: c } } } : {},
      );
    for (const name of todo) {
      put(name, 'counting');
      const single = d.folders.find((f) => f.name === name);
      const ages = isNewFolder(name);
      void (single ? Promise.resolve(single) : d.root!.getDirectoryHandle(name))
        .then((dir) => countImages(dir, ages))
        .then(
          (r) => put(name, { total: r.total, times: ages ? r.times : null }),
          () => put(name, 'error'),
        );
    }
  };

  /** One folder was picked by itself: use it, whatever button it came from. */
  const takeFolder = async (dir: DirHandleLike): Promise<void> => {
    const d = startDraft();
    if (isLockedFolder(dir.name)) {
      set({ draft: { ...d, locked: [...d.locked.filter((n) => n !== dir.name), dir.name] } });
      return;
    }
    const counts = Object.fromEntries(Object.entries(d.counts).filter(([n]) => n !== dir.name));
    const others = (names: string[]) => names.filter((n) => folderKey(n) !== folderKey(dir.name));
    set({
      draft: {
        ...d,
        names: others(d.names),
        folders: [...d.folders.filter((f) => folderKey(f.name) !== folderKey(dir.name)), dir],
        selected: [...others(d.selected), dir.name],
        counts,
      },
    });
    // Already in use: the picker was the decision, so it is saved and pulled at once.
    if (get().config) await get().save();
    else count();
  };

  /** After the round, so that neither the first slips nor the next round wait for it. */
  const countRest = async (last: LastRun, rest: readonly Candidate[]): Promise<void> => {
    const off = () => !!get().config?.paused;
    const replaced = () => get().last !== last;
    const { finished, copies } = await finishedIn(rest, state, {
      savedHashes: savedHashes(),
      queuedHashes: new Set(useQueueStore.getState().items.map((i) => i.hash)),
      hash: sha256Hex,
      stopped: () => off() || replaced(),
      cache: hashCache,
    });
    if (replaced()) return;
    const remaining = last.remaining - finished.length - copies;
    set({ last: { ...last, remaining, counting: false } });
    if (finished.length) await changeState((s) => markDone(s, finished)).catch(() => undefined);
  };

  return {
    phase: folderSyncSupported() ? 'loading' : 'unsupported',
    config: null,
    permAtOpen: null,
    permNow: null,
    last: null,
    lastRound: null,
    skippedCount: 0,
    showSkipped: false,
    errorText: null,
    pickFailed: false,
    pickerAborts: 0,
    requests: [],
    dismissed: hasFlag(LATER),
    draft: null,

    async init() {
      if (!folderSyncSupported()) return set({ phase: 'unsupported' });
      try {
        if (!isSetUp()) return set({ phase: 'notSetUp' });
        const config = (await kv().get<SyncConfig>(CONFIG_KEY)) ?? null;
        const saved = (await kv().get<SyncState>(STATE_KEY)) ?? EMPTY_STATE;
        if (!isSetUp()) return set({ phase: 'notSetUp' }); // cleared while loading
        state = saved;
        set({ config, phase: config ? 'idle' : 'notSetUp', ...mirror() });
      } catch (e) {
        set({ phase: 'error', errorText: errorName(e) });
      }
    },

    async sync(trigger) {
      const { config } = get();
      if (!config || config.paused || running) return;
      const run = {};
      running = run;
      const cleared = () => running !== run;
      const changed = () => cleared() || get().config !== config;
      try {
        const interactive = trigger === 'tap';
        const perms = await readPermissions(config, interactive, (b, a) =>
          set((s) => ({ requests: [...s.requests, `${b}→${a}`].slice(-5) })),
        );
        if (changed()) return;
        const perm = worstPermission(perms);
        set((s) => ({ permNow: perm, permAtOpen: s.permAtOpen ?? perm }));
        const after: SyncPhase =
          perm === 'granted' ? 'idle' : perm === 'denied' ? 'denied' : 'needsGesture';
        if (!perms.includes('granted')) return set({ phase: after });
        set({ phase: 'scanning', errorText: null });
        await readState();
        if (changed()) return;
        const queue = useQueueStore.getState();
        // BUG-080: finished or skipped in another tab, and not decided here
        const gone = new Set([...state.done, ...(state.skipped ?? []).map((i) => i.key)]);
        for (const i of queue.items)
          if (i.syncKey && i.decision === 'pending' && gone.has(i.syncKey)) queue.discard(i.id);
        const free = () =>
          MAX_QUEUE - useQueueStore.getState().items.filter((i) => i.status !== 'cancelled').length;
        // Skipped slips are remembered; they must not keep the next ones out of a full queue.
        if (free() <= 0)
          for (const i of queue.items)
            if (i.syncKey && i.status === 'done' && i.decision === 'skipped') queue.discard(i.id);
        const { items } = useQueueStore.getState();
        const before = state.since;
        const r = await scanForNew(config, state, {
          now: Date.now(), // real time: file mtimes are real, not the app's (test) clock
          limit: Math.max(0, free()),
          savedHashes: savedHashes(),
          queuedKeys: new Set(items.flatMap((i) => i.syncKey ?? [])),
          queuedHashes: new Set(items.map((i) => i.hash)),
          hash: sha256Hex,
          firstSyncDays: config.days,
          stopped: changed,
        });
        if (changed()) return; // folders changed, switched off or cleared: drop this round
        // keep what was saved or skipped in Review while we were scanning
        await changeState((s) => {
          const since = { ...s.since };
          // moved meanwhile, here or in another tab (skipped slips asked back): keep that
          for (const [k, at] of Object.entries(r.state.since))
            if (since[k] === before[k]) since[k] = at;
          return {
            ...s,
            since,
            done: [...new Set([...r.state.done, ...s.done])],
            hashes: [...new Set([...r.state.hashes, ...s.hashes])],
          };
        });
        if (changed()) return;
        let queued = 0;
        let refused = 0;
        if (r.batch.length) {
          const res = await queue.enqueue(
            r.batch.map((b) => ({
              blob: b.file as unknown as Blob,
              name: b.name,
              folder: b.folder,
              syncKey: b.key,
            })),
          );
          if (cleared()) return;
          queued = res.added;
          refused = res.skipped.type + res.skipped.size;
          if (!res.skipped.limit) {
            // Refused by the queue (not an image, > 10 MB): don't offer it again on every open.
            // A copy the user picked by hand meanwhile is not finished until that one is.
            const inQueue = new Set(useQueueStore.getState().items.map((i) => i.hash));
            const bad = r.batch.filter((b) => !inQueue.has(b.hash));
            if (bad.length) await changeState((s) => markDone(s, bad));
          }
        }
        if (cleared()) return;
        const at = Date.now();
        await changeState((s) => ({ ...s, last: { at, found: queued, refused } }));
        if (cleared()) return;
        const last: LastRun = {
          at,
          trigger,
          seen: r.folders.reduce((n, f) => n + f.images, 0),
          candidates: r.folders.reduce((n, f) => n + f.candidates, 0),
          queued,
          remaining: r.remaining,
          counting: r.rest.length > 0 && finishedHashes(state, savedHashes()).size > 0,
          duplicates: r.duplicates,
          refused,
          folders: r.folders,
        };
        set({ phase: after, last });
        if (last.counting) void countRest(last, r.rest);
      } catch (e) {
        if (cleared()) return;
        set({ phase: 'error', errorText: errorName(e) });
      } finally {
        if (!cleared()) {
          running = null;
          const now = get().config;
          if (now !== config) {
            set({ phase: now ? 'idle' : 'notSetUp' });
            void get().sync(trigger);
          }
        }
      }
    },

    dismiss() {
      setFlag(LATER, true);
      set({ dismissed: true, pickFailed: false });
    },

    async pickRoot() {
      const root = await pick('spendy-pictures');
      if (!root) return false;
      try {
        // The user went straight into a bank folder: that folder is the answer.
        const names = isBankFolder(root.name) ? [] : await listSubfolders(root);
        if (!names.length && folderKey(root.name) !== 'pictures') {
          await takeFolder(root);
          return true;
        }
        const d = startDraft();
        const first = !d.root;
        const ticked = names.filter(
          (n) =>
            !isLockedFolder(n) && (has(d.selected, n) || (first && defaultSelection([n]).length)),
        );
        const folders = d.folders.filter((f) => !has(names, f.name));
        const kept = folders.filter((f) => has(d.selected, f.name)).map((f) => f.name);
        set({
          draft: {
            ...d,
            root,
            names,
            folders,
            selected: [...ticked, ...kept],
            counts: {},
            needsAccess: false,
          },
        });
        count();
        return true;
      } catch (e) {
        set({ pickFailed: true, errorText: errorName(e) });
        return false;
      }
    },

    async addFolder() {
      const dir = await pick('spendy-slip-folder');
      if (!dir) return false;
      await takeFolder(dir);
      return true;
    },

    /** Opens the saved set-up in the folder list (also one made on the trial page). */
    async edit() {
      const { config, draft } = get();
      if (!config || draft) return;
      const d = draftOf(config);
      set({ draft: d });
      const patch = (p: Partial<FolderDraft>) =>
        set((s) => (s.draft?.root === d.root ? { draft: { ...s.draft!, ...p } } : {}));
      if (d.root) {
        try {
          if ((await d.root.queryPermission?.({ mode: 'read' })) === 'prompt')
            return patch({ needsAccess: true });
          const names = await listSubfolders(d.root);
          // keep a ticked folder that has gone, so the user can see and untick it
          patch({ names: [...names, ...d.names.filter((n) => !has(names, n))] });
        } catch {
          return patch({ needsAccess: true });
        }
      } else {
        const perms = await readPermissions(config, false).catch(() => ['prompt' as const]);
        if (worstPermission(perms) !== 'granted') return patch({ needsAccess: true });
      }
      count();
    },

    async allowRoot() {
      const { config } = get();
      if (!config) return;
      await readPermissions(config, true, (b, a) =>
        set((s) => ({ requests: [...s.requests, `${b}→${a}`].slice(-5) })),
      ).catch(() => undefined);
      set({ draft: null });
      await get().edit();
      void get().sync('visible');
    },

    toggle(name) {
      const d = get().draft;
      if (!d || isLockedFolder(name)) return;
      const selected = d.selected.includes(name)
        ? d.selected.filter((n) => n !== name)
        : [...d.selected, name];
      set({ draft: { ...d, selected } });
      if (!d.needsAccess) count();
    },

    setDays(days) {
      const d = get().draft;
      if (d) set({ draft: { ...d, days } });
    },

    async save() {
      const d = get().draft;
      if (!d?.selected.length) return;
      const ticked = d.names.filter((n) => d.selected.includes(n) && !isLockedFolder(n));
      const folders = d.folders.filter((f) => d.selected.includes(f.name));
      const config: SyncConfig =
        d.root && ticked.length
          ? { mode: 'root', root: d.root, selected: ticked, extra: folders, days: d.days }
          : { mode: 'folders', folders, days: d.days };
      try {
        await saveConfig(config);
      } catch (e) {
        return set({ phase: 'error', errorText: errorName(e) });
      }
      // What was already checked or skipped stays known (AC2): only reset() forgets it.
      set({ config, draft: null, phase: 'idle', last: null, pickFailed: false });
      await get().sync('tap');
    },

    async setPaused(paused) {
      const c = get().config;
      if (!c) return;
      const config: SyncConfig = { ...c, paused };
      set({ config, phase: 'idle' }); // first: a scan in progress stops at once
      await saveConfig(config);
      if (!paused) await get().sync('tap');
    },

    async bringBack() {
      if (!state.skipped?.length) return;
      // leave the queue too, or the files would count as still waiting there
      const queue = useQueueStore.getState();
      for (const i of queue.items) if (i.syncKey && i.decision === 'skipped') queue.discard(i.id);
      set({ showSkipped: true });
      await changeState(bringBackSkipped);
      await get().sync('tap');
    },

    seenSkipped: () => set({ showSkipped: false }),

    async reset() {
      // synchronous part first: "delete all data" clears the queue right after this call
      set({
        config: null,
        phase: folderSyncSupported() ? 'notSetUp' : 'unsupported',
        last: null,
        lastRound: null,
        skippedCount: 0,
        showSkipped: false,
        draft: null,
        permNow: null,
        pickFailed: false,
        dismissed: false,
      });
      state = EMPTY_STATE;
      hashCache.clear();
      running = null;
      setFlag(LATER, false);
      if (!isSetUp()) return;
      setFlag(FLAG, false);
      await kv().del(CONFIG_KEY);
      await kv().del(STATE_KEY);
    },
  };
});

/**
 * A pulled slip that was saved, skipped ("ข้ามไว้ก่อน", or a G-Wallet top-up) or removed is never
 * pulled again, also after the app is closed (AC2, BUG-044 AC7). Checking it after all undoes a skip.
 */
useQueueStore.subscribe((now, before) => {
  if (now.items === before.items || !useFolderSyncStore.getState().config) return;
  const c = queueChanges(now.items, before.items);
  if (!c.done.length && !c.skipped.length && !c.back.size) return;
  const saved = new Set(c.done.map((i) => i.key));
  const back = new Set([...c.back, ...saved]);
  void changeState((s) => unmarkSkipped(markSkipped(markDone(s, c.done), c.skipped), back)).catch(
    () => undefined,
  );
});

/** Folder names the current config syncs. */
export function syncedFolderNames(c: SyncConfig | null): string[] {
  if (!c) return [];
  const names =
    c.mode === 'root'
      ? [...c.selected, ...(c.extra ?? []).map((f) => f.name)]
      : c.folders.map((f) => f.name);
  return names.filter((n) => !isLockedFolder(n));
}
