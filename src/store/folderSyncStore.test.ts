/** OMX-066 — set-up, skipped slips, switch, full queue, and races with "delete all data". */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { memoryKv } from '../services/folderSync/kv';
import { markDone, markSkipped } from '../services/folderSync/sync';
import { setSyncKv, syncedFolderNames, useFolderSyncStore } from './folderSyncStore';
import { useQueueStore } from './queueStore';
import {
  EMPTY_STATE,
  type DirHandleLike,
  type FileLike,
  type PermState,
  type SyncState,
} from '../services/folderSync/types';

const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

/** Lets a test stop a slow step (a slow phone) and decide when it goes on. */
function gate() {
  let open = () => undefined as void;
  let reached = () => undefined as void;
  const opened = new Promise<void>((r) => (open = r));
  const hit = new Promise<void>((r) => (reached = r));
  return { open: () => open(), hit, wait: () => (reached(), opened) };
}
type Gate = ReturnType<typeof gate>;

/** `scan` pauses the first read of the bytes (hashing); `queue` pauses the read of the file head. */
function slip(seed: number, slow: { scan?: Gate; queue?: Gate } = {}): FileLike & Blob {
  const bytes = new Uint8Array([...PNG, seed, 0, 0, 0]);
  return {
    name: `slip-${seed}.png`,
    size: bytes.length,
    type: 'image/png',
    lastModified: Date.now() - seed * 1000,
    arrayBuffer: async () => {
      if (slow.scan) await slow.scan.wait();
      return bytes.buffer;
    },
    slice: () => ({
      arrayBuffer: async () => {
        if (slow.queue) await slow.queue.wait();
        return bytes.buffer;
      },
    }),
  } as unknown as FileLike & Blob;
}

const folder = (
  files: FileLike[],
  perm: () => Promise<PermState> = async () => 'granted',
  name = 'K PLUS',
): DirHandleLike => ({
  kind: 'directory',
  name,
  async *values() {
    for (const f of files) yield { kind: 'file' as const, name: f.name, getFile: async () => f };
  },
  getDirectoryHandle: () => Promise.reject(new Error('unused')),
  queryPermission: perm,
});
const setUp = (files: FileLike[], perm: () => Promise<PermState> = async () => 'granted') =>
  useFolderSyncStore.setState({
    config: { mode: 'folders', folders: [folder(files, perm)] },
    phase: 'idle',
  });
const names = () => useQueueStore.getState().items.map((i) => i.name);
/** What Settings → "delete all data" does. */
const deleteAll = () => {
  void useFolderSyncStore.getState().reset();
  useQueueStore.getState().clear();
};

let picks: (DirHandleLike | Error)[] = [];
beforeEach(() => {
  picks = [];
  vi.stubGlobal('showDirectoryPicker', async () => {
    const next = picks.shift();
    if (!next || next instanceof Error)
      throw next ?? Object.assign(new Error('closed'), { name: 'AbortError' });
    return next;
  });
  window.__OMX_TEST__ = { ocr: 'fake' };
  vi.stubGlobal(
    'URL',
    Object.assign(URL, { createObjectURL: () => 'blob:x', revokeObjectURL() {} }),
  );
});
afterEach(async () => {
  await useFolderSyncStore.getState().reset();
  useQueueStore.getState().clear();
  delete window.__OMX_TEST__;
});

describe('"delete all data" while slips are being pulled', () => {
  const expectGone = () => {
    expect(names()).toEqual([]);
    const s = useFolderSyncStore.getState();
    expect({ phase: s.phase, last: s.last, config: s.config }).toEqual({
      phase: 'notSetUp', // hides the Home card
      last: null,
      config: null,
    });
  };

  it.each(['scan', 'queue'] as const)(
    'stopped in the %s step: nothing comes back',
    async (step) => {
      const g = gate();
      setUp([slip(1, { [step]: g })]);
      const run = useFolderSyncStore.getState().sync('open');
      await g.hit;
      deleteAll();
      g.open();
      await run;
      expectGone();
    },
  );

  it.each(['prompt', 'denied'] as const)('while checking permission (%s)', async (answer) => {
    const g = gate();
    setUp([slip(1)], async () => (await g.wait(), answer));
    const run = useFolderSyncStore.getState().sync('open');
    await g.hit;
    deleteAll();
    g.open();
    await run;
    expectGone();
  });

  it('images picked by hand are dropped too', async () => {
    const g = gate();
    const f = slip(1, { queue: g });
    const run = useQueueStore.getState().enqueue([{ blob: f, name: f.name }]);
    await g.hit;
    deleteAll();
    g.open();
    expect((await run).added).toBe(0);
    expect(names()).toEqual([]);
  });

  it('folders set up again meanwhile sync at once', async () => {
    const g = gate();
    setUp([slip(1, { scan: g })]);
    const old = useFolderSyncStore.getState().sync('open');
    await g.hit;
    deleteAll();
    setUp([slip(2)]);
    await useFolderSyncStore.getState().sync('tap');
    g.open();
    await old;
    expect(names()).toEqual(['slip-2.png']);
    expect(useFolderSyncStore.getState().phase).toBe('idle');
  });
});

