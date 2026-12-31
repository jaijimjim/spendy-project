/** Bill screens (OMX-079, 080): pure helpers between a saved bill, what is typed, and the engine. */
import { calculateBill, ME, toBillInput } from '../../domain/bill';
import type {
  BillErrorType,
  BillPerson,
  BillResult,
  DraftItem,
  StoredBill,
} from '../../domain/bill';
import { mulDivHalfUp, shareByWeight } from '../../domain/bill/share';
import { parseMoneyInput, type MoneyInputError } from '../../domain/money';

export type Step = 'items' | 'assign' | 'payer';

export const uid = () =>
  crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const blankItem = (): DraftItem => ({
  id: uid(),
  name: '',
  unitPriceSatang: null,
  qty: 1,
  shares: {},
});

export function blankBill(id: string, date: string, now: string): StoredBill {
  return {
    id,
    groupId: null,
    name: '',
    date,
    status: 'draft',
    people: [{ id: ME, name: '' }],
    paidBy: null,
    items: [blankItem()],
    charges: { vatMode: 'none' },
    settled: {},
    createdAt: now,
    updatedAt: now,
  };
}

/** A row nobody has filled in: it is dropped on the way to the next step. */
export const isBlankItem = (item: DraftItem) =>
  !item.name.trim() && item.unitPriceSatang === null && !item.discountSatang && !item.discountBp;

export const grossOf = (item: DraftItem) => (item.unitPriceSatang ?? 0) * item.qty;

export const discountOf = (item: DraftItem) =>
  item.discountBp === undefined
    ? (item.discountSatang ?? 0)
    : mulDivHalfUp(grossOf(item), item.discountBp, 10_000);

export const netOf = (item: DraftItem) => Math.max(0, grossOf(item) - discountOf(item));

/** What each person carries of one dish, in the order of `people`. */
export const splitItem = (item: DraftItem, people: StoredBill['people']) =>
  shareByWeight(
    netOf(item),
    people.map((p) => BigInt(item.shares[p.id] ?? 0)),
  );

export type ItemsBlock = 'empty' | 'missingPrice' | 'mismatch' | BillErrorType;

export interface Evaluation {
  /** null when the engine refuses the numbers (see `block`). */
  result: BillResult | null;
  /** Why the items step is not finished. */
  block: ItemsBlock | null;
  /** Items without a price, blank rows not counted. */
  missingPrice: number;
  /** Indexes of priced items nobody has taken. */
  open: number[];
  /** Everything is filled in, including the payer. */
  ready: boolean;
}

export function evaluate(bill: StoredBill): Evaluation {
  const filled = bill.items.filter((item) => !isBlankItem(item));
  const missingPrice = filled.filter((item) => item.unitPriceSatang === null).length;
  const out = calculateBill(toBillInput(bill));
  const result = out.ok ? out.result : null;
  const block: ItemsBlock | null = !filled.length
    ? 'empty'
    : missingPrice
      ? 'missingPrice'
      : !out.ok
        ? out.errors[0]!.type
        : out.result.differenceSatang
          ? 'mismatch'
          : null;
  const open = result?.reasons.flatMap((r) => (r.type === 'unassigned' ? r.itemIndexes : [])) ?? [];
  return {
    result,
    block,
    missingPrice,
    open,
    ready: !block && !open.length && bill.paidBy !== null,
  };
}

/**
 * The status after a change (BUG-063). A confirmed bill stays confirmed while it still works out;
 * otherwise it is a draft that remembers, and finishing it confirms it again. While a field shows
 * an error (`fieldError`) the bill is not finished, whatever the saved numbers say (BUG-069).
 */
export function withStatus(bill: StoredBill, fieldError = false): StoredBill {
  const { wasConfirmed, ...rest } = bill;
  if (rest.status === 'draft' && !wasConfirmed) return rest;
  return !fieldError && evaluate(rest).ready
    ? { ...rest, status: 'confirmed' }
    : { ...rest, status: 'draft', wasConfirmed: true };
}

export type NumberKind = 'money' | 'signed' | 'percent' | 'count';
type Parsed =
  | { ok: true; value: number | null }
  | { ok: false; error: MoneyInputError | 'percentMax' | 'countInvalid' };

const digits = (raw: string) =>
  raw.replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0x0e50)).trim();

/**
 * Typed text → satang (`money`, `signed`), basis points (`percent`) or a whole number (`count`).
 * Empty gives null. Unlike the transaction form, 0 is allowed: free items are real.
 */
