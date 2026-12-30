import { describe, expect, it, vi } from 'vitest';
import {
  checkPermission,
  defaultSelection,
  folderKey,
  listSubfolders,
  markDone,
  scanForNew,
  type ScanOptions,
} from './sync';
import { EMPTY_STATE, type DirHandleLike, type FileHandleLike, type PermState } from './types';

const NOW = Date.UTC(2026, 11, 30, 3, 0, 0);
const DAY = 86_400_000;

interface FakeFile {
  name: string;
  ageDays: number;
  bytes?: string;
}

/** Fake directory that records every directory it lists and every file it opens. */
function fakeTree(
  spec: Record<string, FakeFile[]>,
  opts: { perm?: PermState; afterRequest?: PermState; rootFiles?: string[] } = {},
) {
  const listed: string[] = [];
  const opened: string[] = [];
  const read: string[] = [];
  const fileHandle = (dir: string, f: FakeFile): FileHandleLike => ({
    kind: 'file',
    name: f.name,
    getFile: async () => {
      opened.push(`${dir}/${f.name}`);
      const body = f.bytes ?? `${dir}/${f.name}`;
      return {
        name: f.name,
        size: body.length,
        type: 'image/jpeg',
        lastModified: NOW - f.ageDays * DAY,
        arrayBuffer: async () => {
          read.push(`${dir}/${f.name}`);
          return new TextEncoder().encode(body).buffer as ArrayBuffer;
        },
      };
    },
  });
  const dir = (name: string): DirHandleLike => ({
    kind: 'directory',
    name,
    async *values() {
      listed.push(name);
      for (const f of spec[name] ?? []) yield fileHandle(name, f);
    },
    getDirectoryHandle: async (n) => {
      if (!(n in spec)) throw Object.assign(new Error('gone'), { name: 'NotFoundError' });
      return dir(n);
    },
  });
  let perm: PermState = opts.perm ?? 'granted';
  const root: DirHandleLike = {
    kind: 'directory',
    name: 'Pictures',
    async *values() {
      listed.push('Pictures');
      for (const n of Object.keys(spec)) yield dir(n);
      for (const n of opts.rootFiles ?? []) yield fileHandle('Pictures', { name: n, ageDays: 1 });
    },
    getDirectoryHandle: async (n) => {
      if (!(n in spec)) throw Object.assign(new Error('gone'), { name: 'NotFoundError' });
      return dir(n);
    },
    queryPermission: async () => perm,
    requestPermission: async () => (perm = opts.afterRequest ?? 'granted'),
  };
  return { root, dir, listed, opened, read };
}

const hash = async (b: ArrayBuffer) => new TextDecoder().decode(b); // identity "hash" for tests
const opts = (o: Partial<ScanOptions> = {}): ScanOptions => ({ now: NOW, limit: 20, hash, ...o });

const PHONE = {
  'K PLUS': [{ name: 'kp1.jpg', ageDays: 2 }],
  Krungsri: [{ name: 'ks1.jpg', ageDays: 3 }],
  'Krungthai NEXT': [],
  'MAKE by KBank': [{ name: 'mk1.png', ageDays: 1 }],
  PaoTang: [],
  'KTC Mobile': [{ name: 'ktc.jpg', ageDays: 1 }],
  LINE: [{ name: 'chat.jpg', ageDays: 1 }],
  Messenger: [{ name: 'm.jpg', ageDays: 1 }],
};

