import data from '../../../docs/agile/briefs/bill-split-cases.json';
import { billMoney, calculateBill } from './calculate';
import { summarizeGroup } from './group';
import type { BillInput, BillResult } from './types';

const ME = 'ฉัน';
type Json = Record<string, unknown>;

function calc(bill: BillInput): BillResult {
  const out = calculateBill(bill);
  if (!out.ok) throw new Error(JSON.stringify(out.errors));
  return out.result;
}

/** The fields named by the case, taken from the engine output. An unknown field fails. */
function actualBill(bill: BillInput, expected: Json): Json {
  const result = calc(bill);
  const all: Json = { ...result, ...billMoney(bill, result, ME) };
  return Object.fromEntries(
    Object.keys(expected).map((key) => {
      if (!(key in all)) throw new Error(`unknown expected field: ${key}`);
      if (key !== 'shares') return [key, all[key]];
      const want = expected.shares as Record<string, Json>;
      const shares = Object.entries(result.shares).map(([person, share]) => {
        const fields = Object.keys(want[person] ?? {});
        return [person, Object.fromEntries(fields.map((f) => [f, (share as unknown as Json)[f]]))];
      });
      return [key, Object.fromEntries(shares)];
    }),
  );
}

describe('bill-split-cases.json', () => {
  it('has every case C01-C10', () => {
    expect(data.cases.map((c) => c.id)).toEqual([
      'C01',
      'C02',
      'C03',
      'C04',
      'C05a',
      'C05b',
      'C06',
      'C07',
      'C08',
      'C09',
      'C10',
    ]);
  });

  it.each(data.cases)('$id $title', (testCase) => {
    const input = testCase.input as unknown as BillInput & { bills?: BillInput[] };
    const expected = testCase.expected as unknown as Json & { bills?: Json[]; group?: Json };
    if (!input.bills) {
      expect(actualBill(input, expected)).toEqual(expected);
      return;
    }
    const bills = input.bills;
    expect(bills.map((b, i) => actualBill(b, expected.bills![i]!))).toEqual(expected.bills);
    const group = summarizeGroup(bills, ME);
    expect(group.ok && group.summary).toEqual(expected.group);
  });
});

const item = (
  unitPriceSatang: number,
  shares: Record<string, number>,
  extra: Partial<BillInput['items'][number]> = {},
) => ({ name: 'x', unitPriceSatang, qty: 1, shares, ...extra });

const bill = (extra: Partial<BillInput> = {}): BillInput => ({
  people: ['a', 'b'],
  paidBy: 'a',
  items: [item(10000, { a: 1 }), item(30000, { b: 1 })],
  vatMode: 'none',
  ...extra,
});

describe('a bill the shop rounded without printing it (made up)', () => {
  const rounded = bill({
    items: [item(60000, { a: 1 }), item(74500, { b: 1 }), item(0, {})],
    vatMode: 'excluded',
    serviceChargeBp: 1000,
    printedTotalSatang: 158300,
  });

  it('reports the unprinted rounding as a mismatch until the user enters it', () => {
    const result = calc(rounded);
    expect(result).toMatchObject({
      subtotalSatang: 134500,
      serviceChargeSatang: 13450,
      vatSatang: 10357,
      totalSatang: 158307,
      canConfirm: false,
      reasons: [{ type: 'totalMismatch', differenceSatang: -7 }],
    });
  });

  it('confirms once the rounding of -0.07 is entered', () => {
    const result = calc({ ...rounded, roundingSatang: -7 });
    expect(result).toMatchObject({ totalSatang: 158300, canConfirm: true, reasons: [] });
    expect(result.shares.a!.totalSatang + result.shares.b!.totalSatang).toBe(158300);
  });
});

describe('confirmation', () => {
  it('lists every blocking reason with its amount', () => {
    const result = calc(
      bill({ items: [item(100, { a: 1 }), item(1500, {})], printedTotalSatang: 1700 }),
    );
    expect(result.reason).toBe('totalMismatch');
    expect(result.reasons).toEqual([
      { type: 'totalMismatch', differenceSatang: 100 },
      { type: 'unassigned', satang: 1500, itemIndexes: [1] },
    ]);
  });

  it('does not require an eater for a zero-price item', () => {
    expect(calc(bill({ items: [item(100, { a: 1 }), item(0, {})] })).canConfirm).toBe(true);
  });

  it('blocks a bill without items', () => {
    expect(calc(bill({ items: [] })).reasons).toEqual([{ type: 'empty' }]);
  });
});

describe('discounts', () => {
  it('spreads a coupon above its owner food over everyone and warns', () => {
    const result = calc(bill({ personalDiscountsSatang: { a: 14000 } }));
    expect(result.totalSatang).toBe(26000);
    expect(result.shares.a).toMatchObject({ personalDiscountSatang: 10000, totalSatang: 0 });
    expect(result.shares.b).toMatchObject({ billDiscountSatang: 4000, totalSatang: 26000 });
    expect(result.warnings).toEqual([{ type: 'couponSpread', person: 'a', satang: 4000 }]);
  });

  it('takes an item discount as a percentage', () => {
    const result = calc(bill({ items: [item(999, { a: 1 }, { discountBp: 5000 })] }));
    expect(result).toMatchObject({ itemDiscountSatang: 500, totalSatang: 499 });
  });

  it('warns when the entered rounding is more than one baht', () => {
    expect(calc(bill({ roundingSatang: -101 })).warnings).toEqual([
      { type: 'largeRounding', satang: -101 },
    ]);
  });
});

