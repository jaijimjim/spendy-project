/**
 * QA (OMX-078): results from a second calculator written from the brief (Python Fraction), not from
 * this code. Synthetic bills only. People totals follow the "round once over all dishes" rule of the
 * brief (31 Dec 2026).
 */
import oracle from './__fixtures__/qaOracle.json';
import { calculateBill } from './calculate';
import type { BillInput } from './types';

describe('QA oracle — same answer as an independent calculator', () => {
  it.each(oracle.map((c, i) => [`${i} ${c.tag}`, c] as const))('%s', (_name, c) => {
    const input = c.input as unknown as BillInput;
    const out = calculateBill(input);
    const { expected } = c;
    if ('error' in expected) {
      expect(out.ok ? null : out.errors[0]!.type).toBe(expected.error);
      return;
    }
    if (!out.ok) throw new Error(JSON.stringify(out.errors));
    const r = out.result;
    expect({
      totalSatang: r.totalSatang,
      billDiscountsSatang: r.billDiscountsSatang,
      serviceChargeSatang: r.serviceChargeSatang,
      vatSatang: r.vatSatang,
      people: input.people.map((p) => r.shares[p]!.totalSatang),
    }).toEqual(expected);
  });
});
