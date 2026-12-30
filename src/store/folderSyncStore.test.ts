/** OMX-066a — races between folder sync, "delete all data" and picking images by hand. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useFolderSyncStore } from './folderSyncStore';
import { useQueueStore } from './queueStore';
import type { DirHandleLike, FileLike, PermState } from '../services/folderSync/types';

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

const folder = (files: FileLike[], perm: () => Promise<PermState>): DirHandleLike => ({
  kind: 'directory',
  name: 'K PLUS',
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

beforeEach(() => {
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
