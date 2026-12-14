/**
 * Layer A — QA golden OCR-text fixtures (R7, QA-owned). Extends Dev's starter set (ocrText.ts).
 *  - "qa-*": hand-crafted edge cases from the QA grooming review (precedence, dd/mm, BE/CE,
 *    exclusions, OCR noise observed in real Tesseract output).
 *  - "rec-*": RECORDED raw Tesseract output from the built app on the Layer B synthetic slips
 *    (tests/fixtures/slips), captured by tests/e2e/benchmark.real-ocr.spec.ts on 2026-11-13.
 *    Re-record when Tesseract version / preprocessing changes.
 * `knownBug` lists open defects that make the case fail today (asserted with it.fails).
 * No real personal data. today = 2026-11-13 (Asia/Bangkok).
 */
import type { CategoryId, TxType } from '../../types';
import realR01 from '../../../../tests/fixtures/real-slips/redacted/r01.txt?raw';
import realR02 from '../../../../tests/fixtures/real-slips/redacted/r02.txt?raw';
import realR03 from '../../../../tests/fixtures/real-slips/redacted/r03.txt?raw';
import realR10 from '../../../../tests/fixtures/real-slips/redacted/r10.txt?raw';
import realR06 from '../../../../tests/fixtures/real-slips/redacted/r06.txt?raw';
import realR07 from '../../../../tests/fixtures/real-slips/redacted/r07.txt?raw';
import realR08 from '../../../../tests/fixtures/real-slips/redacted/r08.txt?raw';
import realR09 from '../../../../tests/fixtures/real-slips/redacted/r09.txt?raw';
import realR11 from '../../../../tests/fixtures/real-slips/redacted/r11.txt?raw';
import realR12 from '../../../../tests/fixtures/real-slips/redacted/r12.txt?raw';
import realR13 from '../../../../tests/fixtures/real-slips/redacted/r13.txt?raw';
import realR14 from '../../../../tests/fixtures/real-slips/redacted/r14.txt?raw';
import realR15 from '../../../../tests/fixtures/real-slips/redacted/r15.txt?raw';
import realR16 from '../../../../tests/fixtures/real-slips/redacted/r16.txt?raw';
import realR04 from '../../../../tests/fixtures/real-slips/redacted/r04.txt?raw';
import realR05 from '../../../../tests/fixtures/real-slips/redacted/r05.txt?raw';

/** Capture day of the real-slip set (tests/fixtures/real-slips/expected.json). */
const REAL_TODAY = '2026-11-23';

export interface QaFixture {
  id: string;
  text: string;
  /** "today" for the parse; default 2026-11-13. Real redacted slips use their capture day. */
  today?: string;
  expected: {
    type: TxType;
    /** undefined ⇒ category pending user confirmation (real slips, UQ7) — not asserted */
    category?: CategoryId;
    amountSatang: number | null;
    /** null ⇒ no acceptable date on the slip (parser falls back to today + flags.noDate) */
    date: string | null;
    time?: string | null;
    /**
     * OMX-051: expected payee, compared after `normalizePayee()`. `null` ⇒ payee must stay empty;
     * omitted ⇒ not measured for this fixture.
     */
    payee?: string | null;
  };
  knownBug: string[];
}

