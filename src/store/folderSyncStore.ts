/**
 * OMX-066a spike — folder sync controller. Set up once (pick `Pictures` and tick slip folders, or
 * pick slip folders one by one); afterwards every app open / return to the tab scans by itself
 * when the browser still reports `granted`. If it reports `prompt`, the Home screen shows one
 * button ("ดึงสลิปใหม่") — the browser only lets requestPermission run inside a tap.
 * New images go to the normal OCR queue → Review; every amount is still confirmed by the user.
 */
import { create } from 'zustand';
import { MAX_QUEUE } from '../domain/file';
import { sha256Hex } from '../services/hash';
import { idbKv, memoryKv, type Kv } from '../services/folderSync/kv';
import {
  checkPermission,
  defaultSelection,
  isLockedFolder,
  listSubfolders,
  markDone,
  scanForNew,
} from '../services/folderSync/sync';
import {
  EMPTY_STATE,
  type DirHandleLike,
  type FolderReport,
  type PermState,
  type SyncConfig,
  type SyncState,
} from '../services/folderSync/types';
import { useAppStore } from './appStore';
import { useQueueStore } from './queueStore';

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
  | 'queueFull'
  | 'error';

export interface LastRun {
  at: number;
  trigger: 'open' | 'visible' | 'tap';
  seen: number;
  candidates: number;
  queued: number;
  remaining: number;
  duplicates: number;
  folders: FolderReport[];
}

interface FolderSyncState {
  phase: SyncPhase;
  config: SyncConfig | null;
  /** queryPermission result the first time this page load checked (the S25 Ultra question). */
  permAtOpen: PermState | null;
  permNow: PermState | null;
  last: LastRun | null;
  errorText: string | null;
  /** The user picked a folder that is not ready for sync yet (Krungsri, PaoTang). */
  lockedName: string | null;
  /** Picker closed with AbortError (cancel, refuse and an Android-blocked folder all look the same). */
  pickerAborts: number;
  /** requestPermission outcomes this page load, e.g. ['prompt→denied', 'prompt→granted'] — does Chrome ask again after a refusal? */
  requests: string[];
  /** Pictures picked, waiting for the user to tick sub-folders. */
  pendingRoot: { root: DirHandleLike; names: string[]; selected: string[] } | null;
  init(): Promise<void>;
  sync(trigger: LastRun['trigger']): Promise<void>;
  pickRoot(): Promise<void>;
  toggleSelected(name: string): void;
  confirmRoot(): Promise<void>;
  cancelRoot(): void;
  addFolder(): Promise<void>;
  removeFolder(name: string): Promise<void>;
  reset(): Promise<void>;
}

const CONFIG_KEY = 'config';
const STATE_KEY = 'state';

let kvInstance: Kv | null = null;
const kv = (): Kv => (kvInstance ??= typeof indexedDB === 'undefined' ? memoryKv() : idbKv);

const picker = (): PickerWindow['showDirectoryPicker'] =>
  (window as PickerWindow).showDirectoryPicker;

/**
 * "Folder sync is set up on this device". Without it the app never touches IndexedDB and shows
 * nothing, so people who never open #/sync see the app exactly as before.
 */
const FLAG = 'spendy.folder-sync';
const isSetUp = (): boolean => {
  try {
    return localStorage.getItem(FLAG) === '1';
  } catch {
    return false;
  }
};
const setSetUp = (on: boolean): void => {
  try {
    if (on) localStorage.setItem(FLAG, '1');
    else localStorage.removeItem(FLAG);
  } catch {
    // storage blocked: sync works until the tab closes
  }
};

const isAbort = (e: unknown) => (e as { name?: string } | null)?.name === 'AbortError';

/** The sync in progress; reset() drops it, so its late results are ignored. */
let running: object | null = null;
let state: SyncState = EMPTY_STATE;
const saveState = (next: SyncState): Promise<void> => {
  state = next;
  return kv().set(STATE_KEY, next);
};
const saveConfig = async (config: SyncConfig): Promise<void> => {
  await kv().set(CONFIG_KEY, config);
  setSetUp(true);
};

