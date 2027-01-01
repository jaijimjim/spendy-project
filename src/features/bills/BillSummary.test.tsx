import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ME, type StoredBill } from '../../domain/bill';
import { initI18n } from '../../i18n';
import { useBillStore } from '../../store/billStore';
import { useUiStore } from '../../store/uiStore';
import deckText from '../../../design/copy-deck.json?raw';
import { BillSummary, type BillSummaryProps } from './BillSummary';

// Read from disk: the build may serve the deck without `bills`, which then loads with the pages.
const deck = JSON.parse(deckText);
for (const lang of ['th', 'en'])
  initI18n('th').addResourceBundle(lang, 'translation', { bills: deck[lang].bills }, true, true);

const NOW = '2026-12-31T12:00:00.000Z';
const item = (id: string, name: string, price: number, qty: number, who: string[]) => ({
  id,
  name,
  unitPriceSatang: price,
  qty,
  shares: Object.fromEntries(who.map((p) => [p, 1])),
});
const all = [ME, 'a', 'b'];

/** Case C02 of the brief: me 204.02, A 521.80, B 109.85. */
const bill = (patch: Partial<StoredBill> = {}): StoredBill => ({
  id: 'x',
  groupId: null,
  name: 'ข้าวเย็น',
  date: '2026-12-30',
  status: 'confirmed',
  people: [
    { id: ME, name: '' },
    { id: 'a', name: 'เอ' },
    { id: 'b', name: 'บี' },
  ],
  paidBy: ME,
  items: [
    item('1', 'ข้าวผัด', 8000, 1, [ME]),
    item('2', 'ต้มยำ', 22000, 1, all),
    item('3', 'สเต๊ก', 35000, 1, ['a']),
    item('4', 'น้ำเปล่า', 2000, 3, all),
  ],
  charges: { serviceChargeBp: 1000 },
  settled: {},
  createdAt: NOW,
  updatedAt: NOW,
  ...patch,
});

function show(saved: StoredBill | null = bill(), props: Partial<BillSummaryProps> = {}) {
  if (saved) expect(useBillStore.getState().save(saved)).toBe(true);
  return render(
    <MemoryRouter>
      <BillSummary billId="x" {...props} />
    </MemoryRouter>,
  );
}
const stored = () => useBillStore.getState().bills[0]!;
const row = (i: number) => within(screen.getAllByTestId('summary-person')[i]!);
const setNavigator = (key: 'share' | 'clipboard', value: unknown) =>
  Object.defineProperty(navigator, key, { configurable: true, value });

let user: ReturnType<typeof userEvent.setup>;
let writeText: ReturnType<typeof vi.fn>;

beforeEach(() => {
  initI18n('th');
  useBillStore.getState().deleteAll();
  useUiStore.setState({ toast: null, announcement: { id: 0, text: '' } });
  user = userEvent.setup();
  writeText = vi.fn(() => Promise.resolve());
  setNavigator('clipboard', { writeText });
  setNavigator('share', undefined);
});

const C02_TEXT = [
  'ข้าวเย็น',
  'ยอดบิล 835.67 บาท ฉันจ่ายไปแล้ว',
  '',
  'ฉัน 204.02',
  'เอ 521.80',
  'บี 109.85',
  '',
  'โอนคืน',
  'เอ → ฉัน 521.80 บาท',
  'บี → ฉัน 109.85 บาท',
].join('\n');

it('AC1: who pays me how much, my share and what I get back', () => {
  show();
  expect(row(1).getByText('จ่ายให้ฉัน')).toBeInTheDocument();
  expect(row(1).getByText('521.80')).toBeInTheDocument();
  expect(row(2).getByText('109.85')).toBeInTheDocument();
  expect(screen.getByTestId('to-get')).toHaveTextContent('631.65');
  expect(screen.getByText('ส่วนของฉัน').nextSibling).toHaveTextContent('204.02');
  expect(screen.getByText('รวมทุกคน 835.67 เท่ากับบิล')).toBeInTheDocument();
  expect(screen.getByText(/ยังไม่บันทึกบิลนี้เข้ารายจ่าย/)).toBeInTheDocument();
});

