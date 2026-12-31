import { beforeEach, describe, expect, it } from 'vitest';
import { BILLS_KEY, importBills, useBillStore } from './billStore';
import { useAppStore } from './appStore';
import { createMemoryStorage, STORAGE_KEY, type KeyValueStorage } from '../services/storage';
import { sampleBill } from '../domain/bill/__fixtures__/storedBill';
import type { StoredBill } from '../domain/bill';

let mem: KeyValueStorage;
const st = () => useBillStore.getState();
const disk = (): StoredBill[] => JSON.parse(mem.getItem(BILLS_KEY)!).bills;
const put = (bills: unknown[]) => mem.setItem(BILLS_KEY, JSON.stringify({ version: 1, bills }));
const backups = () => mem.keys().filter((k) => k.startsWith(`${BILLS_KEY}.corrupt.`));
const full = (): KeyValueStorage => ({
  ...mem,
  setItem: () => {
    throw new Error('QuotaExceededError');
  },
});
const boot = (storage: KeyValueStorage = mem) => {
  useAppStore.setState({
    storage,
    banners: {
      storageUnavailable: false,
      storageFull: false,
      corruptKey: null,
      otherTab: false,
    },
  });
  useBillStore.setState({ ready: false, bills: [], peopleNames: [] });
  st().init();
};
const otherTab = (key: string | null = BILLS_KEY) =>
  window.dispatchEvent(new StorageEvent('storage', { key }));

beforeEach(() => {
  mem = createMemoryStorage();
  boot();
});