export function parseNumber(raw: string, kind: NumberKind): Parsed {
  let s = digits(raw);
  if (s === '') return { ok: true, value: null };
  if (kind === 'count')
    return /^\d{1,3}$/.test(s) && Number(s) > 0
      ? { ok: true, value: Number(s) }
      : { ok: false, error: 'countInvalid' };
  let sign = 1;
  if (kind === 'signed' && /^[-−+]/.test(s)) {
    sign = s.startsWith('+') ? 1 : -1;
    s = s.slice(1).trim();
    if (s === '') return { ok: true, value: null }; // only the sign so far
  }
  if (kind === 'percent') s = s.replace(/%$/, '').trim();
  if (/^0+(\.0{0,2})?$|^\.0{1,2}$/.test(s)) return { ok: true, value: 0 };
  const money = parseMoneyInput(s);
  if (!money.ok) return money;
  if (kind === 'percent' && money.satang > 10_000) return { ok: false, error: 'percentMax' };
  return { ok: true, value: sign * money.satang };
}

/** Another tab may have added them already. */
export const withPerson = (bill: StoredBill, person: BillPerson): StoredBill =>
  bill.people.some((p) => p.id === person.id)
    ? bill
    : { ...bill, people: [...bill.people, person] };

/** Remove a person and everything that points at them, so the bill stays valid. */
export function withoutPerson(bill: StoredBill, id: string): StoredBill {
  // The last one stays: the others may have left in another tab since this was asked.
  if (bill.people.every((p) => p.id === id)) return bill;
  const drop = <T>(record: Record<string, T>) =>
    Object.fromEntries(Object.entries(record).filter(([key]) => key !== id));
  return {
    ...bill,
    people: bill.people.filter((p) => p.id !== id),
    paidBy: bill.paidBy === id ? null : bill.paidBy,
    items: bill.items.map((item) => ({ ...item, shares: drop(item.shares) })),
    charges: {
      ...bill.charges,
      ...(bill.charges.personalDiscountsSatang && {
        personalDiscountsSatang: drop(bill.charges.personalDiscountsSatang),
      }),
    },
    settled: drop(bill.settled),
  };
}

/** What `withoutPerson` would erase; null = nothing worth asking about. */
export function lostWith(bill: StoredBill, id: string) {
  const lost = {
    dishes: bill.items.filter((item) => (item.shares[id] ?? 0) > 0).length,
    coupon: bill.charges.personalDiscountsSatang?.[id] ?? 0,
    paid: bill.settled[id]?.satang ?? null,
    payer: bill.paidBy === id,
  };
  return lost.dishes || lost.coupon || lost.paid !== null || lost.payer ? lost : null;
}

/** Undo of `withoutPerson`: puts back what `before` had, on top of any later change. */
export const restorePerson =
  (before: StoredBill, id: string) =>
  (bill: StoredBill): StoredBill => {
    const person = before.people.find((p) => p.id === id);
    if (!person || bill.people.some((p) => p.id === id)) return bill;
    const people = [...bill.people];
    people.splice(before.people.indexOf(person), 0, person);
    const add = <T>(record: Record<string, T>, old: Record<string, T> | undefined) =>
      old && Object.hasOwn(old, id) ? { ...record, [id]: old[id]! } : record;
    const paidBy = bill.paidBy ?? (before.paidBy === id ? id : null);
    const { personalDiscountsSatang: coupons } = bill.charges;
    const oldCoupons = before.charges.personalDiscountsSatang;
    return {
      ...bill,
      people,
      paidBy,
      items: bill.items.map((item) => ({
        ...item,
        shares: add(item.shares, before.items.find((i) => i.id === item.id)?.shares),
      })),
      charges: {
        ...bill.charges,
        ...((coupons ?? oldCoupons) && {
          personalDiscountsSatang: add(coupons ?? {}, oldCoupons),
        }),
      },
      // The mark was a payment to the payer of that time.
      settled: paidBy === before.paidBy ? add(bill.settled, before.settled) : bill.settled,
    };
  };

export const everyone = (people: StoredBill['people']) =>
  Object.fromEntries(people.map((p) => [p.id, 1]));

/** Short text for a person's circle: a short name in full, else its first letter (not a leading vowel). */
export function initials(name: string): string {
  const thai = /[\u0e00-\u0e7f]/.test(name);
  if (name.length <= (thai ? 3 : 2)) return name;
  return (/[^เ-ไ\P{L}]|\p{N}/u.exec(name)?.[0] ?? [...name][0] ?? '').toUpperCase();
}
