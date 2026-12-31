import { ME, type StoredBill } from '../stored';

/** Synthetic bill for tests. */
export function sampleBill(patch: Partial<StoredBill> = {}): StoredBill {
  return {
    id: 'b1',
    groupId: null,
    name: 'มื้อเย็นสมมติ',
    date: '2026-11-13',
    status: 'confirmed',
    people: [
      { id: ME, name: '' },
      { id: 'p1', name: 'เอ' },
      { id: 'p2', name: 'บี' },
    ],
    paidBy: ME,
    items: [
      { id: 'i1', name: 'ต้มยำ', unitPriceSatang: 22_000, qty: 1, shares: { me: 1, p1: 1, p2: 1 } },
    ],
    charges: { serviceChargeBp: 1000, vatMode: 'excluded', billDiscounts: [{ percentBp: 500 }] },
    settled: { p1: { satang: 7_000, at: '2026-11-13T04:00:00.000Z' } },
    createdAt: '2026-11-13T03:00:00.000Z',
    updatedAt: '2026-11-13T03:00:00.000Z',
    ...patch,
  };
}
