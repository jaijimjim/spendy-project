/**
 * Saved bills (OMX-079, 080, 082, 086): the shape shared by the bill screens and the bill store.
 * A saved bill may be half filled in; `toBillInput` turns it into input for `calculateBill`.
 */
import type { BillInput, BillItem } from './types';

/** The user. Other people get a generated id, so two friends may share a name. */
export const ME = 'me';

export interface BillPerson {
  /** `ME` for the user; shown with the translated word, `name` is then empty. */
  id: string;
  name: string;
}

export interface DraftItem extends Omit<BillItem, 'unitPriceSatang'> {
  id: string;
  /** null = not filled in yet. */
  unitPriceSatang: number | null;
}

/** The amount a person had paid back when it was ticked; compared with what they owe now. */
export interface Settlement {
  satang: number;
  /** ISO time. */
  at: string;
}

export interface StoredBill {
  id: string;
  /** Groups arrive with OMX-085; always null until then. */
  groupId: string | null;
  name: string;
  /** YYYY-MM-DD */
  date: string;
  status: 'draft' | 'confirmed';
  /** A draft that used to be confirmed: an edit left it unfinished (BUG-063). */
  wasConfirmed?: true;
  people: BillPerson[];
  /** Person id; null = not chosen yet. */
  paidBy: string | null;
  items: DraftItem[];
  /** Everything else `calculateBill` takes. */
  charges: Omit<BillInput, 'people' | 'paidBy' | 'items'>;
  /** Person id → paid back. */
  settled: Record<string, Settlement>;
  createdAt: string;
  updatedAt: string;
}

/** Input for `calculateBill`. Without a payer the first person stands in: check `paidBy` first. */
export function toBillInput(bill: StoredBill): BillInput {
  return {
    ...bill.charges,
    people: bill.people.map((p) => p.id),
    paidBy: bill.paidBy ?? bill.people[0]?.id ?? ME,
    items: bill.items.map((item) => ({
      name: item.name,
      unitPriceSatang: item.unitPriceSatang ?? 0,
      qty: item.qty,
      shares: item.shares,
      ...(item.discountSatang !== undefined && { discountSatang: item.discountSatang }),
      ...(item.discountBp !== undefined && { discountBp: item.discountBp }),
    })),
  };
}
