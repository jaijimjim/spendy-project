/**
 * Every change the bill screens make to a bill, as pure functions. An undo takes the bill from
 * `before` the change and works on the bill as it is now, whatever happened in between.
 */
import type { DraftItem, StoredBill } from '../../domain/bill';
import { everyone } from './model';

type Change = (bill: StoredBill) => StoredBill;
type Charges = StoredBill['charges'];
type Shares = DraftItem['shares'];

export const withCharges =
  (patch: Partial<Charges>): Change =>
  (bill) => ({ ...bill, charges: { ...bill.charges, ...patch } });

export const withItem =
  (id: string, patch: Partial<DraftItem>): Change =>
  (bill) => ({ ...bill, items: bill.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) });

export const withoutItem =
  (id: string): Change =>
  (bill) => ({ ...bill, items: bill.items.filter((i) => i.id !== id) });

/** Undo of `withoutItem`. */
export const restoreItem =
  (before: StoredBill, id: string): Change =>
  (bill) => {
    const index = before.items.findIndex((i) => i.id === id);
    if (index < 0 || bill.items.some((i) => i.id === id)) return bill;
    const items = [...bill.items];
    items.splice(index, 0, before.items[index]!);
    return { ...bill, items };
  };

export const withShares =
  (id: string, change: (shares: Shares) => Shares): Change =>
  (bill) => ({
    ...bill,
    items: bill.items.map((i) => (i.id === id ? { ...i, shares: change(i.shares) } : i)),
  });

/** One portion more or less for one person. */
export const stepShare = (id: string, person: string, by: number): Change =>
  withShares(id, (shares) => {
    const { [person]: now = 0, ...rest } = shares;
    const next = Math.min(99, now + by);
    return next > 0 ? { ...shares, [person]: next } : rest;
  });

/** The user chose to give a dish to everybody at once instead of to one person. */
export const ALL = '*';

/** Dish id → portions taken away by a tap, while the bill is open (BUG-070). */
export type TakenAway = Map<string, Shares>;

/** Somebody added to the bill starts afresh, not with what a tap once took away (BUG-073). */
export const forgetPerson = (memory: TakenAway, person: string) =>
  memory.forEach((shares) => delete shares[person]);

export const hasDish = (item: DraftItem, brush: string, people: StoredBill['people']) =>
  brush === ALL ? people.every((p) => (item.shares[p.id] ?? 0) > 0) : (item.shares[brush] ?? 0) > 0;

/**
 * A tap on a dish gives it to `brush`, or takes it away. A tap back gives the same portion again,
 * and nobody else's portion changes. `memory` is updated.
 */
export const tapDish =
  (id: string, brush: string, memory: TakenAway): Change =>
  (bill) => {
    const item = bill.items.find((i) => i.id === id);
    if (!item) return bill;
    const ids = brush === ALL ? bill.people.map((p) => p.id) : [brush];
    const remembered = { ...memory.get(id) };
    const shares = { ...item.shares };
    const take = hasDish(item, brush, bill.people);
    for (const person of ids) {
      if (take) {
        remembered[person] = shares[person]!;
        delete shares[person];
      } else {
        if (!shares[person]) shares[person] = remembered[person] ?? 1;
        delete remembered[person]; // from here on the dish itself knows
      }
    }
    memory.set(id, remembered);
    return withItem(id, { shares })(bill);
  };

export const splitEqually: Change = (bill) => ({
  ...bill,
  items: bill.items.map((i) => ({ ...i, shares: everyone(bill.people) })),
});

/** Undo of `splitEqually`. */
export const restoreShares =
  (before: StoredBill): Change =>
  (bill) => ({
    ...bill,
    items: bill.items.map((i) => ({
      ...i,
      shares: before.items.find((old) => old.id === i.id)?.shares ?? i.shares,
    })),
  });

export type Discount = { percentBp: number } | { satang: number };

export const withBillDiscount =
  (discount: Discount): Change =>
  (bill) =>
    withCharges({ billDiscounts: [...(bill.charges.billDiscounts ?? []), discount] })(bill);

export const withoutBillDiscount =
  (index: number): Change =>
  (bill) =>
    withCharges({ billDiscounts: bill.charges.billDiscounts?.filter((_, i) => i !== index) })(bill);

/** Added to a coupon the person already has. */
export const withCoupon =
  (person: string, satang: number): Change =>
  (bill) => {
    const coupons = bill.charges.personalDiscountsSatang ?? {};
    return withCharges({
      personalDiscountsSatang: { ...coupons, [person]: (coupons[person] ?? 0) + satang },
    })(bill);
  };

export const withoutCoupon =
  (person: string): Change =>
  (bill) =>
    withCharges({
      personalDiscountsSatang: Object.fromEntries(
        Object.entries(bill.charges.personalDiscountsSatang ?? {}).filter(([id]) => id !== person),
      ),
    })(bill);

/** The marks were payments to the previous payer. */
export const withPayer =
  (person: StoredBill['people'][number]): Change =>
  (bill) => ({
    ...bill,
    paidBy: person.id,
    people: bill.people.some((p) => p.id === person.id) ? bill.people : [...bill.people, person],
    settled: {},
  });

/**
 * Drops whatever points at somebody who is not on the bill (BUG-068): they may have left between a
 * change and its undo, or in another tab. Every change goes through this before it is saved.
 */
export function withKnownPeople(bill: StoredBill): StoredBill {
  const ids = new Set(bill.people.map((p) => p.id));
  const known = <T>(record: Record<string, T>) =>
    Object.fromEntries(Object.entries(record).filter(([id]) => ids.has(id)));
  const coupons = bill.charges.personalDiscountsSatang;
  return {
    ...bill,
    paidBy: bill.paidBy !== null && ids.has(bill.paidBy) ? bill.paidBy : null,
    items: bill.items.map((i) => ({ ...i, shares: known(i.shares) })),
    charges: coupons ? { ...bill.charges, personalDiscountsSatang: known(coupons) } : bill.charges,
    settled: known(bill.settled),
  };
}