describe('folder sync — choosing folders (OMX-066a)', () => {
  it('matches folder names ignoring case and spaces', () => {
    expect(folderKey('MAKE by KBank')).toBe(folderKey('make  BY kbank'));
    expect(defaultSelection(['k plus', 'KrungThaiNext', 'LINE', 'Paotang', 'Messenger'])).toEqual([
      'k plus',
      'KrungThaiNext',
    ]);
  });

  it('lists only sub-folder names of Pictures — opens no folder and no file', async () => {
    const t = fakeTree(PHONE, { rootFiles: ['screenshot.png'] });
    const names = await listSubfolders(t.root);
    expect(names).toContain('LINE');
    expect(names).not.toContain('screenshot.png');
    expect(defaultSelection(names)).toEqual(['K PLUS', 'Krungthai NEXT', 'MAKE by KBank']);
    expect(t.listed).toEqual(['Pictures']);
    expect(t.opened).toEqual([]);
  });

  it('a scan opens only the ticked sub-folders, never LINE/Messenger/KTC', async () => {
    const t = fakeTree(PHONE);
    const selected = defaultSelection(await listSubfolders(t.root));
    t.listed.length = 0;
    const r = await scanForNew({ mode: 'root', root: t.root, selected }, EMPTY_STATE, opts());
    expect(t.listed.sort()).toEqual([...selected].sort());
    expect(t.opened.some((p) => /LINE|Messenger|KTC/.test(p))).toBe(false);
    expect(r.batch.map((b) => `${b.folder}/${b.name}`)).toEqual([
      'MAKE by KBank/mk1.png', // newest first
      'K PLUS/kp1.jpg',
    ]);
  });
});

