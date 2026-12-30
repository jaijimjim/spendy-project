/** BUG-044 — G-Wallet top-up detection. Synthetic OCR text only (fake names and numbers). */
import { describe, expect, it } from 'vitest';
import { categoryNeedsCheck } from './needsReview';
import { parseSlip } from './parseSlip';

const TODAY = '2026-11-23';
const topUp = (over: { header?: string; payee?: string; name?: string; tail?: string } = {}) =>
  [
    over.header ?? 'เติมเงินสำเร็จ',
    'รหัสอ้างอิง Atest00000000000',
    'นาย ทดสอบ หนึ่ง',
    'กรุงไทย',
    'XXX-X-XX111-1',
    over.payee ?? 'เติมเงิน G-Wallet',
    over.name ?? '(G-WALLET)',
    'G-Wallet 15 หลัก    XXX-XXXXXXXX-0000',
    'จำนวนเงิน    100.00 บาท',
    'ค่าธรรมเนียม    0.00 บาท',
    'วันที่ทำรายการ    05 พ.ย. 2569 - 12:41',
    over.tail ?? '',
  ].join('\n');
const flagged = (text: string) => parseSlip(text, TODAY).flags.walletTopUp;

const redacted = import.meta.glob<string>('/tests/fixtures/real-slips/redacted/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('BUG-044 AC1 — a G-Wallet top-up is found', () => {
  it.each([
    ['as printed', topUp()],
    [
      'OCR: junk before the lines',
      topUp({ header: '๕   เติมเงินสําเร็อ', payee: '6)    เติมเงิน G-Wallet' }),
    ],
    ['OCR: header vowels lost', topUp({ header: '@  เตมเงนสาเรจ' })],
    ['OCR: case, dash and spaces', topUp({ payee: 'เติม เงิน g wallet', name: '( G – Wallet )' })],
    ['OCR: G read as 6, l read as I', topUp({ payee: 'เติมเงิน 6-WaIlet', name: '(6-WALLET)' })],
    ['payee line unreadable', topUp({ payee: '~~' })],
    ['name line unreadable', topUp({ name: '~~' })],
    ['header unreadable, both wallet lines read', topUp({ header: '~~' })],
  ])('%s', (_name, text) => expect(flagged(text)).toBe(true));
});

describe('BUG-044 AC1b — anything else is left alone', () => {
  const pay = (header: string, ...rest: string[]) =>
    [header, '13 พ.ย. 69 18:20 น.', ...rest, 'จำนวนเงิน 50.00 บาท'].join('\n');
  it.each([
    [
      'PaoTang shop payment',
      pay('เป๋าตัง', 'จ่ายเงินสำเร็จ', 'นาย ทดสอบ หนึ่ง', 'G-Wallet ID: **** *xxxxxx 0000', 'ร้านทดสอบ'),
    ],
    [
      'PaoTang payment, ID misread',
      pay('จ่ายเงินสำเร็จ', 'G-Wallet |ฏิ: **** *xxxxxx 0000', 'ร้านทดสอบ'),
    ],
    [
      'PaoTang bill, paid from the wallet',
      pay('ชำระเงินสำเร็จ', 'ร้านทดสอบ', 'ช่องทางชำระเงิน    G-Wallet'),
    ],
    [
      'topping up something else from the wallet',
      pay('เติมเงินสำเร็จ', 'G-Wallet ID: **** *xxxxxx 0000', 'บัตรทดสอบ', '(G-WALLET)'),
    ],
    ['Rabbit card top-up', pay('เติมเงินสำเร็จ', 'XXX-X-X1111-X', 'บัตรทดสอบ')],
    ['another wallet', topUp({ payee: 'เติมเงิน Test-Wallet', name: '(TEST-WALLET)' })],
    ['TrueMoney Wallet', topUp({ payee: 'เติมเงิน TrueMoney Wallet', name: '(TRUEMONEY WALLET)' })],
    [
      'transfer with a G-Wallet memo',
      pay('โอนเงินสำเร็จ', 'ไปยัง นาย ทดสอบ สอง', 'บันทึกช่วยจำ: เติมเงิน G-Wallet', '(G-WALLET)'),
    ],
    ['transfer, header unreadable, memo only', pay('~~', 'ไปยัง นาย ทดสอบ สอง', 'เติมเงิน G-Wallet')],
    [
      'Rabbit top-up with a G-Wallet memo',
      pay('เติมเงินสำเร็จ', 'บัตรทดสอบ') + '\nบันทึก: เติมเงิน G-Wallet',
    ],
    [
      'Rabbit top-up, memo on the next line',
      pay('เติมเงินสำเร็จ', 'บัตรทดสอบ') + '\nหมายเหตุ\nเติมเงิน G-Wallet',
    ],
    [
      'make by KBank, memo without a label',
      pay('เติมเงินสำเร็จ', 'บัตรทดสอบ') +
        '\nสแกนเพื่อตรวจสอบ\nเลขที่รายการ: 000000000000TEST\nเติมเงิน G-Wallet',
    ],
    ['bill payment', pay('จ่ายบิลสำเร็จ', 'การไฟฟ้าทดสอบ')],
    ['empty', ''],
  ])('%s', (_name, text) => expect(flagged(text)).toBe(false));
});

