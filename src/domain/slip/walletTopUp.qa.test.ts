/**
 * QA — BUG-044: slips of other banks, PaoTang lottery and memos. Synthetic text only.
 */
import { describe, expect, it } from 'vitest';
import { parseSlip } from './parseSlip';

const flagged = (...lines: string[]) => parseSlip(lines.join('\n'), '2026-11-23').flags.walletTopUp;
const WHEN = '05 พ.ย. 69 12:41 น.';
const AMOUNT = 'จำนวนเงิน 100.00 บาท';
const WALLET = ['เติมเงิน G-Wallet', '(G-WALLET)'];
const ME = 'นาย ทดสอบ หนึ่ง';

describe('QA BUG-044 — top-ups from other banks (layouts assumed, no real sample)', () => {
  it.each([
    ['K PLUS', ['เติมเงินสำเร็จ', WHEN, ME, 'ธ.กสิกรไทย', ...WALLET, AMOUNT]],
    ['MAKE', ['make by KBank', 'เติมเงินสำเร็จ', WHEN, ME, ...WALLET, AMOUNT, 'สแกนเพื่อตรวจสอบ']],
    ['Krungsri', ['krungsri', 'เติมเงินสำเร็จ', WHEN, ME, ...WALLET, 'จำนวนเงิน 100.00 THB']],
  ])('%s is skipped', (_bank, lines) => expect(flagged(...lines)).toBe(true));
});

describe('QA BUG-044 — an expense is never skipped', () => {
  it.each([
    ['PaoTang lottery', ['ซื้อสลากสำเร็จ', WHEN, 'G-Wallet ID: **** 0000', 'สลากดิจิทัล', AMOUNT]],
    ['PaoTang lottery, ID lost', ['ซื้อสลากดิจิทัลสำเร็จ', WHEN, '(G-WALLET)', AMOUNT]],
    ['PaoTang shop, header and ID lost', ['~~', WHEN, '(G-WALLET)', 'ร้านทดสอบ', AMOUNT]],
    ['phone top-up', ['เติมเงินสำเร็จ', WHEN, 'มือถือทดสอบ', '08x-xxx-0000', AMOUNT]],
  ])('%s', (_name, lines) => expect(flagged(...lines)).toBe(false));

  it('BUG-050: MAKE, Rabbit card, scan line unread, memo "เติมเงิน G-Wallet"', () =>
    expect(
      flagged(
        'make by KBank',
        'เติมเงินสำเร็จ',
        WHEN,
        'Rabbit Card',
        AMOUNT,
        '~~',
        'เลขที่รายการ: 000000000000TEST',
        'เติมเงิน G-Wallet',
      ),
    ).toBe(false));
});

describe('QA BUG-044 — a top-up with a memo is still skipped', () => {
  const withMemo = (memo: string) =>
    flagged('เติมเงินสำเร็จ', ME, ...WALLET, AMOUNT, WHEN, `บันทึกช่วยจำ ${memo}`);
  it.each(['ค่าข้าว', 'G-Wallet', 'เติมเงิน G-Wallet'])('memo "%s"', (memo) =>
    expect(withMemo(memo)).toBe(true),
  );
  // The memo repeats part of the printed header / payee: those lines must still count.
  it.each(['เติมเงิน', 'เติม', '-'])('BUG-049: memo "%s"', (memo) =>
    expect(withMemo(memo)).toBe(true),
  );
});

/** Round 2 (`6f4c667`): cases the Dev tests do not have. */
const ACCOUNT = 'XXX-X-XX111-1';
const HEADER = 'เติมเงินสำเร็จ';

describe('QA BUG-044 round 2 — still skipped', () => {
  const printed = [HEADER, ME, ACCOUNT, ...WALLET, AMOUNT, WHEN];
  it.each(['เติมเงินสำเร็จ', '(G-WALLET)', '100.00', 'บาท', 'note', '...', 'Rabbit Card'])(
    'memo "%s": same line, next line, no label, label misread',
    (memo) => {
      expect(flagged(...printed, `บันทึกช่วยจำ ${memo}`)).toBe(true);
      expect(flagged(...printed, 'บันทึกช่วยจำ', memo)).toBe(true);
      expect(flagged(...printed, 'เลขที่รายการ: 000000000000TEST', memo)).toBe(true);
      expect(flagged(...printed, `บนทกชวยจา ${memo}`)).toBe(true);
    },
  );
  it.each([
    ['memo between payee and amount', [HEADER, ME, ...WALLET, 'บันทึกช่วยจำ เติมเงิน', AMOUNT]],
    ['name line before payee line', [HEADER, ME, ACCOUNT, WALLET[1]!, WALLET[0]!, AMOUNT]],
    ['arrow read as two letters', [HEADER, ME, ACCOUNT, 'WV', ...WALLET, AMOUNT]],
    ['amount unread, fee read', [HEADER, ME, ACCOUNT, ...WALLET, '~~', 'ค่าธรรมเนียม 0.00 บาท']],
  ])('%s', (_name, lines) => expect(flagged(...lines)).toBe(true));
});

describe('QA BUG-044 round 2 — open bugs (turn it.fails into it when fixed)', () => {
  it.fails.each(['WVV', 'Ean'])('BUG-051: arrow icon read as "%s"', (arrow) =>
    expect(flagged(HEADER, ME, ACCOUNT, arrow, ...WALLET, AMOUNT)).toBe(true),
  );
  it.fails.each([
    ['clock of a screenshot read as "09.41"', ['09.41', HEADER, ME, ACCOUNT, ...WALLET, AMOUNT]],
    ['time read as "12.41"', [HEADER, '05 พ.ย. 2569 12.41', ME, ACCOUNT, ...WALLET, AMOUNT]],
    ['amount printed above the payee', [HEADER, AMOUNT, ME, ACCOUNT, ...WALLET, WHEN]],
  ])('BUG-052: %s', (_name, lines) => expect(flagged(...lines)).toBe(true));
  it.fails.each(['โอนเงินสำเร็จ', 'G-Wallet: ค่าข้าว'])(
    'BUG-053: memo "%s" on the line after its label',
    (memo) => expect(flagged(HEADER, ME, ACCOUNT, ...WALLET, AMOUNT, 'บันทึกช่วยจำ', memo)).toBe(true),
  );
});