it('AC1: the breakdown of a person adds up to their total', async () => {
  show();
  await user.click(row(1).getByRole('button', { expanded: false }));
  const why = screen.getAllByTestId('summary-person')[1]!.querySelector('dl')!;
  const value = (label: string) =>
    Number(within(why).getByText(label).nextSibling!.textContent!.replace('−', '-'));
  expect(value('ค่าอาหาร')).toBeCloseTo(
    value('ต้มยำ (1/3)') + value('สเต๊ก') + value('น้ำเปล่า (1/3)'),
    2,
  );
  expect(value('รวม')).toBeCloseTo(
    value('ค่าอาหาร') +
      value('ค่าบริการ 10%') +
      value('VAT 7%') +
      (within(why).queryByText('เศษปัดและเศษหารไม่ลงตัว') ? value('เศษปัดและเศษหารไม่ลงตัว') : 0),
    2,
  );
  expect(value('รวม')).toBe(521.8);
});

it('AC1: shows discounts and rounding in the breakdown', async () => {
  show(
    bill({
      charges: {
        billDiscounts: [{ satang: 1000 }],
        personalDiscountsSatang: { a: 500 },
        vatMode: 'included',
        roundingSatang: 3,
      },
    }),
  );
  await user.click(row(1).getByRole('button', { expanded: false }));
  expect(screen.getByText('คูปองส่วนตัว').nextSibling).toHaveTextContent('−5.00');
  expect(screen.getByText('ส่วนลดทั้งบิล').nextSibling!.textContent).toMatch(/^−/);
  expect(screen.getByText('ราคารวม VAT แล้ว')).toBeInTheDocument();
});

it('AC3: marking as paid stays after a reload, lowers what is owed and can be undone', async () => {
  const first = show();
  await user.click(screen.getByRole('button', { name: 'ได้รับเงินแล้ว (เอ)' }));
  expect(screen.getByTestId('to-get')).toHaveTextContent('109.85');
  expect(useUiStore.getState().announcement.text).toBe('เอจ่ายแล้ว 521.80');
  expect(screen.getByRole('button', { name: 'ยกเลิก (เอ)' })).toHaveFocus();

  first.unmount();
  useBillStore.setState({ ready: false, bills: [] });
  show(null);
  expect(screen.getByTestId('to-get')).toHaveTextContent('109.85');
  expect(row(1).getByText('จ่ายแล้ว 521.80')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'ยกเลิก (เอ)' }));
  expect(screen.getByTestId('to-get')).toHaveTextContent('631.65');
  expect(stored().settled).toEqual({});
});

it('AC4: an edit that raises the amount warns and shows the difference', async () => {
  show(bill({ settled: { a: { satang: 50000, at: NOW } } }));
  expect(screen.getByRole('status')).toHaveTextContent('เอต้องจ่ายฉันเพิ่ม 21.80');
  expect(screen.getByTestId('to-get')).toHaveTextContent('131.65');
  await user.click(screen.getByRole('button', { name: 'จ่ายส่วนต่างแล้ว (เอ)' }));
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(stored().settled.a!.satang).toBe(52180);
  expect(screen.getByRole('button', { name: 'ยกเลิก (เอ)' })).toHaveFocus();
});

it('AC4: an edit that lowers the amount says what to return', async () => {
  show(bill({ settled: { a: { satang: 60000, at: NOW } } }));
  expect(screen.getByRole('status')).toHaveTextContent('ฉันต้องคืนเอ 78.20');
  expect(screen.getByText('ต้องคืนเพื่อน').nextSibling).toHaveTextContent('78.20');
  await user.click(screen.getByRole('button', { name: 'คัดลอกข้อความ' }));
  expect(writeText.mock.calls[0]![0]).toContain('ฉัน → เอ 78.20 บาท');
  await user.click(screen.getByRole('button', { name: 'คืนส่วนต่างแล้ว (เอ)' }));
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it('AC4: a mark left by someone who is now the payer can be removed', async () => {
  show(bill({ paidBy: 'a', settled: { a: { satang: 100, at: NOW } } }));
  expect(screen.getByRole('status')).toHaveTextContent('เอเคยจ่ายคืน 1.00');
  await user.click(screen.getByRole('button', { name: 'ลบเครื่องหมายจ่ายนี้' }));
  expect(stored().settled).toEqual({});
});

it('a friend paid: shows what I owe, and I can mark it paid', async () => {
  show(bill({ paidBy: 'a' }));
  expect(screen.getByTestId('to-pay')).toHaveTextContent('204.02');
  expect(screen.queryByTestId('to-get')).not.toBeInTheDocument();
  expect(row(2).getByRole('button', { name: /ทำเครื่องหมายว่าจ่ายแล้ว/ })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'ฉันจ่ายแล้ว (ฉัน)' }));
  expect(screen.getByTestId('to-pay')).toHaveTextContent('0.00');
});

