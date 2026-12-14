/**
 * OMX-050a re-test (BUG-017 / BUG-018) — GENERIC rules only (PO: no per-shop keywords):
 *  1. make by KBank prints the user's memo as an unlabelled line at the bottom → read it as memo
 *     (category signal + Review note).
 *  2. generic service / clothing words in a memo or name → housing / shopping.
 *  3. broad venue names (malls) → Medium, highlighted for review — never a confident High.
 * Synthetic text with fake names; real slips from REDACTED OCR text (fake names).
 */
import { categorize } from './categorize';
import { extractTrailingMemo } from './arrowPayee';
import { categoryNeedsCheck } from './needsReview';
import { toColumnLines } from './normalize';
import { parseSlip } from './parseSlip';

const TODAY = '2026-11-23';
const exp = (over: Partial<Parameters<typeof categorize>[0]>) =>
  categorize({ type: 'expense', isSalary: false, payee: null, memo: null, text: '', ...over });

/** make by KBank layout, synthetic: memo is the last line, after the reference codes. */
const makeSlip = (payee: string, tail: string[]) =>
  [
    '๐      —       ๐',
    'ชำระเงินสำเร็จ                      nae',
    '05 พ.ย. 2569 16:10',
    '619 ทดลองชัยต',
    'XXX-X-X1234-X',
    `${payee}                "0 °°`,
    'XXX=X-XXXXXX9999-X',
    'จำนวน',
    '300.00 บาท',
    'ค่าธรรมเนียม                                        [ๆพ',
    '0.00 บาท                                        สแกนเพื่อตรวจสอบ',
    'เลขที่รายการ: 046300000abcdefghijk',
    'รหัสร้านค้า: KB000011112222',
    ...tail,
  ].join('\n');

describe('make by KBank unlabelled memo (bottom line)', () => {
  it('reads the line after the reference codes as memo (right-column junk dropped)', () => {
    expect(
      extractTrailingMemo(toColumnLines(makeSlip('ร้านทดสอบ', ['ล้างแอร์                ก  A']))),
    ).toBe('ล้างแอร์');
    expect(
      extractTrailingMemo(toColumnLines(makeSlip('ร้านทดสอบ', ['ณ๑', 'ค่ากางเกง        ก  A']))),
    ).toBe('ค่ากางเกง');
  });

  it('no memo line → null; junk only → null', () => {
    expect(extractTrailingMemo(toColumnLines(makeSlip('ร้านทดสอบ', [])))).toBeNull();
    expect(extractTrailingMemo(toColumnLines(makeSlip('ร้านทดสอบ', ['aA'])))).toBeNull();
  });

  it('only on the make layout ("สแกนเพื่อตรวจสอบ"): a footer/disclaimer elsewhere is not a memo', () => {
    const other =
      'โอนเงินสำเร็จ\nจำนวนเงิน 100.00 บาท\nเลขที่รายการ 0123456789\nสลิปทดสอบสังเคราะห์ ไม่ใช่เอกสารจริง';
    expect(extractTrailingMemo(toColumnLines(other))).toBeNull();
  });

  it('not when amount/fee/date labels follow the reference (e.g. Krungthai layout)', () => {
    const t = 'สแกนเพื่อตรวจสอบ\nรหัสอ้างอิง Aedb3a2e7494e17de\nน.ส. ทดลอง ต\nจำนวนเงิน 100.00 บาท';
    expect(extractTrailingMemo(toColumnLines(t))).toBeNull();
  });

  it('parseSlip: memo shown as note and used for the category (payee has no keyword)', () => {
    const r = parseSlip(makeSlip('ร้านทดสอบเซอร์วิส', ['ล้างแอร์                ก  A']), TODAY);
    expect(r.note).toBe('ล้างแอร์');
    expect(r.categoryId).toBe('housing');
    expect(r.categoryResult.field).toBe('memo');
  });
});

describe('generic service / clothing words', () => {
  it.each(['ล้างแอร์', 'ซ่อมแอร์', 'ช่างแอร์', 'ติดตั้งแอร์', 'ซ่อมบ้าน', 'ช่างประปา', 'ช่างไฟ'])(
    '%s → housing',
    (w) => expect(exp({ memo: w }).category).toBe('housing'),
  );
  it.each(['ค่ากางเกง', 'เสื้อยืด', 'รองเท้าผ้าใบ'])('%s → shopping', (w) =>
    expect(exp({ memo: w }).category).toBe('shopping'),
  );
  it.each([
    ['Airport Rail Link', 'transport'],
    ['แอร์พอร์ต ทดสอบ', 'other'],
    ['ร้านซ่อมรถทดสอบ', 'other'],
    ['เสือป่า ทดสอบ', 'other'],
    ['ค่าแรงแม่บ้าน', 'other'],
  ])('negative: %s → %s', (w, want) => expect(exp({ memo: w }).category).toBe(want));
});

describe('broad venue (mall) names → Medium + highlighted (BUG-017)', () => {
  it.each(['KSHER_SIAM PARAGON ONLINE', 'Central ทดสอบ', 'The Mall ทดสอบ', 'Robinson ทดสอบ'])(
    '%s → shopping Medium, needs review',
    (payee) => {
      const c = exp({ payee, text: payee });
      expect(c).toMatchObject({ category: 'shopping', confidence: 'medium', field: 'payee' });
      expect(categoryNeedsCheck({ categoryResult: c })).toBe(true);
    },
  );

  it('a specific keyword beats the venue (Café Amazon at a mall stays food High)', () => {
    expect(exp({ payee: 'Cafe Amazon สาขา Central ทดสอบ' })).toMatchObject({
      category: 'food',
      confidence: 'high',
    });
  });

  it('specific shopping brands stay High (Shopee, Uniqlo)', () => {
    expect(exp({ payee: 'Shopee (Thailand)' }).confidence).toBe('high');
    expect(exp({ payee: 'Uniqlo ทดสอบ' }).confidence).toBe('high');
  });
});

const REDACTED = import.meta.glob<string>('/tests/fixtures/real-slips/redacted/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const real = (id: string) =>
  parseSlip(REDACTED[`/tests/fixtures/real-slips/redacted/${id}.txt`]!, TODAY);

describe('real make slips (redacted)', () => {
  it.each([
    ['r04', 'ล้างแอร์'],
    ['r08', 'เดือนตุลา'],
    ['r12', 'ค่ากางเกง'],
    ['r14', 'โกรกอีดก'],
  ])('%s memo = %s', (id, memo) => expect(real(id).note).toBe(memo));

  it.each(['r01', 'r05', 'r07', 'r11', 'r15'])('%s has no memo invented', (id) =>
    expect(real(id).note).toBeNull(),
  );

  it('r04 ล้างแอร์ → housing, r12 ค่ากางเกง → shopping (user-confirmed)', () => {
    expect(real('r04').categoryId).toBe('housing');
    expect(real('r12').categoryId).toBe('shopping');
  });

  it('r11 mall gateway → highlighted for review (not a silent High)', () => {
    const r = real('r11');
    expect(r.categoryResult.confidence).toBe('medium');
    expect(categoryNeedsCheck(r)).toBe(true);
  });
});
