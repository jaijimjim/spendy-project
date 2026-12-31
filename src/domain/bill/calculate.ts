/**
 * Bill split (OMX-078). Order: items (less line discounts) → personal coupons → bill discounts
 * → service charge → VAT → shop rounding. See docs/agile/briefs/bill-split-brief.md.
 */
import { MAX_SATANG } from '../money';
import { lcm, mulDivHalfUp, shareByWeight } from './share';
import type {
  BillError,
  BillInput,
  BillItem,
  BillOutcome,
  BillResult,
  BillWarning,
  BlockReason,
  PersonShare,
} from './types';
import { validateBill } from './validate';

const DEFAULT_VAT_BP = 700;
const LARGE_ROUNDING_SATANG = 100;

const sum = (list: readonly number[]) => list.reduce((a, b) => a + b, 0);
const own = (record: Record<string, number>, key: string) =>
  Object.hasOwn(record, key) ? record[key]! : 0;
const gross = (item: BillItem) => item.unitPriceSatang * item.qty;
const lineDiscount = (item: BillItem) =>
  item.discountBp === undefined
    ? (item.discountSatang ?? 0)
    : mulDivHalfUp(gross(item), item.discountBp, 10_000);

const refuse = (...errors: BillError[]): BillOutcome => ({ ok: false, errors });

