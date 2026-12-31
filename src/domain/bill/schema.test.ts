import { describe, expect, it } from 'vitest';
import { parseStoredBill } from './schema';
import { sampleBill } from './__fixtures__/storedBill';

const bad = (patch: Record<string, unknown>) =>
  expect(parseStoredBill({ ...sampleBill(), ...patch })).toBeNull();
const item = (patch: Record<string, unknown>) => [{ ...sampleBill().items[0]!, ...patch }];

describe('storedBillSchema', () => {
  it('accepts a full bill and a half filled draft', () => {
    expect(parseStoredBill(sampleBill())).toEqual(sampleBill());
    const draft = sampleBill({
      name: '',
      status: 'draft',
      paidBy: null,
      items: [{ id: 'i1', name: '', unitPriceSatang: null, qty: 1, shares: {} }],
      charges: {},
      settled: {},
    });
    expect(parseStoredBill(draft)).toEqual(draft);
  });

  it('rejects money that is not whole satang in range', () => {
    for (const unitPriceSatang of [1.5, -1, 10_000_000_000, '100', Number.NaN])
      bad({ items: item({ unitPriceSatang }) });
    bad({ items: item({ qty: 0 }) });
    bad({ items: item({ qty: 10_001 }) });
    bad({ items: item({ discountBp: 10_001 }) });
    bad({ items: item({ shares: { me: 0.5 } }) });
    bad({ charges: { serviceChargeBp: 10_001 } });
    bad({ charges: { roundingSatang: 0.1 } });
    bad({ charges: { billDiscounts: [{ satang: -1 }] } });
    bad({ settled: { p1: { satang: -1, at: '2026-11-13T00:00:00Z' } } });
    bad({ date: '2026-02-30' });
    bad({ updatedAt: 'yesterday' });
  });

  it('rejects person ids that are not in people', () => {
    bad({ paidBy: 'ghost' });
    bad({ items: item({ shares: { ghost: 1 } }) });
    bad({ items: item({ shares: { toString: 1 } }) });
    bad({ settled: { ghost: { satang: 1, at: '2026-11-13T00:00:00Z' } } });
    bad({ charges: { personalDiscountsSatang: { ghost: 1 } } });
    bad({ people: [...sampleBill().people, { id: 'p1', name: 'ซ้ำ' }] });
  });

  it('rejects __proto__ and other reserved ids instead of dropping them', () => {
    const json = JSON.stringify(sampleBill()).replace('"shares":{', '"shares":{"__proto__":1,');
    expect(parseStoredBill(JSON.parse(json))).toBeNull();
    bad({ people: [...sampleBill().people, { id: '__proto__', name: 'x' }] });
    bad({ people: [...sampleBill().people, { id: 'constructor', name: 'x' }] });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
});

it('keeps the mark of a confirmed bill with an unfinished edit (BUG-063)', () => {
  const bill = sampleBill({ status: 'draft', wasConfirmed: true });
  expect(parseStoredBill(JSON.parse(JSON.stringify(bill)))).toEqual(bill);
});