export const useFolderSyncStore = create<FolderSyncState>((set, get) => ({
  phase: folderSyncSupported() ? 'loading' : 'unsupported',
  config: null,
  permAtOpen: null,
  permNow: null,
  last: null,
  errorText: null,
  lockedName: null,
  pickerAborts: 0,
  requests: [],
  pendingRoot: null,

  async init() {
    if (!folderSyncSupported()) return set({ phase: 'unsupported' });
    try {
      if (!isSetUp()) return set({ phase: 'notSetUp' });
      const config = (await kv().get<SyncConfig>(CONFIG_KEY)) ?? null;
      const saved = (await kv().get<SyncState>(STATE_KEY)) ?? EMPTY_STATE;
      if (!isSetUp()) return set({ phase: 'notSetUp' }); // cleared while loading
      state = saved;
      set({ config, phase: config ? 'idle' : 'notSetUp' });
    } catch (e) {
      set({ phase: 'error', errorText: String(e) });
    }
  },

  async sync(trigger) {
    const { config } = get();
    if (!config || running) return;
    const run = {};
    running = run;
    const cleared = () => running !== run;
    try {
      const interactive = trigger === 'tap';
      const perm = await checkPermission(config, interactive, (b, a) =>
        set((s) => ({ requests: [...s.requests, `${b}→${a}`].slice(-5) })),
      );
      if (cleared()) return;
      set((s) => ({ permNow: perm, permAtOpen: s.permAtOpen ?? perm }));
      if (perm !== 'granted') return set({ phase: perm === 'denied' ? 'denied' : 'needsGesture' });
      const queue = useQueueStore.getState();
      const limit = MAX_QUEUE - queue.items.filter((i) => i.status !== 'cancelled').length;
      if (limit <= 0) return set({ phase: 'queueFull' });
      set({ phase: 'scanning', errorText: null });
      const savedHashes = new Set(
        useAppStore
          .getState()
          .transactions.map((t) => t.slip?.imageHash)
          .filter((h): h is string => !!h),
      );
      const r = await scanForNew(config, state, {
        now: Date.now(), // real time: file mtimes are real, not the app's (test) clock
        limit,
        savedHashes,
        queuedKeys: new Set(queue.items.flatMap((i) => i.syncKey ?? [])),
        queuedHashes: new Set(queue.items.map((i) => i.hash)),
        hash: sha256Hex,
      });
      if (cleared()) return;
      // folders changed while scanning: drop this round
      if (get().config !== config) return set({ phase: 'idle' });
      // keep what was saved or discarded in Review while we were scanning
      await saveState({
        since: r.state.since,
        done: [...new Set([...r.state.done, ...state.done])],
        hashes: [...new Set([...r.state.hashes, ...state.hashes])],
      });
      if (cleared()) return;
      let queued = 0;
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
        if (!res.skipped.limit) {
          // Refused by the queue (not an image, > 10 MB): don't offer it again on every open.
          // A copy the user picked by hand meanwhile is not finished until that one is.
          const inQueue = new Set(useQueueStore.getState().items.map((i) => i.hash));
          const refused = r.batch.filter((b) => !inQueue.has(b.hash));
          if (refused.length) await saveState(markDone(state, refused));
        }
      }
      set({
        phase: 'idle',
        last: {
          at: Date.now(),
          trigger,
          seen: r.folders.reduce((n, f) => n + f.images, 0),
          candidates: r.folders.reduce((n, f) => n + f.candidates, 0),
          queued,
          remaining: r.remaining,
          duplicates: r.duplicates,
          folders: r.folders,
        },
      });
    } catch (e) {
      if (cleared()) return;
      set({
        phase: 'error',
        errorText: e instanceof Error ? `${e.name}: ${e.message}` : String(e),
      });
    } finally {
      if (!cleared()) running = null;
    }
  },

  async pickRoot() {
    try {
      const root = await picker()!({ mode: 'read', id: 'spendy-pictures', startIn: 'pictures' });
      const names = await listSubfolders(root);
      set({ pendingRoot: { root, names, selected: defaultSelection(names) }, errorText: null });
    } catch (e) {
      if (!isAbort(e))
        set({ errorText: e instanceof Error ? `${e.name}: ${e.message}` : String(e) });
    }
  },

  toggleSelected(name) {
    const p = get().pendingRoot;
    if (!p || isLockedFolder(name)) return;
    const selected = p.selected.includes(name)
      ? p.selected.filter((n) => n !== name)
      : [...p.selected, name];
    set({ pendingRoot: { ...p, selected } });
  },

  async confirmRoot() {
    const p = get().pendingRoot;
    if (!p || !p.selected.length) return;
    const config: SyncConfig = { mode: 'root', root: p.root, selected: p.selected };
    await saveConfig(config);
    await saveState(EMPTY_STATE);
    set({ config, pendingRoot: null, phase: 'idle', last: null });
    await get().sync('tap');
  },

  cancelRoot: () => set({ pendingRoot: null }),

  async addFolder() {
    try {
      const dir = await picker()!({ mode: 'read', id: 'spendy-slip-folder', startIn: 'pictures' });
      if (isLockedFolder(dir.name)) return set({ lockedName: dir.name });
      const prev = get().config;
      const folders = prev?.mode === 'folders' ? prev.folders : [];
      if (folders.some((f) => f.name === dir.name)) return;
      const config: SyncConfig = { mode: 'folders', folders: [...folders, dir] };
      await saveConfig(config);
      if (prev?.mode !== 'folders') await saveState(EMPTY_STATE);
      set({ config, phase: 'idle', errorText: null, lockedName: null });
      await get().sync('tap');
    } catch (e) {
      if (!isAbort(e))
        set({ errorText: e instanceof Error ? `${e.name}: ${e.message}` : String(e) });
    }
  },

  async removeFolder(name) {
    const c = get().config;
    if (!c) return;
    const config: SyncConfig | null =
      c.mode === 'root'
        ? { ...c, selected: c.selected.filter((n) => n !== name) }
        : { mode: 'folders', folders: c.folders.filter((f) => f.name !== name) };
    const empty = config.mode === 'root' ? !config.selected.length : !config.folders.length;
    if (empty) return get().reset();
    await saveConfig(config);
    set({ config });
  },

  async reset() {
    // synchronous part first: "delete all data" clears the queue right after this call
    set({ config: null, phase: 'notSetUp', last: null, pendingRoot: null, permNow: null });
    state = EMPTY_STATE;
    running = null;
    if (!isSetUp()) return;
    setSetUp(false);
    await kv().del(CONFIG_KEY);
    await kv().del(STATE_KEY);
  },
}));

/** A pulled slip that leaves the queue was saved or discarded → never pull that file again. */
useQueueStore.subscribe((now, before) => {
  if (now.items === before.items || !useFolderSyncStore.getState().config) return;
  const left = before.items.flatMap((i) =>
    i.syncKey && !now.items.some((n) => n.id === i.id) ? [{ key: i.syncKey, hash: i.hash }] : [],
  );
  if (left.length) void saveState(markDone(state, left)).catch(() => undefined);
});

/** Folder names the current config syncs. */
export function syncedFolderNames(c: SyncConfig | null): string[] {
  if (!c) return [];
  return c.mode === 'root' ? c.selected : c.folders.map((f) => f.name);
}