describe('picking images by hand while folder sync runs', () => {
  it('the same slip is queued once', async () => {
    const g = gate();
    setUp([slip(1, { queue: g })]);
    const run = useFolderSyncStore.getState().sync('open');
    await g.hit;
    const mine = slip(1);
    await useQueueStore.getState().enqueue([{ blob: mine, name: 'mine.png' }]);
    g.open();
    await run;
    expect(names()).toEqual(['mine.png']);
    expect(useFolderSyncStore.getState().last?.queued).toBe(0);

    // the tab closes before Review: the slip in the folder is still pulled next time
    useQueueStore.setState({ items: [] });
    await useFolderSyncStore.getState().sync('open');
    expect(names()).toEqual(['slip-1.png']);
  });

  it('two batches at once never exceed the queue limit of 20', async () => {
    const batch = (from: number) =>
      Array.from({ length: 15 }, (_, i) => slip(from + i)).map((f) => ({ blob: f, name: f.name }));
    const { enqueue } = useQueueStore.getState();
    const [a, b] = await Promise.all([enqueue(batch(1)), enqueue(batch(100))]);
    expect(names()).toHaveLength(20);
    expect(a.added + b.added).toBe(20);
    expect(a.skipped.limit + b.skipped.limit).toBe(10);
  });
});

const store = () => useFolderSyncStore.getState();
const pictures = (subs: DirHandleLike[], opened: string[] = []): DirHandleLike => ({
  kind: 'directory',
  name: 'Pictures',
  async *values() {
    yield* subs;
  },
  getDirectoryHandle: async (n) => {
    opened.push(n);
    return subs.find((d) => d.name === n)!;
  },
  queryPermission: async () => 'granted',
});
const settled = () =>
  vi.waitFor(() => {
    expect(Object.values(store().draft?.counts ?? {})).not.toContain('counting');
    expect(useQueueStore.getState().running).toBe(false);
  }, 15_000);