it('AC2: without a share menu both buttons copy names, amounts and the bill name only', async () => {
  show();
  await user.click(screen.getByRole('button', { name: 'แชร์' }));
  expect(writeText).toHaveBeenLastCalledWith(C02_TEXT);
  expect(useUiStore.getState().toast?.message).toBe('คัดลอกแล้ว');
  await user.click(screen.getByRole('button', { name: 'คัดลอกข้อความ' }));
  expect(writeText).toHaveBeenCalledTimes(2);
});

it('AC2: shares the text; closing the share menu is not an error and copies nothing', async () => {
  const share = vi.fn(() => Promise.reject(new DOMException('closed', 'AbortError')));
  setNavigator('share', share);
  show();
  await user.click(screen.getByRole('button', { name: 'แชร์' }));
  expect(share).toHaveBeenCalledWith({ text: C02_TEXT });
  expect(writeText).not.toHaveBeenCalled();
  expect(useUiStore.getState().toast).toBeNull();
});

it('AC2: a share that fails falls back to copying', async () => {
  setNavigator('share', () => Promise.reject(new DOMException('no', 'NotAllowedError')));
  show();
  await user.click(screen.getByRole('button', { name: 'แชร์' }));
  expect(writeText).toHaveBeenCalledWith(C02_TEXT);
});

it('AC2: when nothing can copy, the text is shown to select by hand', async () => {
  setNavigator('clipboard', undefined);
  document.execCommand = vi.fn(() => false);
  show();
  await user.click(screen.getByRole('button', { name: 'คัดลอกข้อความ' }));
  expect(screen.getByRole('textbox')).toHaveValue(C02_TEXT);
});

it('AC2: copies the older way when there is no clipboard API', async () => {
  setNavigator('clipboard', undefined);
  document.execCommand = vi.fn(() => true);
  show();
  await user.click(screen.getByRole('button', { name: 'คัดลอกข้อความ' }));
  expect(useUiStore.getState().toast?.message).toBe('คัดลอกแล้ว');
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
});

it.each<[Partial<StoredBill>, string]>([
  [{ items: [] }, 'บิลยังไม่มีรายการ'],
  [{ items: [{ ...item('1', 'x', 0, 1, all), unitPriceSatang: null }] }, 'ยังไม่ได้ใส่ราคา'],
  [{ items: [item('1', 'x', 100, 1, [])] }, 'ยังไม่มีคนรับ'],
  [{ charges: { printedTotalSatang: 1 } }, 'ไม่ตรงยอดในบิล'],
  [{ charges: { billDiscounts: [{ satang: 9_999_999 }] } }, 'คิดต่อไม่ได้'],
  [{ paidBy: null }, 'ยังไม่ได้เลือกคนจ่าย'],
  [{ status: 'draft' }, 'ยังไม่ได้ยืนยัน'],
])('says why a bill cannot be summarised: %j', (patch, reason) => {
  show(bill(patch));
  expect(screen.getByText(new RegExp(reason))).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'กลับไปแก้บิล' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'แชร์' })).not.toBeInTheDocument();
});

it('a missing bill offers the way back', () => {
  show(null);
  expect(screen.getByText('ไม่พบบิลนี้')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'กลับไปหน้าหารบิล' })).toBeInTheDocument();
});

it('shows delete only when the page handles it', async () => {
  const onDelete = vi.fn();
  const onEdit = vi.fn();
  show(bill(), { onDelete, onEdit });
  await user.click(screen.getByRole('button', { name: 'ลบบิล' }));
  await user.click(screen.getByRole('button', { name: 'แก้บิล' }));
  expect(onDelete).toHaveBeenCalled();
  expect(onEdit).toHaveBeenCalled();
});

it('follows the bill when it changes underneath, in English', async () => {
  await act(async () => {
    await initI18n('en').changeLanguage('en');
  });
  show();
  expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument();
  act(() => void useBillStore.getState().remove('x'));
  expect(screen.getByText('Bill not found')).toBeInTheDocument();
});
