import { calculateBill } from './calculate';
import { summarizeGroup } from './group';
import type { BillInput, BillResult } from './types';

const SEED = 20261231;
const RUNS = 3000;
const NAMES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function generator(seed: number) {
  let s = seed >>> 0;
  const next = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0);
  const int = (a: number, b: number) => a + ((next() >>> 8) % (b - a + 1));
  const chance = (percent: number) => int(1, 100) <= percent;
  const pick = <T>(list: readonly T[]): T => list[int(0, list.length - 1)]!;

  const bill = (): BillInput => {
    const people = NAMES.slice(0, int(1, 8));
    const items = Array.from({ length: int(1, 12) }, (_, i) => {
      const eaters = people.filter(() => chance(50));
      if (!eaters.length) eaters.push(pick(people));
      const even = chance(70);
      const off = int(1, 100);
      const unitPriceSatang = chance(8) ? 0 : int(1, chance(5) ? 9_000_000 : 90_000);
      return {
        name: `i${i}`,
        unitPriceSatang,
        qty: int(1, 4),
        shares: Object.fromEntries(eaters.map((p) => [p, even ? 1 : int(1, 9)])),
        ...(off <= 15
          ? { discountSatang: int(0, unitPriceSatang) }
          : off <= 25
            ? { discountBp: int(1, 10000) }
            : {}),
      };
    });
    return {
      people,
      paidBy: pick(people),
      items,
      personalDiscountsSatang: chance(30) ? { [pick(people)]: int(1, 20000) } : {},
      billDiscounts: Array.from({ length: int(0, 3) }, () =>
        chance(50) ? { percentBp: int(1, 3000) } : { satang: int(1, 8000) },
      ),
      serviceChargeBp: pick([0, 1000, 500, 1250]),
      serviceChargeBase: pick(['afterDiscount', 'beforeDiscount'] as const),
      vatMode: pick(['excluded', 'included', 'none'] as const),
      roundingSatang: chance(50) ? int(-99, 99) : 0,
    };
  };
  return { bill, int };
}

const sum = (list: number[]) => list.reduce((x, y) => x + y, 0);

function checkResult(input: BillInput, result: BillResult) {
  const shares = input.people.map((p) => result.shares[p]!);
  expect(sum(shares.map((s) => s.totalSatang))).toBe(result.totalSatang);
  for (const share of shares) {
    for (const [key, value] of Object.entries(share)) {
      expect(Number.isSafeInteger(value)).toBe(true);
      // Leftover satang of the separate splits land in `rounding`, so these two may be negative.
      if (key !== 'roundingSatang' && key !== 'chargesAndRoundingSatang') {
        expect(value).toBeGreaterThanOrEqual(0);
      }
    }
    expect(
      share.foodGrossSatang -
        share.itemDiscountSatang -
        share.personalDiscountSatang -
        share.billDiscountSatang +
        share.serviceChargeSatang +
        share.vatSatang +
        share.roundingSatang,
    ).toBe(share.totalSatang);
  }
  const column = (key: keyof (typeof shares)[number]) => sum(shares.map((s) => s[key]));
  expect(column('foodGrossSatang')).toBe(result.subtotalSatang);
  expect(column('itemDiscountSatang')).toBe(result.itemDiscountSatang);
  expect(column('personalDiscountSatang') + column('billDiscountSatang')).toBe(
    result.personalDiscountSatang + sum(result.billDiscountsSatang),
  );
  expect(column('serviceChargeSatang')).toBe(result.serviceChargeSatang);
  expect(column('vatSatang')).toBe(result.vatIncludedInPrices ? 0 : result.vatSatang);
  expect(column('roundingSatang')).toBe(result.roundingSatang);
}

describe(`property: ${RUNS} random bills, seed ${SEED}`, () => {
  it('sums exactly, is repeatable, never negative, ignores item order', () => {
    const random = generator(SEED);
    let checked = 0;
    let groups = 0;
    let confirmed: BillInput[] = [];
    while (checked < RUNS) {
      const input = random.bill();
      const raw = JSON.stringify(input);
      const out = calculateBill(input);
      if (!out.ok) {
        // The generator only produces oversized discounts or rounding below zero.
        for (const e of out.errors) {
          expect(['discountExceedsAmount', 'negativeTotal', 'invalidValue']).toContain(e.type);
        }
        continue;
      }
      checkResult(input, out.result);
      expect(calculateBill(input)).toEqual(out);
      expect(JSON.stringify(input)).toBe(raw);

      const items = [...input.items];
      for (let i = items.length - 1; i > 0; i--) {
        const j = random.int(0, i);
        [items[i], items[j]] = [items[j]!, items[i]!];
      }
      const shuffled = calculateBill({ ...input, items });
      expect(shuffled.ok && shuffled.result.totalSatang).toBe(out.result.totalSatang);
      expect(shuffled.ok && shuffled.result.shares).toEqual(out.result.shares);

      checked++;
      if (out.result.canConfirm) confirmed.push(input);
      if (confirmed.length === 4) {
        const group = summarizeGroup(confirmed, 'a');
        expect(group.ok).toBe(true);
        if (group.ok) {
          const net = { ...group.summary.netSatang };
          expect(sum(Object.values(net))).toBe(0);
          for (const t of group.summary.transfers) {
            expect(t.satang).toBeGreaterThan(0);
            net[t.from]! += t.satang;
            net[t.to]! -= t.satang;
          }
          expect(Object.values(net).every((v) => v === 0)).toBe(true);
          groups++;
        }
        confirmed = [];
      }
    }
    expect(groups).toBeGreaterThan(100);
  }, 60_000);
});