describe('choosing folders (OMX-066b)', () => {
  it('Pictures: known folders are ticked, PaoTang never, Krungsri only by the user', async () => {
    const opened: string[] = [];
    picks = [
      pictures(
        ['K PLUS', 'Krungsri', 'LINE', 'PaoTang'].map((n, i) =>
          folder([slip(i + 1)], undefined, n),
        ),
        opened,
      ),
    ];
    expect(await store().pickRoot()).toBe(true);
    await settled();
    expect(store().draft?.selected).toEqual(['K PLUS']);
    store().toggle('PaoTang');
    store().toggle('Krungsri');
    await settled();
    expect(store().draft?.selected).toEqual(['K PLUS', 'Krungsri']);
    expect(store().draft?.counts.Krungsri).toMatchObject({ total: 1 });
    expect(opened).toEqual(['K PLUS', 'Krungsri']); // counting opens ticked folders only
    expect(names()).toEqual([]); // nothing is pulled before "เริ่มดึง"
    await store().save();
    expect(names().sort()).toEqual(['slip-1.png', 'slip-2.png']);
  });

  it.each(['K PLUS', 'Krungsri', 'My slips'])(
    'picking %s itself from the Pictures button uses that folder',
    async (name) => {
      picks = [folder([slip(1)], undefined, name)];
      expect(await store().pickRoot()).toBe(true);
      expect(store().draft).toMatchObject({ root: null, selected: [name] });
      await store().save();
      expect(names()).toEqual(['slip-1.png']);
    },
  );

  it('PaoTang picked by itself stays locked and blocks nothing else', async () => {
    picks = [folder([slip(1)], undefined, 'PaoTang'), folder([slip(2)], undefined, 'Krungsri')];
    await store().addFolder();
    expect(store().draft).toMatchObject({ locked: ['PaoTang'], folders: [], selected: [] });
    await store().addFolder();
    await store().save();
    expect(names()).toEqual(['slip-2.png']);
  });

  it('a folder added later is pulled at once and the others stay', async () => {
    picks = [
      pictures([folder([slip(1)])]),
      folder([slip(2)], undefined, 'Krungsri'),
      folder([slip(3)], undefined, 'K PLUS'),
    ];
    await store().pickRoot();
    await store().save();
    await store().addFolder();
    expect(names()).toEqual(['slip-1.png', 'slip-2.png']);
    expect(syncedFolderNames(store().config)).toEqual(['K PLUS', 'Krungsri']);
    // the same name again replaces the old handle (new permission), it is not listed twice
    await store().addFolder();
    expect(syncedFolderNames(store().config).sort()).toEqual(['K PLUS', 'Krungsri']);
  });

  it('closing the picker changes nothing and says so', async () => {
    setUp([slip(1)]);
    const { config } = store();
    expect(await store().pickRoot()).toBe(false);
    expect(store()).toMatchObject({ pickFailed: true, pickerAborts: 1, config });
  });

  it('a set-up from the trial page opens as it is, without the locked folder', async () => {
    useFolderSyncStore.setState({
      config: {
        mode: 'folders',
        folders: [folder([slip(1)]), folder([slip(2)], undefined, 'PaoTang')],
      },
      phase: 'idle',
    });
    await store().edit();
    expect(store().draft).toMatchObject({ selected: ['K PLUS'], needsAccess: false });
    await store().sync('open');
    expect(names()).toEqual(['slip-1.png']);
  });
});

describe('skipped slips (AC2, BUG-044 AC7)', () => {
  /** What closing and opening the app does to the queue. */
  const reopen = async () => {
    await settled();
    useFolderSyncStore.setState({ last: null });
    useQueueStore.setState({ items: [] });
    await store().sync('open');
    await settled();
  };
  // setState replaces the items, so the listener must not take that for "removed by the user"
  const closeApp = async () => {
    await settled();
    const { config } = store();
    useFolderSyncStore.setState({ config: null });
    useQueueStore.setState({ items: [] });
    useFolderSyncStore.setState({ config });
    await store().sync('open');
    await settled();
  };

  it('a slip that was only pulled comes back; a skipped one does not', async () => {
    setUp([slip(1), slip(2)]);
    await store().sync('open');
    await settled();
    const first = useQueueStore.getState().items[0]!;
    useQueueStore.getState().setDecision(first.id, 'skipped');
    expect(store().skippedCount).toBe(1);
    await closeApp();
    expect(names()).toEqual(['slip-2.png']);
  });

  it('a skip that was taken back counts as not skipped', async () => {
    setUp([slip(1)]);
    await store().sync('open');
    await settled();
    const { id } = useQueueStore.getState().items[0]!;
    useQueueStore.getState().setDecision(id, 'skipped');
    useQueueStore.getState().setDecision(id, 'pending');
    expect(store().skippedCount).toBe(0);
    await closeApp();
    expect(names()).toEqual(['slip-1.png']);
  });

  it('a removed slip stays away until the user brings skipped slips back', async () => {
    setUp([slip(1)]);
    await store().sync('open');
    await settled();
    useQueueStore.getState().discard(useQueueStore.getState().items[0]!.id);
    await reopen();
    expect(names()).toEqual([]);
    await store().bringBack();
    expect(names()).toEqual(['slip-1.png']);
    expect(store()).toMatchObject({ skippedCount: 0, showSkipped: true });
  });
});

