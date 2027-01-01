import { beforeEach, describe, expect, it } from 'vitest';
import { ME, type StoredBill } from '../../domain/bill';
import deckText from '../../../design/copy-deck.json?raw';
import { initI18n } from '../../i18n';
import { createMemoryStorage, type KeyValueStorage } from '../../services/storage';
import { useAppStore } from '../../store/appStore';
import { BILLS_KEY, useBillStore } from '../../store/billStore';
import { useUiStore } from '../../store/uiStore';
import {
  ALL,
  forgetPerson,
  restoreItem,
  restoreShares,
  splitEqually,
  stepShare,
  tapDish,
  withCoupon,
  withItem,
  withKnownPeople,
  withoutItem,
} from './edits';
import { withoutPerson } from './model';
import { billSession, type BillSession } from './session';

const { th, en } = JSON.parse(deckText);
initI18n('th').addResourceBundle('th', 'translation', { bills: th.bills }, true, true);

const NOW = '2026-12-31T03:00:00.000Z';
const dish = (id: string, price: number, shares: Record<string, number>) => ({
  id,
  name: id,
  unitPriceSatang: price,
  qty: 1,
  shares,
});
const bill = (patch: Partial<StoredBill> = {}): StoredBill => ({
  id: 'x',
  groupId: null,
  name: 'บิลสมมติ',
  date: '2026-12-31',
  status: 'confirmed',
  people: [ME, 'a', 'b'].map((id) => ({ id, name: id === ME ? '' : id })),
  paidBy: ME,
  items: [dish('fish', 40000, { [ME]: 1, a: 1, b: 2 }), dish('tea', 6000, { a: 1 })],
  charges: { vatMode: 'none' },
  settled: {},
  createdAt: NOW,
  updatedAt: NOW,
  ...patch,
});

let mem: KeyValueStorage;
let full: boolean;
let session: BillSession;
const disk = (): StoredBill => JSON.parse(mem.getItem(BILLS_KEY)!).bills[0];
const toast = () => useUiStore.getState().toast;

beforeEach(() => {
  mem = createMemoryStorage();
  full = false;
  const storage: KeyValueStorage = {
    ...mem,
    setItem: (key, value) => {
      if (full) throw new Error('QuotaExceededError');
      mem.setItem(key, value);
    },
  };
  useAppStore.setState({ storage });
  useUiStore.setState({ toast: null });
  useBillStore.setState({ ready: false, bills: [], failure: null });
  useBillStore.getState().init();
  useBillStore.getState().save(bill());
  session = billSession(bill(), true);
});

describe('BUG-073: a person added again starts afresh', () => {
  it('gets one portion, not the one a tap took away before', () => {
    const memory = new Map();
    session.update(tapDish('fish', 'b', memory));
    session.update((b) => withoutPerson(b, 'b'));
    forgetPerson(memory, 'b');
    session.update((b) => ({ ...b, people: [...b.people, { id: 'b', name: 'b' }] }));
    session.update(tapDish('fish', 'b', memory));
    expect(disk().items[0]!.shares).toEqual({ [ME]: 1, a: 1, b: 1 });
  });
});

describe('BUG-075: "not saved" says what to do', () => {
  it.each([
    ['th', th.bills.notSavedFull, ['อย่าเพิ่งออกจากหน้านี้', 'แก้อีกครั้ง']],
    ['en', en.bills.notSavedFull, ['Stay here', 'free space', 'edit again']],
  ])('%s', (_, text, steps) => {
    for (const step of steps) expect(text).toContain(step);
  });
});

