/**
 * QA — BUG-044: slips of other banks, PaoTang lottery and memos. Synthetic text only.
 * `it.fails` = an open bug; when it is fixed the test turns red: change it to a plain `it`.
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

  it.fails('BUG-050: MAKE, Rabbit card, scan line unread, memo "เติมเงิน G-Wallet"', () =>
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
    ).toBe(false),
  );
});

describe('QA BUG-044 — a top-up with a memo is still skipped', () => {
  const withMemo = (memo: string) =>
    flagged('เติมเงินสำเร็จ', ME, ...WALLET, AMOUNT, WHEN, `บันทึกช่วยจำ ${memo}`);
  it.each(['ค่าข้าว', 'G-Wallet', 'เติมเงิน G-Wallet'])('memo "%s"', (memo) =>
    expect(withMemo(memo)).toBe(true),
  );
  // The memo is part of the printed header / payee, so those lines are dropped as "memo".
  it.fails.each(['เติมเงิน', 'เติม', '-'])('BUG-049: memo "%s"', (memo) =>
    expect(withMemo(memo)).toBe(true),
  );
});