describe('folder sync — new files, limits, dedupe (OMX-066a)', () => {
  it('first sync takes only the last 30 days; non-images are ignored', async () => {
    const t = fakeTree({
      'K PLUS': [
        { name: 'old.jpg', ageDays: 45 },
        { name: 'new.jpg', ageDays: 29 },
        { name: 'note.txt', ageDays: 1 },
      ],
    });
    const r = await scanForNew(
      { mode: 'root', root: t.root, selected: ['K PLUS'] },
      EMPTY_STATE,
      opts(),
    );
    expect(r.batch.map((b) => b.name)).toEqual(['new.jpg']);
    expect(r.folders[0]).toMatchObject({ name: 'K PLUS', status: 'ok', images: 2, candidates: 1 });
  });

  it('feeds a big backlog in queue-sized rounds, newest first, without losing or repeating', async () => {
    const many = Array.from({ length: 45 }, (_, i) => ({
      name: `s${String(i).padStart(2, '0')}.jpg`,
      ageDays: 20 - i * 0.1,
    }));
    const t = fakeTree({ 'MAKE by KBank': many });
    const config = { mode: 'root' as const, root: t.root, selected: ['MAKE by KBank'] };
    let state = EMPTY_STATE;
    const all: string[] = [];
    for (const [size, left] of [
      [20, 25],
      [20, 5],
      [6, 0], // 5 old ones + a slip that arrived in between, which comes first
    ] as const) {
      if (size === 6) many.push({ name: 'fresh.jpg', ageDays: 0.1 });
      const r = await scanForNew(config, state, opts({ limit: 20 }));
      expect(r.batch).toHaveLength(size);
      expect(r.remaining).toBe(left);
      all.push(...r.batch.map((b) => b.name));
      state = markDone(r.state, r.batch);
    }
    const names = many.map((m) => m.name).reverse();
    expect(all).toEqual([...names.slice(1, 41), 'fresh.jpg', ...names.slice(41)]);
    const last = await scanForNew(config, state, opts());
    expect(last.batch).toEqual([]);
    expect(last.state.since.makebykbank).toBe(NOW - 0.1 * DAY); // cursor moves once all is done
    expect(last.state.done).toHaveLength(1); // older keys are pruned
  });

  it('a slip that was pulled but never reviewed comes back after the tab closes', async () => {
    const t = fakeTree({ 'K PLUS': [{ name: 'a.jpg', ageDays: 1 }] });
    const config = { mode: 'root' as const, root: t.root, selected: ['K PLUS'] };
    const r1 = await scanForNew(config, EMPTY_STATE, opts());
    const queuedKeys = new Set(r1.batch.map((b) => b.key));
    const same = await scanForNew(config, r1.state, opts({ queuedKeys }));
    expect(same.batch).toEqual([]); // still in the queue: not pulled twice
    const reopened = await scanForNew(config, same.state, opts());
    expect(reopened.batch.map((b) => b.name)).toEqual(['a.jpg']);
    const after = await scanForNew(config, markDone(reopened.state, reopened.batch), opts());
    expect(after.batch).toEqual([]);
  });

  it('never opens a locked folder, even from an older set-up', async () => {
    const t = fakeTree(PHONE);
    const selected = ['krungsri', 'PaoTang', 'K PLUS'];
    const r = await scanForNew({ mode: 'root', root: t.root, selected }, EMPTY_STATE, opts());
    expect(t.listed).toEqual(['K PLUS']);
    expect(r.folders.map((f) => f.name)).toEqual(['K PLUS']);
  });

  it('later syncs filter by lastModified before reading bytes', async () => {
    const files = [
      { name: 'a.jpg', ageDays: 5 },
      { name: 'b.jpg', ageDays: 4 },
    ];
    const t = fakeTree({ 'K PLUS': files });
    const config = { mode: 'root' as const, root: t.root, selected: ['K PLUS'] };
    const r1 = await scanForNew(config, EMPTY_STATE, opts());
    files.push({ name: 'c.jpg', ageDays: 0.5 });
    t.read.length = 0;
    const spy = vi.fn(hash);
    const r2 = await scanForNew(config, markDone(r1.state, r1.batch), opts({ hash: spy }));
    expect(r2.batch.map((b) => b.name)).toEqual(['c.jpg']);
    expect(t.read).toEqual(['K PLUS/c.jpg']); // a.jpg / b.jpg were not read again
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('skips images whose hash is already saved or was queued from another folder', async () => {
    const t = fakeTree({
      'K PLUS': [{ name: 'x.jpg', ageDays: 1, bytes: 'SAME' }],
      'MAKE by KBank': [
        { name: 'copy.jpg', ageDays: 0.5, bytes: 'SAME' },
        { name: 'saved.jpg', ageDays: 0.4, bytes: 'SAVED' },
      ],
    });
    const r = await scanForNew(
      { mode: 'root', root: t.root, selected: ['K PLUS', 'MAKE by KBank'] },
      EMPTY_STATE,
      opts({ savedHashes: new Set(['SAVED']) }),
    );
    expect(r.batch.map((b) => b.name)).toEqual(['copy.jpg']);
    expect(r.duplicates).toBe(2);
  });

  it('a ticked folder that disappeared is reported, the others still sync', async () => {
    const t = fakeTree({ 'K PLUS': [{ name: 'a.jpg', ageDays: 1 }] });
    const r = await scanForNew(
      { mode: 'root', root: t.root, selected: ['K PLUS', 'Krungthai NEXT'] },
      EMPTY_STATE,
      opts(),
    );
    expect(r.folders.find((f) => f.name === 'Krungthai NEXT')?.status).toBe('missing');
    expect(r.batch).toHaveLength(1);
  });

  it('works with several individually picked folders (fallback mode)', async () => {
    const t = fakeTree(PHONE);
    const r = await scanForNew(
      { mode: 'folders', folders: [t.dir('K PLUS'), t.dir('MAKE by KBank'), t.dir('PaoTang')] },
      EMPTY_STATE,
      opts(),
    );
    expect(r.batch.map((b) => b.folder).sort()).toEqual(['K PLUS', 'MAKE by KBank']);
  });
});

describe('folder sync — permission (OMX-066a)', () => {
  it('granted ⇒ no prompt needed; prompt stays prompt without a gesture', async () => {
    const ok = fakeTree(PHONE, { perm: 'granted' });
    expect(await checkPermission({ mode: 'root', root: ok.root, selected: [] }, false)).toBe(
      'granted',
    );
    const p = fakeTree(PHONE, { perm: 'prompt' });
    const config = { mode: 'root' as const, root: p.root, selected: [] };
    expect(await checkPermission(config, false)).toBe('prompt');
    expect(await checkPermission(config, true)).toBe('granted'); // one tap → browser prompt
  });

  it('denied after the prompt is reported as denied', async () => {
    const p = fakeTree(PHONE, { perm: 'prompt', afterRequest: 'denied' });
    const log: string[] = [];
    expect(
      await checkPermission({ mode: 'root', root: p.root, selected: [] }, true, (b, a) =>
        log.push(`${b}→${a}`),
      ),
    ).toBe('denied');
    expect(log).toEqual(['prompt→denied']);
  });
});