describe('billStore', () => {
  it('saves, updates, removes and restores in its own key', () => {
    expect(st().ready).toBe(true);
    expect(st().save(sampleBill())).toBe(true);
    expect(st().save(sampleBill({ name: 'แก้แล้ว' }))).toBe(true);
    expect(disk().map((b) => b.name)).toEqual(['แก้แล้ว']);
    expect(mem.getItem(STORAGE_KEY)).toBeNull();
    const removed = st().remove('b1')!;
    expect(removed.id).toBe('b1');
    expect(st().remove('b1')).toBeNull();
    expect(st().restore(removed)).toBe(true);
    expect(st().restore({ ...removed, name: 'ไม่ทับ' })).toBe(true);
    expect(disk().map((b) => b.name)).toEqual(['แก้แล้ว']);
  });

  it('refuses an invalid bill', () => {
    expect(st().save(sampleBill({ paidBy: 'ghost' }))).toBe(false);
    expect(st().bills).toEqual([]);
  });

  it('lists used names, latest first, unique, without me', () => {
    st().save(sampleBill());
    st().save(
      sampleBill({
        id: 'b2',
        updatedAt: '2026-11-14T00:00:00.000Z',
        people: [
          { id: 'me', name: '' },
          { id: 'p1', name: 'ซี' },
          { id: 'p2', name: 'บี' },
        ],
        settled: {},
      }),
    );
    expect(st().peopleNames).toEqual(['ซี', 'บี', 'เอ']);
    st().deleteAll();
    expect(st().peopleNames).toEqual([]);
  });

  it('keeps memory and disk when storage is full, and raises the app banner', () => {
    st().save(sampleBill());
    useAppStore.setState({ storage: full() });
    useBillStore.setState({ ready: false });
    st().init();
    const before = mem.getItem(BILLS_KEY);
    expect(st().save(sampleBill({ id: 'b2' }))).toBe(false);
    expect(st().remove('b1')).toBeNull();
    expect(st().bills.map((b) => b.id)).toEqual(['b1']);
    expect(mem.getItem(BILLS_KEY)).toBe(before);
    expect(useAppStore.getState().banners.storageFull).toBe(true);
  });

  it('keeps good bills when one is damaged and backs up the raw value', () => {
    put([sampleBill(), { id: 'broken' }, sampleBill({ id: 'b3' })]);
    const raw = mem.getItem(BILLS_KEY);
    boot();
    expect(st().bills.map((b) => b.id)).toEqual(['b1', 'b3']);
    expect(backups()).toHaveLength(1);
    expect(mem.getItem(backups()[0]!)).toBe(raw);
    expect(useAppStore.getState().banners.corruptKey).toBe(backups()[0]);
    expect(disk()).toHaveLength(2);
  });

  it('backs up a value that is not a bill file at all', () => {
    mem.setItem(BILLS_KEY, '{oops');
    boot();
    expect(st().bills).toEqual([]);
    expect(mem.getItem(backups()[0]!)).toBe('{oops');
  });

  it('never overwrites damaged data that could not be backed up', () => {
    mem.setItem(BILLS_KEY, '{oops');
    // Only the copy fails; writing over the original would still work.
    boot({
      ...mem,
      setItem: (k, v) => (k === BILLS_KEY ? mem.setItem(k, v) : full().setItem(k, v)),
    });
    expect(st().save(sampleBill())).toBe(false);
    expect(mem.getItem(BILLS_KEY)).toBe('{oops');
  });

  it('reloads when another tab saves, and does not overwrite it', () => {
    st().save(sampleBill());
    put([sampleBill(), sampleBill({ id: 'other' })]);
    otherTab();
    expect(st().bills.map((b) => b.id)).toEqual(['b1', 'other']);
    expect(useAppStore.getState().banners.otherTab).toBe(true);
    // Even before the event arrives, a write starts from what is on disk.
    put([...disk(), sampleBill({ id: 'late' })]);
    st().save(sampleBill({ id: 'mine' }));
    expect(disk().map((b) => b.id)).toEqual(['b1', 'other', 'late', 'mine']);
    mem.removeItem(BILLS_KEY);
    otherTab(null);
    expect(st().bills).toEqual([]);
  });

  it('BUG-065: update works on the latest bill on disk and never revives a deleted one', () => {
    st().save(sampleBill());
    const paid = { satang: 1, at: '2026-11-14T00:00:00.000Z' };
    put([sampleBill({ settled: { p2: paid } })]); // another tab, event not here yet
    expect(st().update('b1', (b) => b && { ...b, name: 'ใหม่' })).toBe(true);
    expect(disk()[0]).toMatchObject({ name: 'ใหม่', settled: { p2: paid } });
    put([]);
    expect(st().update('b1', (b) => b && { ...b, name: 'อีก' })).toBe(false);
    expect(disk()).toEqual([]);
    expect(st().bills).toEqual([]);
  });

  it('deleteAll removes bills and their damaged-data copies', () => {
    mem.setItem(`${BILLS_KEY}.corrupt.1`, 'x');
    st().save(sampleBill());
    st().deleteAll();
    expect(mem.keys()).toEqual([]);
    expect(st().bills).toEqual([]);
  });

  it('import merges by id with the newer updatedAt winning, and can replace or undo', () => {
    st().save(sampleBill({ name: 'เดิม' }));
    const newer = sampleBill({ name: 'ใหม่กว่า', updatedAt: '2026-11-20T00:00:00.000Z' });
    expect(importBills([newer, sampleBill({ id: 'b2' })], 'merge').ok).toBe(true);
    importBills([newer, sampleBill({ id: 'b2' })], 'merge');
    importBills([sampleBill({ name: 'เก่า' })], 'merge');
    expect(st().bills.map((b) => [b.id, b.name])).toEqual([
      ['b1', 'ใหม่กว่า'],
      ['b2', 'มื้อเย็นสมมติ'],
    ]);
    const replaced = importBills([sampleBill({ id: 'b9' })], 'replace');
    expect(disk().map((b) => b.id)).toEqual(['b9']);
    replaced.undo();
    expect(disk().map((b) => b.id)).toEqual(['b1', 'b2']);
    expect(st().bills).toHaveLength(2);
  });

  it('import on a full device changes nothing', () => {
    useAppStore.setState({ storage: full() });
    useBillStore.setState({ ready: false });
    st().init();
    expect(importBills([sampleBill()], 'merge').ok).toBe(false);
    expect(st().bills).toEqual([]);
  });
});
