import { ME, type StoredBill } from '../../domain/bill';
import {
  blankBill,
  blankItem,
  evaluate,
  initials,
  lostWith,
  parseNumber,
  restorePerson,
  splitItem,
  withoutPerson,
  withStatus,
} from './model';

const NOW = '2026-12-31T03:00:00.000Z';
const people = [ME, 'a', 'b'].map((id) => ({ id, name: id === ME ? '' : id }));
const item = (price: number | null, shares: Record<string, number> = {}, qty = 1) => ({
  ...blankItem(),
  name: 'x',
  unitPriceSatang: price,
  qty,
  shares,
});
const bill = (patch: Partial<StoredBill> = {}): StoredBill => ({
  ...blankBill('b1', '2026-12-31', NOW),
  people,
  ...patch,
});
const all = { [ME]: 1, a: 1, b: 1 };

describe('parseNumber', () => {
  it.each([
    ['', 'money', null],
    ['0', 'money', 0],
    ['0.', 'money', 0],
    ['.5', 'money', 50],
    ['12.', 'money', 1200],
    ['1,234.5', 'money', 123450],
    ['๒๒๐', 'money', 22000],
    ['−', 'signed', null],
    ['-0.45', 'signed', -45],
    ['−0.45', 'signed', -45],
    ['+0.5', 'signed', 50],
    ['10', 'percent', 1000],
    ['7.25%', 'percent', 725],
    ['100', 'percent', 10000],
    ['3', 'count', 3],
  ] as const)('%s as %s', (raw, kind, value) => {
    expect(parseNumber(raw, kind)).toEqual({ ok: true, value });
  });
  it.each([
    ['abc', 'money'],
    ['-5', 'money'],
    ['1.234', 'money'],
    ['100.01', 'percent'],
    ['0', 'count'],
    ['1.5', 'count'],
    ['1000', 'count'],
  ] as const)('refuses %s as %s', (raw, kind) => {
    expect(parseNumber(raw, kind).ok).toBe(false);
  });
});

describe('evaluate', () => {
  it('OMX-079 AC2: 835.67', () => {
    const e = evaluate(
      bill({
        items: [item(8000, all), item(22000, all), item(35000, all), item(2000, all, 3)],
        charges: { serviceChargeBp: 1000, vatMode: 'excluded' },
      }),
    );
    expect(e.result?.totalSatang).toBe(83567);
    expect(e).toMatchObject({ block: null, open: [], ready: false }); // no payer yet
  });
  it('OMX-079 AC3: 588.50 against 589.00 is closed until 0.50 is entered as rounding', () => {
    const base = bill({ paidBy: ME, items: [item(55000, all)] });
    const charges = { vatMode: 'excluded', printedTotalSatang: 58900 } as const;
    const off = evaluate({ ...base, charges });
    expect(off).toMatchObject({ block: 'mismatch', ready: false });
    expect(off.result?.differenceSatang).toBe(50);
    expect(evaluate({ ...base, charges: { ...charges, roundingSatang: 50 } }).ready).toBe(true);
  });
  it('needs an item and a price; a blank row counts for nothing', () => {
    expect(evaluate(bill()).block).toBe('empty');
    expect(evaluate(bill({ items: [item(null), blankItem()] }))).toMatchObject({
      block: 'missingPrice',
      missingPrice: 1,
    });
    expect(evaluate(bill({ items: [item(100, all), blankItem()] })).block).toBeNull();
  });
  it('OMX-080 AC4: points at the priced item without a person, not at the free one', () => {
    const e = evaluate(bill({ paidBy: ME, items: [item(100, all), item(0), item(1500)] }));
    expect(e).toMatchObject({ open: [2], ready: false });
  });
  it('gives the reason when a discount is larger than the food', () => {
    const e = evaluate(
      bill({ items: [item(100, all)], charges: { billDiscounts: [{ satang: 200 }] } }),
    );
    expect(e).toMatchObject({ result: null, block: 'discountExceedsAmount' });
  });
});