describe('BUG-049 — the memo never hides a real top-up', () => {
  it.each([
    ['label, value on the same line', 'บันทึกช่วยจำ เติมเงิน'],
    ['label, value on the next line', 'หมายเหตุ\nเติมเงิน'],
    ['memo that looks like the payer wallet', 'บันทึกช่วยจำ G-Wallet: ค่าข้าว'],
    ['no label (make by KBank)', 'สแกนเพื่อตรวจสอบ\nเลขที่รายการ: 000000000000TEST\nเติมเงิน'],
  ])('%s', (_name, tail) => expect(flagged(topUp({ tail }))).toBe(true));
});

describe('BUG-050 — a memo alone is never evidence', () => {
  const MEMO = 'เติมเงิน G-Wallet';
  const REF = 'เลขที่รายการ: 000000000000TEST';
  it.each([
    [
      'memo label misread, memo on the next line',
      ['เติมเงินสำเร็จ', 'Rabbit Card', '50.00 บาท', 'บนทกชวยจา', MEMO],
    ],
    [
      'transfer, header unread, memo on two lines',
      ['~~', 'นาย ทดสอบ สอง', '50.00 บาท', REF, MEMO, '(G-WALLET)'],
    ],
    ['amount label and unit unread', ['เติมเงินสำเร็จ', 'Rabbit Card', '50.00', REF, MEMO]],
    ['no amount line at all: not sure', ['เติมเงินสำเร็จ', 'Rabbit Card', REF, MEMO]],
    [
      'another payee, wallet text above the amount',
      ['เติมเงินสำเร็จ', 'นาย ทดสอบ หนึ่ง', 'XXX-X-XX111-1', 'Rabbit Card', MEMO, '50.00 บาท'],
    ],
  ])('%s', (_name, lines) => expect(flagged(lines.join('\n'))).toBe(false));

  it('partial evidence is not skipped but still asks for a check (existing review flags)', () => {
    const p = parseSlip(['เติมเงินสำเร็จ', '50.00 บาท', MEMO, '(G-WALLET)'].join('\n'), TODAY);
    expect(p.flags.walletTopUp).toBe(false);
    expect(p.confidence).not.toBe('high');
    expect(categoryNeedsCheck(p)).toBe(true);
  });
});

it('BUG-044: of the 16 redacted slips only r13 is a G-Wallet top-up', () => {
  const hits = Object.entries(redacted)
    .filter(([, text]) => flagged(text))
    .map(([path]) => path.split('/').pop());
  expect(Object.keys(redacted)).toHaveLength(16);
  expect(hits).toEqual(['r13.txt']);
});