describe('BUG-080 — history shared by several tabs', () => {
  // The flag says "set up", so the history is written; jsdom has no IndexedDB, memory stands in.
  const disk = memoryKv();
  const other = (change: (s: SyncState) => SyncState) =>
    disk.update<SyncState>('state', (now) => change(now ?? EMPTY_STATE));
  const key = () => useQueueStore.getState().items[0]!.syncKey!;
  beforeEach(() => {
    setSyncKv(disk);
    localStorage.setItem('spendy.folder-sync', '1');
  });
  afterEach(async () => {
    await store().reset();
    setSyncKv(null);
  });

  it('a skip, and everything the other tab wrote, is kept', async () => {
    setUp([slip(1), slip(2)]);
    await store().sync('open');
    await settled();
    const theirs = { key: 'kplus|other.png|1|1', hash: 'h' };
    await other((s) => markSkipped(markDone(s, [{ key: 'done', hash: 'd' }]), [theirs]));
    useQueueStore.getState().setDecision(useQueueStore.getState().items[0]!.id, 'skipped');
    await vi.waitFor(async () => {
      const now = await disk.get<SyncState>('state');
      expect(now?.skipped).toHaveLength(2);
      expect(now?.done).toContain('done');
    });
    expect(store().skippedCount).toBe(2);
  });

  it('a slip skipped in the other tab leaves this queue, and is not counted twice', async () => {
    setUp([slip(1), slip(2)]);
    await store().sync('open');
    await settled();
    const skipped = { key: key(), hash: useQueueStore.getState().items[0]!.hash };
    await other((s) => markSkipped(s, [skipped]));
    await store().sync('visible');
    expect(names()).toEqual(['slip-2.png']);
    expect(store().skippedCount).toBe(1);
  });

  it('"delete all data" in another tab: nothing is written back', async () => {
    setUp([slip(1)]);
    await store().sync('open');
    await settled();
    localStorage.removeItem('spendy.folder-sync');
    await disk.del('state');
    useQueueStore.getState().setDecision(useQueueStore.getState().items[0]!.id, 'skipped');
    await new Promise((r) => setTimeout(r, 20));
    expect(await disk.get('state')).toBeUndefined();
  });
});

describe('full queue, switch and permission (OMX-066b)', () => {
  const many = (n: number) => Array.from({ length: n }, (_, i) => slip(i + 1));

  it(
    '20 wait, the rest is counted, and skipped ones make room for the next',
    { timeout: 30_000 },
    async () => {
      setUp(many(25));
      await store().sync('open');
      await settled();
      expect([names().length, store().last?.remaining]).toEqual([20, 5]);
      await store().sync('visible');
      expect([names().length, store().last?.remaining, store().phase]).toEqual([20, 5, 'idle']);
      for (const i of useQueueStore.getState().items)
        useQueueStore.getState().setDecision(i.id, 'skipped');
      await store().sync('visible');
      expect([names().length, store().last?.remaining]).toEqual([5, 0]);
      expect(store().skippedCount).toBe(20);
    },
  );

  it('switched off: nothing is read, folders are kept; on again: it pulls', async () => {
    const files = [slip(1)];
    let listed = 0;
    const dir = folder(files);
    const counted = { ...dir, values: () => (listed++, dir.values()) };
    useFolderSyncStore.setState({ config: { mode: 'folders', folders: [counted] }, phase: 'idle' });
    await store().setPaused(true);
    for (const how of ['open', 'visible', 'tap'] as const) await store().sync(how);
    expect([listed, names()]).toEqual([0, []]);
    await store().setPaused(false);
    expect(names()).toEqual(['slip-1.png']);
  });

  it('switched off while scanning: that round is dropped', async () => {
    const g = gate();
    setUp([slip(1, { scan: g })]);
    const run = store().sync('open');
    await g.hit;
    await store().setPaused(true);
    g.open();
    await run;
    expect(names()).toEqual([]);
    expect(store().phase).toBe('idle');
  });

  it('prompt: one tap asks and pulls', async () => {
    let perm: PermState = 'prompt';
    const dir = folder([slip(1)], async () => perm);
    dir.requestPermission = async () => (perm = 'granted');
    useFolderSyncStore.setState({ config: { mode: 'folders', folders: [dir] }, phase: 'idle' });
    await store().sync('open');
    expect([store().phase, names()]).toEqual(['needsGesture', []]);
    await store().sync('tap');
    expect([store().phase, names()]).toEqual(['idle', ['slip-1.png']]);
  });

  it('one folder without access does not stop the others', async () => {
    useFolderSyncStore.setState({
      config: {
        mode: 'folders',
        folders: [folder([slip(1)]), folder([slip(2)], async () => 'prompt', 'Krungsri')],
      },
      phase: 'idle',
    });
    await store().sync('open');
    expect(names()).toContain('slip-1.png');
    expect(store().phase).toBe('needsGesture');
  });
});