describe('BUG-063: status after a change', () => {
  const confirmed = bill({ status: 'confirmed', paidBy: ME, items: [item(30000, all)] });
  it('a confirmed bill that still adds up stays confirmed, whatever the new amount', () => {
    expect(withStatus({ ...confirmed, items: [item(33000, all)] }).status).toBe('confirmed');
  });
  it.each<[string, Partial<StoredBill>]>([
    ['no price', { items: [item(null, all)] }],
    ['a dish nobody took', { items: [item(30000, all), item(100)] }],
    ['another total on the receipt', { charges: { vatMode: 'none', printedTotalSatang: 1 } }],
    ['no payer', { paidBy: null }],
  ])('%s makes it a draft that remembers; finishing it confirms it again', (_, patch) => {
    const open = withStatus({ ...confirmed, ...patch });
    expect(open).toMatchObject({ status: 'draft', wasConfirmed: true });
    const { items, charges, paidBy } = confirmed;
    const done = withStatus({ ...open, items, charges, paidBy });
    expect(done.status).toBe('confirmed');
    expect(done).not.toHaveProperty('wasConfirmed');
  });
  it('a bill that was never confirmed stays a plain draft', () => {
    const draft = withStatus({ ...confirmed, status: 'draft' });
    expect(draft.status).toBe('draft');
    expect(draft).not.toHaveProperty('wasConfirmed');
  });
});

it('OMX-080 AC2: 599.00 as 2:1:1', () => {
  expect(splitItem(item(59900, { [ME]: 2, a: 1, b: 1 }), people)).toEqual([29950, 14975, 14975]);
});

it('removes a person from everything that names them', () => {
  const b = withoutPerson(
    bill({
      paidBy: 'a',
      items: [item(100, all)],
      charges: { personalDiscountsSatang: { a: 10, b: 5 } },
      settled: { a: { satang: 1, at: NOW } },
    }),
    'a',
  );
  expect(b.people.map((p) => p.id)).toEqual([ME, 'b']);
  expect(b.paidBy).toBeNull();
  expect(b.items[0]!.shares).toEqual({ [ME]: 1, b: 1 });
  expect(b.charges.personalDiscountsSatang).toEqual({ b: 5 });
  expect(b.settled).toEqual({});
});

describe('BUG-064: taking a person out', () => {
  const full = bill({
    status: 'confirmed',
    paidBy: ME,
    items: [item(30000, { [ME]: 1, a: 2, b: 1 }), item(100, { b: 1 })],
    charges: { vatMode: 'none', personalDiscountsSatang: { a: 1000, b: 5 } },
    settled: { a: { satang: 7000, at: NOW } },
  });
  it('says what goes with them, or nothing', () => {
    expect(lostWith(full, 'a')).toEqual({ dishes: 1, coupon: 1000, paid: 7000, payer: false });
    expect(lostWith(full, ME)).toEqual({ dishes: 1, coupon: 0, paid: null, payer: true });
    expect(lostWith(bill(), 'a')).toBeNull();
  });
  it.each(['a', ME])('undo puts %s back exactly', (id) => {
    expect(restorePerson(full, id)(withoutPerson(full, id))).toEqual(full);
  });
  it('undo keeps what was changed in between', () => {
    const out = withoutPerson(full, 'a');
    const changed = { ...out, name: 'ใหม่', items: out.items.slice(0, 1), paidBy: 'b' };
    const back = restorePerson(full, 'a')(changed);
    expect(back).toMatchObject({ name: 'ใหม่', paidBy: 'b', settled: {} }); // paid to the old payer
    expect(back.items).toHaveLength(1);
    expect(restorePerson(full, 'a')(full)).toBe(full); // already back
  });
});

it.each([
  ['ฉัน', 'ฉัน'],
  ['Bo', 'Bo'],
  ['Cat', 'C'],
  ['เจนนี่', 'จ'],
  ['😀abc', 'A'],
])('initials of %s', (name, short) => expect(initials(name)).toBe(short));
