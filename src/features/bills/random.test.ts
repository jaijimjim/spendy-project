/**
 * Random taps on an open bill, with a fixed seed. After every one: the file on disk is valid, the
 * screen shows what is on disk (or the user was told why not), and undo gives back what was there.
 */
import { expect, it } from 'vitest';
import { ME, type StoredBill } from '../../domain/bill';
import { parseStoredBill } from '../../domain/bill/schema';
import deckText from '../../../design/copy-deck.json?raw';
import { initI18n } from '../../i18n';
import { createMemoryStorage } from '../../services/storage';
import { useAppStore } from '../../store/appStore';
import { BILLS_KEY, useBillStore } from '../../store/billStore';
import { useUiStore } from '../../store/uiStore';
import {
  ALL,
  hasDish,
  restoreItem,
  restoreShares,
  splitEqually,
  stepShare,
  tapDish,
  withBillDiscount,
  withCharges,
  withCoupon,
  withItem,
  withoutBillDiscount,
  withoutCoupon,
  withoutItem,
  withPayer,
  withShares,
  type TakenAway,
} from './edits';
import {
  blankItem,
  evaluate,
  everyone,
  isBlankItem,
  restorePerson,
  withoutPerson,
  withPerson,
  withStatus,
} from './model';
import { billSession } from './session';
import { check } from './summaryModel';

const { th } = JSON.parse(deckText);
initI18n('th').addResourceBundle('th', 'translation', { bills: th.bills }, true, true);

const SEED = 20261231;
const RUNS = 500;
const TAPS = 30;
const NOW = '2026-12-31T03:00:00.000Z';
const FRIENDS = ['a', 'b', 'c', 'd'].map((id) => ({ id, name: id }));
const TOO_LARGE = 'coupon that is too large';
const EVERYBODY = [{ id: ME, name: '' }, ...FRIENDS];

type Change = (bill: StoredBill) => StoredBill;

function random(seed: number) {
  let s = seed >>> 0;
  const int = (a: number, b: number) => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return a + ((s >>> 8) % (b - a + 1));
  };
  const chance = (percent: number) => int(1, 100) <= percent;
  const pick = <T>(list: readonly T[]): T => list[int(0, list.length - 1)]!;
  return { int, chance, pick };
}

const { int, chance, pick } = random(SEED);
const price = () => pick([null, 0, int(1, 90_000), int(1, 90_000), int(1, 90_000)]);

function startBill(): StoredBill {
  const people = EVERYBODY.slice(0, int(2, 5));
  const bill: StoredBill = {
    id: 'x',
    groupId: null,
    name: 'บิลสมมติ',
    date: '2026-12-31',
    status: 'confirmed',
    people,
    paidBy: pick(people).id,
    items: Array.from({ length: int(1, 4) }, (_, i) => ({
      id: `i${i}`,
      name: `i${i}`,
      unitPriceSatang: int(1, 90_000),
      qty: int(1, 3),
      shares: Object.fromEntries(
        people
          .filter((_p, k) => k === i % people.length || chance(50))
          .map((p) => [p.id, int(1, 4)]),
      ),
    })),
    charges: { vatMode: 'none' },
    settled: {},
    createdAt: NOW,
    updatedAt: NOW,
  };
  for (const p of people)
    if (p.id !== bill.paidBy && chance(40)) bill.settled[p.id] = { satang: int(1, 9000), at: NOW };
  return withStatus(bill);
}

/** One press on the items, assign or payer screen (no undo), built from what the screen shows. */
function press(shown: StoredBill): [name: string, change: Change] {
  const item = shown.items.length ? pick(shown.items).id : 'none';
  const person = pick(EVERYBODY);
  const guest = pick(shown.people).id;
  const added = { ...blankItem(), id: `n${int(0, 1e6)}` };
  const presses: [string, Change][] = [
    ['rename', (b) => ({ ...b, name: `ชื่อ ${int(1, 99)}` })],
    ['add item', (b) => ({ ...b, items: [...b.items, added] })],
    ['price', withItem(item, { unitPriceSatang: price() })],
    ['quantity', withItem(item, { qty: int(1, 999) })],
    ['item discount', withItem(item, { discountBp: undefined, discountSatang: int(1, 9000) })],
    ['item percent', withItem(item, { discountBp: int(1, 10_000), discountSatang: undefined })],
    ['bill discount', withBillDiscount(chance(50) ? { satang: int(1, 9000) } : { percentBp: 500 })],
    ['remove bill discount', withoutBillDiscount(0)],
    ['coupon', withCoupon(guest, int(1, 9000))],
    [TOO_LARGE, withCoupon(guest, 99_999_999_999)],
    ['coupon of somebody who left', withCoupon(person.id, 100)],
    ['remove coupon', withoutCoupon(guest)],
    ['service', withCharges({ serviceChargeBp: pick([0, 1000]) })],
    ['vat', withCharges({ vatMode: pick(['none', 'included', 'excluded'] as const) })],
    ['rounding', withCharges({ roundingSatang: pick([undefined, int(-99, 99)]) })],
    ['printed total', withCharges({ printedTotalSatang: pick([undefined, int(1, 90_000)]) })],
    ['drop blank rows', (b) => ({ ...b, items: b.items.filter((i) => !isBlankItem(i)) })],
    ['portion', stepShare(item, guest, pick([-1, 1]))],
    ['equal portions', withShares(item, () => everyone(shown.people))],
    ['add person', (b) => withPerson(b, person)],
    ['payer', withPayer(person)],
    ['confirm', (b) => ({ ...b, status: 'confirmed' })],
  ];
  return pick(presses);
}