export function calculateBill(bill: BillInput): BillOutcome {
  const invalid = validateBill(bill);
  if (invalid.length) return { ok: false, errors: invalid };

  const { people, items } = bill;
  // One column per person plus a last one for what nobody has taken yet.
  const open = people.length;
  const dishWeights = items.map((item) => people.map((p) => BigInt(own(item.shares, p))));
  const totalOf = (list: readonly bigint[]) => list.reduce((a, b) => a + b, 0n);
  // Each dish's parts stay exact fractions over `unit`; satang are rounded once, over all dishes.
  const unit = dishWeights.map(totalOf).reduce((u, w) => (w ? lcm(u, w) : u), 1n);
  const exactFood = new Array<bigint>(open + 1).fill(0n);
  const exactNet = new Array<bigint>(open + 1).fill(0n);
  const openItems: number[] = [];
  let grossSum = 0;
  let netSum = 0;

  for (const [index, item] of items.entries()) {
    const full = gross(item);
    const off = lineDiscount(item);
    if (off > full) return refuse({ type: 'discountExceedsAmount', field: `items.${index}` });
    const weights = dishWeights[index]!;
    const whole = totalOf(weights);
    if (!whole && full === 0) continue; // free items need no eater
    grossSum += full;
    netSum += full - off;
    if (!whole) {
      openItems.push(index);
      exactFood[open]! += BigInt(full) * unit;
      exactNet[open]! += BigInt(full - off) * unit;
      continue;
    }
    weights.forEach((w, i) => {
      exactFood[i]! += BigInt(full) * w * (unit / whole);
      exactNet[i]! += BigInt(full - off) * w * (unit / whole);
    });
  }
  const food = shareByWeight(grossSum, exactFood);
  // Capped by the food part, so nobody's line discount goes below zero (BUG-055).
  const net = shareByWeight(netSum, exactNet, food);

  const subtotal = sum(food);
  if (subtotal > MAX_SATANG) return refuse({ type: 'amountTooLarge', field: 'items' });
  const itemDiscount = subtotal - sum(net);
  let left = sum(net);

  const warnings: BillWarning[] = [];
  const coupons = bill.personalDiscountsSatang ?? {};
  const personal = sum(Object.values(coupons));
  if (personal > left)
    return refuse({ type: 'discountExceedsAmount', field: 'personalDiscountsSatang' });
  const used = people.map((person, i) => {
    const asked = own(coupons, person);
    const use = Math.min(asked, net[i]!);
    if (asked > use) warnings.push({ type: 'couponSpread', person, satang: asked - use });
    return use;
  });
  const spill = personal - sum(used);
  left -= personal;

  const discounts: number[] = [];
  for (const [i, d] of (bill.billDiscounts ?? []).entries()) {
    const value = 'percentBp' in d ? mulDivHalfUp(left, d.percentBp, 10_000) : d.satang;
    if (value > left) return refuse({ type: 'discountExceedsAmount', field: `billDiscounts.${i}` });
    discounts.push(value);
    left -= value;
  }

  const before = bill.serviceChargeBase === 'beforeDiscount';
  const sc = mulDivHalfUp(before ? subtotal : left, bill.serviceChargeBp ?? 0, 10_000);
  const vatMode = bill.vatMode ?? 'excluded';
  const vatBp = bill.vatBp ?? DEFAULT_VAT_BP;
  const vat =
    vatMode === 'excluded'
      ? mulDivHalfUp(left + sc, vatBp, 10_000)
      : vatMode === 'included'
        ? mulDivHalfUp(left + sc, vatBp, 10_000 + vatBp)
        : 0;
  const vatAdded = vatMode === 'excluded' ? vat : 0;
  const rounding = bill.roundingSatang ?? 0;
  const total = left + sc + vatAdded + rounding;
  if (total < 0) return refuse({ type: 'negativeTotal', field: 'roundingSatang' });
  if (total > MAX_SATANG) return refuse({ type: 'amountTooLarge', field: 'items' });
  if (Math.abs(rounding) > LARGE_ROUNDING_SATANG)
    warnings.push({ type: 'largeRounding', satang: rounding });

  // Food after line discounts and own coupon drives every bill-level split — as exact fractions,
  // so people who ate the same never end up more than 1 satang apart.
  const weight = people.map((_, i) => {
    const rest = exactNet[i]! - BigInt(used[i]!) * unit;
    return rest > 0n ? rest : 0n;
  });
  weight.push(exactNet[open]!);
  const scBasis = before ? exactFood : weight;
  const weightSum = weight.reduce((a, b) => a + b, 0n);
  const scSum = scBasis.reduce((a, b) => a + b, 0n);
  // left × w/W + sc × s/S, cross-multiplied so it stays an integer.
  let totalWeight = weight.map(
    (w, i) => BigInt(left) * w * (scSum || 1n) + BigInt(sc) * scBasis[i]! * (weightSum || 1n),
  );
  if (totalWeight.every((w) => w === 0n)) totalWeight = exactFood;
  if (total > 0 && totalWeight.every((w) => w === 0n))
    return refuse({ type: 'invalidValue', field: 'roundingSatang' });

  const totals = shareByWeight(total, totalWeight);
  const discountParts = shareByWeight(sum(discounts) + spill, weight);
  const scParts = shareByWeight(sc, scBasis);
  const vatParts = shareByWeight(vatAdded, totalWeight);

  const shares: Record<string, PersonShare> = Object.fromEntries(
    people.map((person, i) => {
      const part = {
        foodGrossSatang: food[i]!,
        itemDiscountSatang: food[i]! - net[i]!,
        personalDiscountSatang: used[i]!,
        billDiscountSatang: discountParts[i]!,
        serviceChargeSatang: scParts[i]!,
        vatSatang: vatParts[i]!,
      };
      const charges =
        totals[i]! -
        (part.foodGrossSatang -
          part.itemDiscountSatang -
          part.personalDiscountSatang -
          part.billDiscountSatang);
      return [
        person,
        {
          ...part,
          roundingSatang: charges - part.serviceChargeSatang - part.vatSatang,
          chargesAndRoundingSatang: charges,
          totalSatang: totals[i]!,
        },
      ];
    }),
  );

  const difference = bill.printedTotalSatang === undefined ? 0 : bill.printedTotalSatang - total;
  const reasons: BlockReason[] = [];
  if (!items.length) reasons.push({ type: 'empty' });
  if (difference) reasons.push({ type: 'totalMismatch', differenceSatang: difference });
  if (openItems.length)
    reasons.push({ type: 'unassigned', satang: food[open]!, itemIndexes: openItems });

  const result: BillResult = {
    subtotalSatang: subtotal,
    itemDiscountSatang: itemDiscount,
    personalDiscountSatang: personal,
    billDiscountsSatang: discounts,
    afterDiscountSatang: left,
    serviceChargeSatang: sc,
    vatSatang: vat,
    vatIncludedInPrices: vatMode === 'included',
    roundingSatang: rounding,
    totalSatang: total,
    canConfirm: reasons.length === 0,
    reason: reasons[0]?.type ?? null,
    reasons,
    differenceSatang: difference,
    unassigned: openItems.map((i) => items[i]!.name),
    assignedSatang: subtotal - food[open]!,
    unassignedSatang: food[open]!,
    unassignedTotalSatang: totals[open]!,
    shares,
    owes: people
      .filter((p) => p !== bill.paidBy && shares[p]!.totalSatang > 0)
      .map((p) => ({ from: p, to: bill.paidBy, satang: shares[p]!.totalSatang })),
    warnings,
  };
  return { ok: true, result };
}

/** What a bill means for one person's own records: expense = own share only. */
export function billMoney(bill: BillInput, result: BillResult, me: string) {
  const mine = Object.hasOwn(result.shares, me) ? result.shares[me]!.totalSatang : 0;
  return {
    myExpenseSatang: mine,
    receivableSatang:
      bill.paidBy === me ? result.totalSatang - result.unassignedTotalSatang - mine : 0,
  };
}
