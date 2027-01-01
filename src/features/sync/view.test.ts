import { describe, expect, it } from 'vitest';
import type { QueueItem } from '../../store/queueStore';
import { syncBar, type SyncViewInput } from './view';

const item = (p: Partial<QueueItem>) =>
  ({ status: 'done', decision: 'pending', syncKey: 'k', folder: 'K PLUS', ...p }) as QueueItem;
const at = (p: Partial<SyncViewInput> = {}): SyncViewInput => ({
  phase: 'idle',
  last: null,
  requests: [],
  showSkipped: false,
  paused: false,
  ...p,
});

describe('sync bar (OMX-066b)', () => {
  it('stays away when nothing needs the user', () => {
    expect(syncBar(at(), [])).toBeNull();
    expect(syncBar(at({ phase: 'scanning' }), [])).toBeNull();
    expect(syncBar(at(), [item({ syncKey: undefined })])).toBeNull(); // picked by hand
    expect(syncBar(at(), [item({ decision: 'skipped' })])).toBeNull(); // only a top-up
  });
  it('reads, then offers the slips per folder', () => {
    const q = [
      item({}),
      item({ status: 'recognizing', folder: 'Krungsri' }),
      item({ status: 'waiting' }),
    ];
    expect(syncBar(at(), q)).toMatchObject({ kind: 'reading', total: 3, ready: 1, index: 2 });
    expect(syncBar(at(), [item({}), item({ folder: 'Krungsri' })])).toMatchObject({
      kind: 'found',
      total: 2,
      folders: [
        { name: 'K PLUS', count: 1 },
        { name: 'Krungsri', count: 1 },
      ],
    });
  });
  it('BUG-077: says when the reader is loading, and moves while a slip is being read', () => {
    const q = (p: Partial<QueueItem>) => [item({}), item(p), item({ status: 'waiting' })];
    const bar = (p: Partial<QueueItem>) => syncBar(at(), q(p));
    expect(bar({ status: 'loadingModel', progress: 40 })).toMatchObject({
      kind: 'reading',
      loading: 40,
      percent: 33,
    });
    expect(bar({ status: 'recognizing', progress: 50 })).toMatchObject({
      loading: null,
      percent: 50,
    });
    // a slip picked by hand is read first: the wait is the same
    const mine = item({ status: 'loadingModel', progress: 0, syncKey: undefined });
    expect(syncBar(at(), [mine, item({ status: 'waiting' })])).toMatchObject({ loading: 0 });
    expect(syncBar(at(), [item({})])).toMatchObject({ loading: null, percent: 100 });
  });
  it('BUG-079: images that could not be read are counted apart', () => {
    expect(syncBar(at(), [item({}), item({ status: 'failed' })])).toMatchObject({
      kind: 'found',
      total: 2,
      failed: 1,
      ready: 1,
      folders: [{ name: 'K PLUS', count: 1 }],
    });
  });
  it('a full queue counts every waiting slip and what is left', () => {
    const q = [item({}), item({ syncKey: undefined, folder: undefined })];
    expect(syncBar(at({ last: { remaining: 7 } }), q)).toMatchObject({ total: 2, rest: 7 });
  });
  it('slips asked back show although top-ups start skipped', () => {
    expect(syncBar(at({ showSkipped: true }), [item({ decision: 'skipped' })])?.kind).toBe('found');
  });
  it('permission: one tap, then a way on after each refusal', () => {
    const kind = (p: Partial<SyncViewInput>) => syncBar(at(p), [])?.kind;
    expect(kind({ phase: 'needsGesture' })).toBe('grant');
    expect(kind({ phase: 'needsGesture', requests: ['prompt→prompt'] })).toBe('denied');
    expect(kind({ phase: 'denied', requests: ['prompt→denied'] })).toBe('denied');
    expect(kind({ phase: 'denied', requests: ['denied→denied'] })).toBe('deniedAgain');
    expect(kind({ phase: 'needsGesture', paused: true })).toBeUndefined();
  });
});