export const QA_FIXTURES: QaFixture[] = [
  {
    id: 'qa-salary-vs-transfer-conflict',
    text: 'สลิปเงินเดือน\nบริษัท ทดสอบ จำกัด\nเงินเดือน 30,000.00\nรายได้รวม 31,000.00\nรายการหัก 1,000.00\nเงินได้สุทธิ 30,000.00\nวันที่จ่าย 25/10/2569\nโอนเงินสำเร็จ เข้าบัญชี xxx-x-x5678-x',
    expected: {
      type: 'income',
      category: 'salary',
      amountSatang: 3000000,
      date: '2026-10-25',
    },
    knownBug: [],
  },
  {
    id: 'qa-transfer-memo-mentions-salary',
    text: 'โอนเงินสำเร็จ\n10 พ.ย. 69 10:00 น.\nไปยัง\nนาง มาลี ดีใจ\nจำนวนเงิน 9,000.00 บาท\nบันทึกช่วยจำ ค่าแรงแม่บ้าน',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 900000,
      date: '2026-11-10',
      payee: 'นาง มาลี ดีใจ',
    },
    knownBug: [],
  },
  {
    id: 'qa-grab-ride-not-food',
    text: 'Transfer successful\n10 Nov 2026 08:15\nTo\nGRAB\nAmount 1,250.50 THB\nFee 0.00 THB',
    expected: {
      type: 'expense',
      category: 'transport',
      amountSatang: 125050,
      date: '2026-11-10',
      payee: 'GRAB',
    },
    knownBug: [],
  },
  {
    id: 'qa-grab-food-spaced',
    text: 'โอนเงินสำเร็จ\n13 พ.ย. 69 12:00 น.\nไปยัง\nGrab Food\nจำนวนเงิน 189.00 บาท',
    expected: {
      type: 'expense',
      category: 'food',
      amountSatang: 18900,
      date: '2026-11-13',
    },
    knownBug: [],
  },
  {
    id: 'qa-cafe-amazon-beats-ptt',
    text: 'ชำระเงินสำเร็จ\n11/11/2569 07:45\nไปยัง\nCafe Amazon สาขา PTT วิภาวดี\nยอดชำระ 65.00 บาท',
    expected: {
      type: 'expense',
      category: 'food',
      amountSatang: 6500,
      date: '2026-11-11',
    },
    knownBug: [],
  },
  {
    id: 'qa-ddmm-not-mmdd',
    text: 'ชำระเงินสำเร็จ\n01/11/2569 10:05\nไปยัง\nAIS Fibre\nจำนวนเงิน 599.00 บาท',
    expected: {
      type: 'expense',
      category: 'bills',
      amountSatang: 59900,
      date: '2026-11-01',
    },
    knownBug: [],
  },
  {
    id: 'qa-company-never-person',
    text: 'โอนเงินสำเร็จ\n05/11/2569 09:00\nไปยัง\nบริษัท สมมติ จำกัด\nจำนวนเงิน 1,000.00 บาท',
    expected: {
      type: 'expense',
      category: 'other',
      amountSatang: 100000,
      date: '2026-11-05',
      payee: 'บริษัท สมมติ จำกัด',
    },
    knownBug: [],
  },
  {
    id: 'qa-balance-and-fee-excluded',
    text: 'โอนเงินสำเร็จ\n12 พ.ย. 69 09:00 น.\nไปยัง\nน.ส. สมใจ ใจดี\nค่าธรรมเนียม 25.00 บาท\nยอดเงินคงเหลือ 12,345.67 บาท\nจำนวนเงิน 300.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 30000,
      date: '2026-11-12',
    },
    knownBug: [],
  },
  {
    id: 'qa-thai-digits-amount',
    text: 'โอนเงินสำเร็จ\n๑๒ พ.ย. ๖๙ ๐๙:๑๒ น.\nไปยัง\nนาย ก ข\nจำนวนเงิน ๑,๒๕๐.๐๐ บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 125000,
      date: '2026-11-12',
    },
    knownBug: [],
  },
  {
    id: 'qa-future-date-falls-back',
    text: 'โอนเงินสำเร็จ\n14/11/2569 10:00\nไปยัง\nนาย ก ข\nจำนวนเงิน 100.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 10000,
      date: null,
    },
    knownBug: [],
  },
  {
    id: 'qa-older-than-5y-falls-back',
    text: 'โอนเงินสำเร็จ\n12/11/2564 10:00\nไปยัง\nนาย ก ข\nจำนวนเงิน 100.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 10000,
      date: null,
    },
    knownBug: [],
  },
  {
    id: 'qa-leap-day-2567',
    text: 'โอนเงินสำเร็จ\n29 ก.พ. 2567 10:00\nไปยัง\nนาย ก ข\nจำนวนเงิน 100.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 10000,
      date: '2024-02-29',
    },
    knownBug: [],
  },
  {
    id: 'qa-impossible-date-31-11',
    text: 'โอนเงินสำเร็จ\n31/11/2569 10:00\nไปยัง\nนาย ก ข\nจำนวนเงิน 100.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 10000,
      date: null,
    },
    knownBug: [],
  },
  {
    id: 'qa-received-income',
    text: 'ได้รับเงินโอน\n8 พ.ย. 69 18:20 น.\nจาก\nนาย ประหยัด มีสุข\nจำนวนเงิน 3,000.00 บาท',
    expected: {
      type: 'income',
      category: 'other_income',
      amountSatang: 300000,
      date: '2026-11-08',
    },
    knownBug: [],
  },
  {
    id: 'qa-month-end-2359',
    text: 'โอนเงินสำเร็จ\n31/10/2569 23:59\nไปยัง\nบริษัท สุขสบาย แมนชั่น จำกัด\nจำนวนเงิน 8,500.00 บาท\nบันทึกช่วยจำ ค่าเช่าห้อง',
    expected: {
      time: '23:59',
      type: 'expense',
      category: 'housing',
      amountSatang: 850000,
      date: '2026-10-31',
      payee: 'บริษัท สุขสบาย แมนชั่น จำกัด',
    },
    knownBug: [],
  },
  {
    id: 'qa-salary-en-period-only',
    text: 'PAYSLIP\nOmni Test Co., Ltd.\nPay period: October 2026\nGross Pay 52,000.00\nNet Pay 49,350.75',
    expected: {
      type: 'income',
      category: 'salary',
      amountSatang: 4935075,
      date: '2026-10-31',
    },
    knownBug: [],
  },
  {
    id: 'qa-ocr-month-pui-2digit',
    text: 'โอนเงินสำเร็จ\n12 พุย. 69 09:12 น.\nไปยัง\nน.ส. สมใจ ใจดี\nจำนวนเงิน 1,500.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 150000,
      date: '2026-11-12',
    },
    knownBug: [],
  },
  {
    id: 'qa-ocr-month-pui-4digit',
    text: 'โอนเงินสำเร็จ\n13 พุย. 2569 14:35 u.\nไปยัง\nGrabFood\nจำนวนเงิน 245.00 บาท',
    expected: {
      type: 'expense',
      category: 'food',
      amountSatang: 24500,
      date: '2026-11-13',
    },
    knownBug: [],
  },
  {
    id: 'qa-ocr-month-pdotui',
    text: 'โอนเงินสำเร็จ\n7 พ.ุย. 69 12:00 u.\nไปยัง\nน.ส. สมใจ ใจดี\nจำนวนเงิน 2,000.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 200000,
      date: '2026-11-07',
    },
    knownBug: [],
  },
  {
    id: 'dev-bug006-junk-before-nangsao',
    text: 'โอนเงินสำเร็จ\n9 พ.ย. 69 21:10 น.\nไปยัง\nขนางสาว สมใจ ใจดี\nจำนวนเงิน 150.00 บาท',
    expected: { type: 'expense', category: 'transfer', amountSatang: 15000, date: '2026-11-09' },
    knownBug: [],
  },
  {
    id: 'dev-bug006-no-false-positive-shop-name',
    text: 'ชำระเงินสำเร็จ\n9 พ.ย. 69 21:10 น.\nไปยัง\nนาขวัญ ฟาร์มสุข\nจำนวนเงิน 150.00 บาท',
    expected: { type: 'expense', category: 'other', amountSatang: 15000, date: '2026-11-09' },
    knownBug: [],
  },
  {
    id: 'dev-bug006-no-false-positive-nai-inside-word',
    text: 'ชำระเงินสำเร็จ\n9 พ.ย. 69 21:10 น.\nไปยัง\nสวนนายเฒ่า\nจำนวนเงิน 150.00 บาท',
    expected: { type: 'expense', category: 'other', amountSatang: 15000, date: '2026-11-09' },
    knownBug: [],
  },
  {
    id: 'qa-ocr-prefix-noise-nai',
    text: 'โอนเงินสำเร็จ\n9 พ.ย. 69 21:10 น.\nไปยัง\nแนายข ทดสอบ ระบบ\nจำนวนเงิน 10.00 บาท',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 1000,
      date: '2026-11-09',
    },
    knownBug: [],
  },
  {
    id: 'rec-b01-transfer-th-person',
    text: 'BB  ธนาคารออมนิทดสอบ\n—    ๐    เซ\nโอแนเงินสําเร็จ\n12 พุย. 69 09:12 น.\nจาก\nแนายข ทดสอบ ระบบ\nธนาคารออมนแทดสอบ\n2๐๐-%-%1234-%\nไปยัง\nน.ส. สมใจ ใจดี\nXXX-X-X9876-X\nจํานวนเงิน               1,500.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nเลขที่รายการ           016312091233ABC1001\nสลิปทดสอบสังเคราะห์ (synthetic test slip) - ไม่ใช่เอกสารจริง',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 150000,
      date: '2026-11-12',
      payee: 'น.ส. สมใจ ใจดี',
      time: '09:12',
    },
    knownBug: [],
  },
  {
    id: 'rec-b02-transfer-th-grabfood-balance',
    text: '| )  ธนาคารฟ้าใสทดสอบ\n—    ๐   เซ\nโอแนเงินสําเร็จ\n13 พุย. 2569 14:35 u.\nจาก\nนแนายข ทดสอบ ระบบ\nธนาคารฟ้าใสทดสอบ\n2๐๐-%-%1234-%\nไปยัง\nGrabFood\nบริษัท แกร็บ ทดสอบ\nจํานวนเงิน                   245.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nยอดเงินคงเหลือ                     12,345.67 บาท\nเลขที่รายการ           016317143512ABC0778\nสลิปทดสอบสังเคราะห์ (synthetic test slip) - ไม่ใช่เอกสารจริง',
    expected: {
      type: 'expense',
      category: 'food',
      amountSatang: 24500,
      date: '2026-11-13',
      payee: 'GrabFood',
      time: '14:35',
    },
    knownBug: [],
  },
  {
    id: 'rec-b03-transfer-en-grab-ride',
    text: 'รศสัพพฆ้ัโ้ัั้น้ัััโโ้ั็โโ๊์-์--------\n๑ Omni Test Bank\nTransfer successful\n10 Nov 2026 08:15\nFrom\nMR. TEST SYSTEM\nXXX-X-X1234-x\nTo\nGRAB\nRide payment\nAmount                      1,250.50 THB\nFee                                          0.00 THB\nRef no.                       2026111008150001\nSynthetic test slip — not a real document',
    expected: {
      type: 'expense',
      category: 'transport',
      amountSatang: 125050,
      date: '2026-11-10',
      payee: 'GRAB',
      time: '08:15',
    },
    knownBug: [],
  },
  {
    id: 'rec-b04-qr-cafe-amazon',
    text: '| |  ธนาคารออมนิทดสอบ\n๐       —    ๐    เซ่\nชาระเงแสาเรจ\n11/11/2569 07:45\nไปยัง\nCafé Amazon สาขา PTT วิภาวดี\nร้านค้า 08\nยอดชําระ                      65.00 บาท\nเลขที่รายการ                  QR20261111074500\nสลิปทดสอบสังเคราะห์ (synthetic test slip)',
    expected: {
      type: 'expense',
      category: 'food',
      amountSatang: 6500,
      date: '2026-11-11',
      payee: 'Café Amazon สาขา PTT วิภาวดี',
      time: '07:45',
    },
    knownBug: [],
  },
  {
    id: 'rec-b05-bill-electricity',
    text: 'BB  ธนาคารฟ้าใสทดสอบ\n\nจ่ายบิลสําเร็จ\n\n12 พุย. 69 19:40 u.\n\nผู้ให้บริการ\n\nการไฟฟ้าแครหลวง\n\nค่าไฟฟ้า\n\nรหัสลูกคํา                                 0123456789\nจํานวนเงิน               1,385.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nเลขที่รายการ              BP2026111219400012\nสลิปทดสอบสังเคราะห์ (synthetic test slip)',
    expected: {
      type: 'expense',
      category: 'bills',
      amountSatang: 138500,
      date: '2026-11-12',
      time: '19:40',
    },
    knownBug: [],
  },
  {
    id: 'rec-b06-bill-internet-ddmm',
    text: '| )  ธนาคารออมนิทดสอบ\n\nชําระเงินสําเร็จ\n\n01/11/2569 10:05\n\nผู้ให้บริการ\n\nAIS Fibre\n\nค่าอินเทอร์เน็ตรายเดือน\n\nรหัสลูกคํา                               8800123456\nจํานวนเงิน                   599.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nเลขที่รายการ             BP2026110110050044\nสลิปทดสอบสังเคราะห์ (synthetic test slip)',
    expected: {
      type: 'expense',
      category: 'bills',
      amountSatang: 59900,
      date: '2026-11-01',
      time: '10:05',
    },
    knownBug: [],
  },
  {
    id: 'rec-b07-received-th',
    text: 'BB  ธนาคารออมนิทดสอบ\nเซ   —\nได้รับเงินโอน\n8 พุย. 69 18:20 u.\nจาก\nนาย ประหยัด มีสุข\nธนาคารฟ้าใสทดสอบ\nXXX-X-X4455-x\nไปยัง\nแนายข ทดสอบ ระบบ\n2๐๐-%-%1234-%\nจํานวนเงิน               3,000.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nเลขที่รายการ           016308182033ABC2002\nสลิปทดสอบสังเคราะห์ (synthetic test slip) - ไม่ใช่เอกสารจริง',
    expected: {
      type: 'income',
      category: 'other_income',
      amountSatang: 300000,
      date: '2026-11-08',
      time: '18:20',
    },
    knownBug: [],
  },
  {
    id: 'rec-b08-received-looks-like-sender',
    text: '| )  ธนาคารฟ้าใสทดสอบ\n—    ๐    เซ\nโอแนเงินสําเร็จ\n7 พ.ุย. 69 12:00 u.\nจาก\nนาง มานีรักเรียน\nธนาคารฟ้าใสทดสอบ\n2๐๐๐>%-%7777-%\nไปยัง\nนแนายข ทดสอบ ระบบ\n2๐๐-%-%1234-%\nจํานวนเงิน               2,000.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nเลขที่รายการ           016307120011ABC3003\nสลิปทดสอบสังเคราะห์ (synthetic test slip) - ไม่ใช่เอกสารจริง',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 200000,
      date: '2026-11-07',
      time: '12:00',
    },
    knownBug: [],
  },
  {
    id: 'rec-b09-transfer-company-rent-month-end',
    text: '| )  ธนาคารออมนิทดสอบ\n—    ๐    [~]\nโอแนเงินสําเร็จ\n31/10/2569 23:59\nจาก\nแนายข ทดสอบ ระบบ\nธนาคารออมนแทดสอบ\nXXX-X-x1234-X\nไปยัง\nบริษัท สุขสบาย แมนชั้น จํากัด\nXXX-X-x2020-x\nจํานวนเงิน               8,500.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nบันทึกช่วยจํา                          ค่าเช่าห้อง พ.ย.\nเลขที่รายการ           016231235911ABC4004\nสลิปทดสอบสังเคราะห์ (synthetic test slip) - ไม่ใช่เอกสารจริง',
    expected: {
      type: 'expense',
      category: 'housing',
      amountSatang: 850000,
      date: '2026-10-31',
      time: '23:59',
    },
    knownBug: [],
  },
  {
    id: 'rec-b10-salary-th-table',
    text: 'สลิปเงินเดือน\n\nบริษัท ทดสอบซอฟต์แวร์ จํากัด\n\nชื่อพนักงาน: นาย ทดสอบ ระบบ - รหัส E-0042\n\nงวดเดือน ตุลาคม 2569\n\nรายได้                                     จําแนวน (บาท)\nเงินเดือน                                        45,000.00\nค่าล่วงเวลา                                       3,500.00\nรายได้รวม                                      48,500.00\nรายการหัก\n\nประกันสังคม                                        750.00\nภาษีหัก ณ ที่จ่าย                                1,550.00\nรวมรายการหัก                                  2,300.00\nเงินได้สุทธิ                             46,200.00\nวันที่จ่าย                                   25/10/2569\nโอนเข้าบัญชี                           XXX-X-X1234-x',
    expected: {
      type: 'income',
      category: 'salary',
      amountSatang: 4620000,
      date: '2026-10-25',
      payee: 'บริษัท ทดสอบซอฟต์แวร์ จำกัด',
      time: null,
    },
    knownBug: [],
  },
  {
    id: 'rec-b11-salary-en-two-column',
    text: 'PAYSLIP\n\nOmni Test Co., Ltd.\n\nEmployee: Test System (E-0042)\n\nPay period: October 2026\n\nEarnings            THe Deductions         THB\nSocial\n\nBasic Salary 50,000.00    Security          750.00\n\nOvertime       2,000.00 Withholding . ๑2๐ 25\nTax               ’\n\nGross Pay 52,000.00 าเลแ           2 649.25\n\nNet Pay                           49,350.75',
    expected: {
      type: 'income',
      category: 'salary',
      amountSatang: 4935075,
      date: '2026-10-31',
      payee: 'Omni Test Co., Ltd.',
      time: null,
    },
    knownBug: [],
  },
  {
    id: 'rec-b12-transfer-th-xss-memo',
    text: 'BB  ธนาคารออมนิทดสอบ\n—    ๐    เซ\nโอแนเงินสําเร็จ\n9 พุย. 69 21:10 u.\nจาก\nแนายข ทดสอบ ระบบ\nธนาคารออมนแทดสอบ\n2๐๐-%-%1234-%\nไปยัง\nแนาขกถก ทดสอบ\n2๐«๐>%- 1111-%\nจํานวนเงิน                     10.00 บาท\nค่าธรรมเนียม                                0.00 บาท\nบันทึกช่วยจํา      <img รห๐=% onerror=alert(1)>\nเลขที่รายการ           016309211044ABC5005\nสลิปทดสอบสังเคราะห์ (synthetic test slip) - ไม่ใช่เอกสารจริง',
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 1000,
      date: '2026-11-09',
      time: '21:10',
    },
    knownBug: [],
  },
  // ---- OMX-049 AC11: real slips fixed by the arrow-layout payee rule (REDACTED text, fake names) ----
  {
    id: 'real-redacted-r01',
    text: realR01,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 18400,
      date: '2026-11-22',
      time: '12:18',
      payee: 'นายชัยพร ดำเนิน',
    },
    knownBug: [],
  },
  {
    id: 'real-redacted-r02',
    text: realR02,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 1700,
      date: '2026-11-22',
      time: '16:44',
      payee: 'น.ส. วิมลรัตน์ บุญมีศรีสุข',
    },
    knownBug: [],
  },
  // ---- OMX-053 AC5: amount junk under the label / "บาท" OCR variants (REDACTED text) ----
  {
    id: 'real-redacted-r04',
    text: realR04,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'housing', // user-confirmed 14 ธ.ค. 69 (FB-015)
      amountSatang: 120000,
      date: '2026-11-18',
      time: '14:01',
      payee: 'ฮิปโป เซอร์วิส เซ็นเตอร์',
    },
    knownBug: [], // fixed: make unlabelled memo + generic service/clothing words (050a re-test)
  },
  {
    id: 'real-redacted-r05',
    text: realR05,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'transport',
      amountSatang: 20000,
      date: '2026-11-19',
      time: '07:47',
    },
    knownBug: [], // BUG-014 fixed by OMX-050b (Rabbit / บางกอก สมาร์ทการ์ด → transport)
  },
  // ---- OMX-050a: K PLUS bill flow to a merchant is not `bills` (REDACTED text) ----
  {
    id: 'real-redacted-r03',
    text: realR03,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'food',
      amountSatang: 6000,
      date: '2026-11-18',
      time: '12:50',
      payee: 'ถุงเงิน (ก๋วยเตียวเรือธิดาสมุทร)',
    },
    knownBug: [],
  },
  {
    id: 'real-redacted-r10',
    text: realR10,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'other', // user: `donation` — not in the app yet (OMX-058); `other` = in-app fallback
      amountSatang: 3000,
      date: '2026-11-12',
      time: '17:06',
      payee: 'ถุงเงิน เติมบุญ (วัดกลางเกร็ด)',
    },
    knownBug: [],
  },
  // ---- OMX-049 AC11: every other real slip (REDACTED text).
  //      Categories user-confirmed 14 ธ.ค. 69 (r14 travel = not in app). payee omitted = OCR misreads
  //      the name (not a parser pick). knownBug = open defect. ----
  {
    id: 'real-redacted-r06',
    text: realR06,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'food', // user-confirmed 14 ธ.ค. 69 (FB-015)
      amountSatang: 5000,
      date: '2026-11-19',
      time: '12:50',
      payee: 'TrueMoney Shop (นัวสะเด็ด)',
    },
    knownBug: [
      'BUG-018 user-confirmed food (TrueMoney Shop ร้านอาหาร) — no rule, parser gives other',
    ],
  },
  {
    id: 'real-redacted-r07',
    text: realR07,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'other', // user-confirmed 14 ธ.ค. 69 (FB-015)
      amountSatang: 14000,
      date: '2026-11-19',
      time: '12:57',
      payee: '1โโธ(นาง วันวิสา sampong)',
    },
    knownBug: [],
  },
  {
    id: 'real-redacted-r08',
    text: realR08,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'transfer',
      amountSatang: 150000,
      date: '2026-11-16',
      time: '17:10',
      payee: null,
    },
    knownBug: [
      'OMX-039 own-account transfer → transfer (category other today); payee empty = pass (PO/user 24 พ.ย. 69)',
    ],
  },
  {
    id: 'real-redacted-r09',
    text: realR09,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'food', // user-confirmed 14 ธ.ค. 69 (FB-015)
      amountSatang: 22500,
      date: '2026-11-12',
      time: '16:37',
    },
    knownBug: ['BUG-018 user-confirmed food (มณี SHOP) — no rule, parser gives other'],
  },
  {
    id: 'real-redacted-r11',
    text: realR11,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'other', // user-confirmed 14 ธ.ค. 69 (FB-015)
      amountSatang: 3000,
      date: '2026-11-07',
      time: '16:24',
      payee: 'KSHER_SIAM PARAGON ONLINE',
    },
    knownBug: ['BUG-017 user-confirmed other — parser gives shopping (false positive)'],
  },
  {
    id: 'real-redacted-r12',
    text: realR12,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'shopping',
      amountSatang: 30000,
      date: '2026-11-05',
      time: '16:10',
      payee: 'AMELIA HOME',
    },
    knownBug: [], // fixed: make unlabelled memo + generic service/clothing words (050a re-test)
  },
  {
    id: 'real-redacted-r13',
    text: realR13,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'other', // user-confirmed 14 ธ.ค. 69 (FB-015)
      amountSatang: 10000,
      date: '2026-11-05',
      time: '12:41',
      payee: 'เติมเงิน G-Wallet',
    },
    knownBug: [],
  },
  {
    id: 'real-redacted-r14',
    text: realR14,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      // category: user-confirmed `travel` — not an app category yet (OMX-058) → not asserted
      amountSatang: 32100,
      date: '2026-11-03',
      time: '23:04',
      payee: 'วิสาหกิจชุมชนท่องเที่ยว',
    },
    knownBug: ['BUG-012 / OMX-055 amount split across lines (stays empty)'],
  },
  {
    id: 'real-redacted-r15',
    text: realR15,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'food',
      amountSatang: 8500,
      date: '2026-11-03',
      time: '19:03',
    },
    knownBug: ["OCR 'ลูกช์แปลา' — shop name unreadable → food not detected (re-OCR, S3)"],
  },
  {
    id: 'real-redacted-r16',
    text: realR16,
    today: REAL_TODAY,
    expected: {
      type: 'expense',
      category: 'transport',
      amountSatang: 20000,
      date: '2026-11-01',
      time: '15:09',
    },
    knownBug: [],
  },
];
