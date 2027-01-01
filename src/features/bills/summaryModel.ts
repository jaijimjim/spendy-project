/** Bill summary (OMX-082): pure helpers between a saved bill and what the summary shows. */
import { calculateBill, ME, toBillInput } from '../../domain/bill';
import type { BillResult, DraftItem, StoredBill } from '../../domain/bill';
import { lcm, shareByWeight } from '../../domain/bill/share';

/** Why a bill cannot be summarised, and the step that fixes it. */
export type Block =
  'empty' | 'missingPrice' | 'invalid' | 'mismatch' | 'unassigned' | 'noPayer' | 'notConfirmed';

const FIX_STEP: Record<Block, 'items' | 'assign' | 'payer'> = {
  empty: 'items',
  missingPrice: 'items',
  invalid: 'items',
  mismatch: 'items',
  unassigned: 'assign',
  noPayer: 'payer',
  notConfirmed: 'payer',
};

/** A bill left with a field in error adds up, so the place to look is the items (BUG-069). */
export const fixStep = (bill: StoredBill, block: Block) =>
  block === 'notConfirmed' && bill.wasConfirmed ? 'items' : FIX_STEP[block];

export type Check = { block: Block } | { block: null; result: BillResult };

const isBlank = (i: DraftItem) =>
  !i.name.trim() && i.unitPriceSatang === null && !i.discountSatang && !i.discountBp;

export function check(bill: StoredBill): Check {
  const filled = bill.items.filter((i) => !isBlank(i));
  if (!filled.length) return { block: 'empty' };
  if (filled.some((i) => i.unitPriceSatang === null)) return { block: 'missingPrice' };
  const out = calculateBill(toBillInput(bill));
  if (!out.ok) return { block: 'invalid' };
  const types = out.result.reasons.map((r) => r.type);
  if (types.includes('empty')) return { block: 'empty' };
  if (types.includes('totalMismatch')) return { block: 'mismatch' };
  if (types.includes('unassigned')) return { block: 'unassigned' };
  if (bill.paidBy === null) return { block: 'noPayer' };
  if (bill.status !== 'confirmed') return { block: 'notConfirmed' };
  return { block: null, result: out.result };
}

export interface Payment {
  id: string;
  /** What the person owes the payer for this bill now. */
  owed: number;
  /** What was marked as paid; null = not marked. */
  paid: number | null;
  /** Still to pay. */
  due: number;
  /** Paid more than the bill now asks: the payer returns this. */
  refund: number;
}

/** Everyone but the payer who owes something or has a payment marked. */
export function payments(bill: StoredBill, result: BillResult): Payment[] {
  return bill.people.flatMap(({ id }) => {
    const owed = result.shares[id]?.totalSatang ?? 0;
    const paid = bill.settled[id]?.satang ?? null;
    if (id === bill.paidBy || (!owed && !paid)) return [];
    const diff = owed - (paid ?? 0);
    return [{ id, owed, paid, due: Math.max(0, diff), refund: Math.max(0, -diff) }];
  });
}

/** The user's side of the bill: own share, and what is still open in each direction. */
export function myMoney(bill: StoredBill, result: BillResult) {
  const list = payments(bill, result);
  const mine = list.filter((p) => bill.paidBy === ME || p.id === ME);
  const due = mine.reduce((n, p) => n + p.due, 0);
  const refund = mine.reduce((n, p) => n + p.refund, 0);
  const iPaid = bill.paidBy === ME;
  return {
    share: result.shares[ME]?.totalSatang ?? 0,
    toGet: iPaid ? due : refund,
    toPay: iPaid ? refund : due,
    /** Who the open amounts come from and go to. */
    from: mine.filter((p) => (iPaid ? p.due : p.refund)).map((p) => (iPaid ? p.id : bill.paidBy!)),
    to: mine.filter((p) => (iPaid ? p.refund : p.due)).map((p) => (iPaid ? p.id : bill.paidBy!)),
  };
}

/** One person's part of each dish; the lines add up to their food total to the satang. */
export function dishLines(bill: StoredBill, person: string, foodSatang: number) {
  const dishes = bill.items.flatMap((item) => {
    const weights = bill.people.map((p) => item.shares[p.id] ?? 0);
    const whole = weights.reduce((a, b) => a + b, 0);
    const own = item.shares[person] ?? 0;
    const gross = (item.unitPriceSatang ?? 0) * item.qty;
    return own && gross ? [{ item, own, whole, gross }] : [];
  });
  const unit = dishes.reduce((u, d) => lcm(u, BigInt(d.whole)), 1n);
  const amounts = shareByWeight(
    foodSatang,
    dishes.map((d) => BigInt(d.gross) * BigInt(d.own) * (unit / BigInt(d.whole))),
  );
  return dishes.map((d, i) => ({
    id: d.item.id,
    name: d.item.name,
    part: d.own < d.whole ? `${d.own}/${d.whole}` : null,
    satang: amounts[i]!,
  }));
}

/** A name on one line, so it cannot break the shape of the shared message. */
export const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();