describe('BUG-068: a change is saved, or the user is told', () => {
  it('undo of a deleted dish after its only eater left: saved, without that person', () => {
    const before = disk();
    session.update(withoutItem('tea'));
    session.update((b) => withoutPerson(b, 'a'));
    expect(session.update(restoreItem(before, 'tea'))).toBe(true);
    expect(disk().items[1]).toMatchObject({ id: 'tea', shares: {} });
    expect(disk()).toMatchObject({ status: 'draft', wasConfirmed: true }); // nobody has the tea
    expect(session.update(withItem('fish', { unitPriceSatang: 50000 }))).toBe(true);
    expect(disk().items[0]!.unitPriceSatang).toBe(50000);
    expect(toast()).toBeNull();
  });
  it('undo of "split equally" after a person left', () => {
    const before = disk();
    session.update(splitEqually);
    session.update((b) => withoutPerson(b, 'b'));
    expect(session.update(restoreShares(before))).toBe(true);
    expect(disk().items.map((i) => i.shares)).toEqual([{ [ME]: 1, a: 1 }, { a: 1 }]);
  });
  it('undo puts the dish back in its place, and only once', () => {
    const before = bill();
    expect(restoreItem(before, 'fish')(withoutItem('fish')(before))).toEqual(before);
    expect(restoreItem(before, 'fish')(before)).toBe(before);
  });
  it('drops every mention of somebody who is not on the bill', () => {
    const ghost = { ghost: 5 };
    const b = withKnownPeople(
      bill({
        paidBy: 'ghost',
        items: [dish('fish', 1, ghost)],
        charges: { personalDiscountsSatang: ghost },
        settled: { ghost: { satang: 1, at: NOW } },
      }),
    );
    expect(b).toMatchObject({ paidBy: null, charges: { personalDiscountsSatang: {} } });
    expect([b.items[0]!.shares, b.settled]).toEqual([{}, {}]);
    expect(withKnownPeople(bill())).toEqual(bill());
  });
  it('a change that is not valid is told, dropped, and does not block the next one', () => {
    const before = disk();
    expect(session.update(withCoupon('a', 99_999_999_999))).toBe(false);
    expect(toast()).toMatchObject({ message: th.bills.notSavedInvalid, variant: 'error' });
    expect(session.unsaved).toBeNull();
    expect(disk()).toEqual(before);
    expect(session.update((b) => ({ ...b, name: 'ใหม่' }))).toBe(true);
    expect(disk().name).toBe('ใหม่');
  });
  it('a full device is told with its own message; what was typed stays and is saved later', () => {
    full = true;
    expect(session.update((b) => ({ ...b, name: 'ก' }))).toBe(false);
    const first = toast();
    expect(first).toMatchObject({ message: th.bills.notSavedFull, variant: 'error' });
    session.update((b) => ({ ...b, name: `${b.name}ข` }));
    expect(toast()).toBe(first); // not once per key
    expect(session.unsaved?.name).toBe('กข');
    full = false;
    expect(session.update(withItem('tea', { qty: 2 }))).toBe(true);
    expect(session.unsaved).toBeNull();
    expect(disk()).toMatchObject({ name: 'กข', items: [{}, { qty: 2 }] });
  });
  it('a bill deleted in another tab stays deleted, without a message about saving', () => {
    mem.setItem(BILLS_KEY, JSON.stringify({ version: 1, bills: [] }));
    expect(session.update((b) => ({ ...b, name: 'ใหม่' }))).toBe(false);
    expect(useBillStore.getState().failure).toBe('gone');
    expect(disk()).toBeUndefined();
    expect(toast()).toBeNull();
  });
  it('the last person cannot be taken out', () => {
    session.update((b) => withoutPerson(b, 'a'));
    session.update((b) => withoutPerson(b, 'b'));
    session.update((b) => withoutPerson(b, ME));
    expect(disk().people.map((p) => p.id)).toEqual([ME]);
  });
});

describe('BUG-070: portions survive a tap', () => {
  const custom = { [ME]: 1, a: 1, b: 2 };
  const shares = () => disk().items[0]!.shares;
  const setup = () => {
    const memory = new Map();
    return (...brushes: string[]) =>
      brushes.forEach((brush) => session.update(tapDish('fish', brush, memory)));
  };
  it.each([[['b', 'b']], [[ALL, ALL]], [['b', ME, 'b', ME]], [[ALL, 'b', ME, 'a']], [['b', ALL]]])(
    '%j gives the same portions back',
    (taps) => {
      setup()(...taps);
      expect(shares()).toEqual(custom);
    },
  );
  it('takes away only what was tapped, and gives 1 to somebody new', () => {
    const tap = setup();
    tap('b');
    expect(shares()).toEqual({ [ME]: 1, a: 1 });
    tap(ALL, ALL);
    expect(shares()).toEqual({});
    session.update(tapDish('tea', ME, new Map()));
    expect(disk().items[1]!.shares).toEqual({ [ME]: 1, a: 1 });
  });
  it('"everyone" keeps the portions already set', () => {
    session.update((b) => ({ ...b, people: [...b.people, { id: 'c', name: 'c' }] }));
    setup()(ALL);
    expect(shares()).toEqual({ ...custom, c: 1 });
  });
  it('a portion set to 0 by hand is not remembered', () => {
    const tap = setup();
    tap('b', 'b');
    session.update(stepShare('fish', 'b', -1));
    session.update(stepShare('fish', 'b', -1));
    tap('b');
    expect(shares()).toEqual({ [ME]: 1, a: 1, b: 1 });
  });
  it('undo of "split equally" gives the portions back', () => {
    const before = disk();
    session.update(splitEqually);
    expect(shares()).toEqual({ [ME]: 1, a: 1, b: 1 });
    session.update(restoreShares(before));
    expect({ ...disk(), updatedAt: NOW }).toEqual({ ...before, updatedAt: NOW });
  });
});

describe('BUG-069: a field in error', () => {
  it('makes a confirmed bill unfinished until it is put right, whatever else is changed', () => {
    session.setFieldError(true);
    expect(disk()).toMatchObject({ status: 'draft', wasConfirmed: true });
    session.update((b) => ({ ...b, name: 'ใหม่' }));
    expect(disk()).toMatchObject({ name: 'ใหม่', status: 'draft', wasConfirmed: true });
    session.setFieldError(false);
    expect(disk().status).toBe('confirmed');
  });
  it('leaves the bill unfinished when the page is left', () => {
    session.setFieldError(true);
    session.leaveFields();
    expect(disk().status).toBe('draft');
    billSession(disk(), true).setFieldError(false); // opening it again confirms nothing
    expect(disk().status).toBe('draft');
    session.update((b) => ({ ...b, status: 'confirmed' })); // "to the summary"
    expect(disk().status).toBe('confirmed');
  });
  it('does not write a new bill nobody has filled in', () => {
    const fresh = billSession(bill({ id: 'new', status: 'draft' }), false);
    fresh.setFieldError(true);
    expect(useBillStore.getState().bills).toHaveLength(1);
  });
});