const same = (bill: StoredBill) => ({ ...bill, updatedAt: NOW });

it(`${RUNS} random orders of ${TAPS} taps: always valid, shown = saved, undo gives it back`, () => {
  const seen = new Map<string, number>();
  for (let run = 0; run < RUNS; run++) {
    const mem = createMemoryStorage();
    let full = false;
    useAppStore.setState({
      storage: {
        ...mem,
        setItem: (key, value) => {
          if (full) throw new Error('QuotaExceededError');
          mem.setItem(key, value);
        },
      },
    });
    useBillStore.setState({ ready: false, bills: [], failure: null });
    const initial = startBill();
    expect(useBillStore.getState().save(initial)).toBe(true);
    let session = billSession(initial, true);
    let memory: TakenAway = new Map();
    /** The undo message on screen: any later tap may come first. */
    let pending: Change | null = null;
    const log: string[] = [];
    const disk = (): StoredBill => JSON.parse(mem.getItem(BILLS_KEY)!).bills[0];
    const shown = () => session.unsaved ?? useBillStore.getState().bills[0]!;
    /** What the next change starts from: news from another tab may not be on screen yet. */
    const latest = () => session.unsaved ?? disk();

    const verify = (saved: boolean) => {
      const at = `run ${run}: ${log.join(' > ')}`;
      expect(parseStoredBill(disk()), at).toEqual(disk());
      if (saved) expect(shown(), at).toEqual(disk());
      else {
        const { failure } = useBillStore.getState();
        const text = failure === 'full' ? th.bills.notSavedFull : th.bills.notSavedInvalid;
        expect(useUiStore.getState().toast?.message, at).toBe(text);
        // Only an amount that is too large may be refused. An undo never is (BUG-068).
        const last = log.at(-1)!;
        expect(failure === 'full' ? ['full device'] : ['full device', TOO_LARGE], at).toContain(
          last,
        );
        if (failure === 'full') expect(session.unsaved, at).not.toBeNull();
      }
      expect(parseStoredBill(shown()), at).not.toBeNull();
      // Counted on the list only when everything works out, and then to the satang.
      const state = check(disk());
      if (disk().status === 'confirmed') {
        expect(state.block, at).toBeNull();
        const { result } = evaluate(disk());
        const parts = Object.values(result!.shares).reduce((n, p) => n + p.totalSatang, 0);
        expect(parts, at).toBe(result!.totalSatang);
      } else expect(state.block, at).not.toBeNull();
    };
    const act = (name: string, change: Change) => {
      log.push(name);
      seen.set(name, (seen.get(name) ?? 0) + 1);
      useUiStore.setState({ toast: null });
      const saved = session.update(change);
      verify(saved);
      return saved;
    };
    const undoable = (name: string, change: Change, undo: (before: StoredBill) => Change) => {
      const before = latest();
      if (!act(name, change)) return;
      pending = undo(before);
      if (chance(50)) return;
      if (!act(`undo ${name}`, pending)) return;
      pending = null;
      // A bill left with a field in error is confirmed by the next change: only the status differs.
      expect(same(shown()), log.join(' > ')).toEqual(same(withStatus(before)));
    };

    for (let tap = 0; tap < TAPS; tap++) {
      const bill = shown();
      const kind = int(1, 100);
      if (kind <= 8 && bill.items.length) {
        const { id } = pick(bill.items);
        undoable('delete item', withoutItem(id), (before) => restoreItem(before, id));
      } else if (kind <= 18) {
        const { id } = pick(bill.people);
        undoable(
          'take person out',
          (b) => withoutPerson(b, id),
          (before) => restorePerson(before, id),
        );
      } else if (kind <= 24) undoable('split equally', splitEqually, restoreShares);
      else if (kind <= 40 && bill.items.length) {
        const item = pick(bill.items);
        const { items } = latest();
        const brush = pick([ALL, ...bill.people.map((p) => p.id)]);
        const back = hasDish(item, brush, bill.people) || brush !== ALL;
        if (act('tap dish', tapDish(item.id, brush, memory)) && back && chance(60)) {
          if (act('tap dish back', tapDish(item.id, brush, memory)))
            expect(shown().items, log.join(' > ')).toEqual(items);
        }
      } else if (kind <= 50 && pending) {
        act('late undo', pending);
        pending = null;
      } else if (kind <= 55 && !session.unsaved) {
        // Another tab takes somebody out; its message may not have arrived here yet.
        log.push('other tab');
        const { id } = pick(bill.people);
        const theirs = withStatus(withoutPerson(disk(), id));
        mem.setItem(BILLS_KEY, JSON.stringify({ version: 1, bills: [theirs] }));
        if (chance(50))
          window.dispatchEvent(new StorageEvent('storage', { key: BILLS_KEY, newValue: '' }));
      } else if (kind <= 60) {
        full = true;
        act('full device', press(bill)[1]);
        full = false;
      } else if (kind <= 65) {
        log.push('field error');
        session.setFieldError(true);
        if (chance(50)) session.setFieldError(false);
        else {
          expect(disk().status, log.join(' > ')).toBe('draft');
          session.leaveFields();
        }
      } else if (kind <= 68) {
        // Leave and open again.
        log.push('reopen');
        useBillStore.setState({ ready: false });
        useBillStore.getState().init();
        session = billSession(disk(), true);
        memory = new Map();
        pending = null;
      } else act(...press(bill));
    }
  }
  // Every kind of press took part.
  expect(seen.size).toBeGreaterThanOrEqual(30);
}, 120_000);
