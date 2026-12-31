/** Bill split types (OMX-078). Money is integer satang, rates are basis points (1000 = 10%). */

export type BillDiscount = { satang: number } | { percentBp: number };

export interface BillItem {
  name: string;
  unitPriceSatang: number;
  qty: number;
  /** Person → integer weight. Equal weights split evenly; empty = nobody yet. */
  shares: Record<string, number>;
  /** Discount on this line only: give one of the two. */
  discountSatang?: number;
  discountBp?: number;
}

export interface BillInput {
  /** The order is the tie-break order for leftover satang. */
  people: string[];
  paidBy: string;
  items: BillItem[];
  personalDiscountsSatang?: Record<string, number>;
  /** Applied in this order; a percentage works on what is left. */
  billDiscounts?: BillDiscount[];
  serviceChargeBp?: number;
  serviceChargeBase?: 'afterDiscount' | 'beforeDiscount';
  vatMode?: 'excluded' | 'included' | 'none';
  vatBp?: number;
  /** The shop's rounding; may be negative. */
  roundingSatang?: number;
  /** Total printed on the receipt, when known. */
  printedTotalSatang?: number;
}

export interface PersonShare {
  foodGrossSatang: number;
  itemDiscountSatang: number;
  personalDiscountSatang: number;
  billDiscountSatang: number;
  serviceChargeSatang: number;
  /** VAT added on top; 0 when prices already include it. */
  vatSatang: number;
  /** Shop rounding plus the leftover satang of the separate splits (may be negative). */
  roundingSatang: number;
  /** serviceCharge + vat + rounding. */
  chargesAndRoundingSatang: number;
  totalSatang: number;
}

export type BlockReason =
  | { type: 'empty' }
  /** differenceSatang = printed − computed. */
  | { type: 'totalMismatch'; differenceSatang: number }
  | { type: 'unassigned'; satang: number; itemIndexes: number[] };

export type BillWarning =
  | { type: 'couponSpread'; person: string; satang: number }
  | { type: 'largeRounding'; satang: number };

export type BillErrorType =
  | 'negativeValue'
  | 'invalidValue'
  | 'unknownPerson'
  | 'duplicatePerson'
  | 'discountExceedsAmount'
  | 'negativeTotal'
  | 'amountTooLarge';

export interface BillError {
  type: BillErrorType;
  /** Path into the input, e.g. "items.0.qty". */
  field: string;
}

export interface Transfer {
  from: string;
  to: string;
  satang: number;
}

export interface BillResult {
  subtotalSatang: number;
  itemDiscountSatang: number;
  personalDiscountSatang: number;
  billDiscountsSatang: number[];
  afterDiscountSatang: number;
  serviceChargeSatang: number;
  vatSatang: number;
  vatIncludedInPrices: boolean;
  roundingSatang: number;
  totalSatang: number;
  canConfirm: boolean;
  /** First of `reasons`. */
  reason: BlockReason['type'] | null;
  reasons: BlockReason[];
  differenceSatang: number;
  /** Names of priced items nobody has taken. */
  unassigned: string[];
  assignedSatang: number;
  unassignedSatang: number;
  /** Part of totalSatang (with charges) that no person carries yet. */
  unassignedTotalSatang: number;
  shares: Record<string, PersonShare>;
  owes: Transfer[];
  warnings: BillWarning[];
}

export type BillOutcome = { ok: true; result: BillResult } | { ok: false; errors: BillError[] };