describe('invalid input', () => {
  it.each<[string, Partial<BillInput>, string]>([
    ['negative price', { items: [item(-1, { a: 1 })] }, 'negativeValue'],
    ['fraction price', { items: [item(10.5, { a: 1 })] }, 'invalidValue'],
    ['zero qty', { items: [item(100, { a: 1 }, { qty: 0 })] }, 'invalidValue'],
    ['negative weight', { items: [item(100, { a: -1 })] }, 'negativeValue'],
    ['unknown eater', { items: [item(100, { z: 1 })] }, 'unknownPerson'],
    ['unknown payer', { paidBy: 'z' }, 'unknownPerson'],
    ['unknown coupon owner', { personalDiscountsSatang: { z: 1 } }, 'unknownPerson'],
    ['duplicate name', { people: ['a', 'a', 'b'] }, 'duplicatePerson'],
    ['negative service charge', { serviceChargeBp: -1 }, 'negativeValue'],
    ['negative bill discount', { billDiscounts: [{ satang: -1 }] }, 'negativeValue'],
    ['percent above 100', { billDiscounts: [{ percentBp: 10001 }] }, 'invalidValue'],
    [
      'two item discounts',
      { items: [item(100, { a: 1 }, { discountSatang: 1, discountBp: 1 })] },
      'invalidValue',
    ],
    [
      'item discount above the item',
      { items: [item(100, { a: 1 }, { discountSatang: 101 })] },
      'discountExceedsAmount',
    ],
    ['coupons above the bill', { personalDiscountsSatang: { a: 40001 } }, 'discountExceedsAmount'],
    ['discount above the rest', { billDiscounts: [{ satang: 40001 }] }, 'discountExceedsAmount'],
    ['rounding below zero total', { roundingSatang: -40001 }, 'negativeTotal'],
    ['amount with nobody to carry it', { items: [], roundingSatang: 5 }, 'invalidValue'],
    ['too large', { items: [item(9_999_999_999, { a: 1 }, { qty: 2 })] }, 'amountTooLarge'],
  ])('%s', (_label, extra, type) => {
    const out = calculateBill(bill(extra));
    expect(out.ok).toBe(false);
    expect(!out.ok && out.errors.map((e) => e.type)).toContain(type);
    expect(out).not.toHaveProperty('result');
  });

  it('refuses a group that has a bill which cannot be confirmed', () => {
    const out = summarizeGroup([bill(), bill({ items: [item(100, {})] })], 'a');
    expect(out).toEqual({ ok: false, billIndexes: [1] });
  });
});

describe('leftover satang and line discounts', () => {
  const people = ['a', 'b', 'c'];
  const run = (items: BillInput['items'], vatMode: BillInput['vatMode'] = 'excluded') => {
    const out = calculateBill({ people, paidBy: 'a', items, vatMode });
    if (!out.ok) throw new Error(JSON.stringify(out.errors));
    return out.result;
  };
  const even = { a: 1, b: 1, c: 1 };

  it('30 dishes of 100.00 split 3 ways with VAT: nobody differs by more than 1 satang', () => {
    const r = run(
      Array.from({ length: 30 }, (_, i) => ({
        name: `${i}`,
        unitPriceSatang: 10_000,
        qty: 1,
        shares: even,
      })),
    );
    const totals = people.map((p) => r.shares[p]!.totalSatang);
    expect(totals).toEqual([107_000, 107_000, 107_000]);
    expect(people.map((p) => r.shares[p]!.foodGrossSatang)).toEqual([100_000, 100_000, 100_000]);
  });

  it('equal eaters stay within 1 satang when nothing divides evenly', () => {
    const r = run(
      Array.from({ length: 31 }, (_, i) => ({
        name: `${i}`,
        unitPriceSatang: 9_999,
        qty: 1,
        discountSatang: 1,
        shares: even,
      })),
    );
    const totals = people.map((p) => r.shares[p]!.totalSatang);
    expect(Math.max(...totals) - Math.min(...totals)).toBeLessThanOrEqual(1);
    expect(totals.reduce((x, y) => x + y)).toBe(r.totalSatang);
  });

  it('BUG-055: no one gets a negative line discount', () => {
    const r = run(
      [{ name: 'x', unitPriceSatang: 4, qty: 1, discountSatang: 1, shares: { a: 1, b: 3, c: 3 } }],
      'none',
    );
    for (const p of people) expect(r.shares[p]!.itemDiscountSatang).toBeGreaterThanOrEqual(0);
    expect(people.reduce((n, p) => n + r.shares[p]!.itemDiscountSatang, 0)).toBe(1);
    expect(people.reduce((n, p) => n + r.shares[p]!.totalSatang, 0)).toBe(3);
  });
});
