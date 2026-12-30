/** OMX-058 AC4: donation / travel keywords — table-driven positives and ≥ 10 negatives. */
import { describe, expect, it } from 'vitest';
import { categorize, type CategorizeInput } from './categorize';
import { containsAnchoredKeyword } from './keywords';
import { parseSlip } from './parseSlip';
import { CATEGORY_RULES } from './categories.rules';
import { FUZZY_MIN_LENGTH, fold, keywordLength } from './keywords';

const expense = (p: Partial<CategorizeInput>): CategorizeInput => ({
  type: 'expense',
  isSalary: false,
  payee: null,
  memo: null,
  text: '',
  ...p,
});

describe('OMX-058 AC4 — donation', () => {
  it.each([
    ['payee', 'ถุงเงิน เติมบุญ (วัดกลางเกร็ด)'],
    ['payee', 'วัดพระศรีมหาธาตุ'],
    ['payee', 'มูลนิธิเพื่อเด็กพิการ'],
    ['payee', 'มูลนิธิ ร่วมกตัญญู'],
    ['memo', 'ทำบุญวันเกิด'],
    ['memo', 'บริจาคน้ำท่วม'],
    ['payee', 'Thai Red Cross Foundation'],
    ['memo', 'Donation'],
    ['payee', 'เติมบุญ ออนไลน์'],
    ['memo', 'ร่วมทำบุญ (วัดป่า)'],
  ] as const)('%s "%s" → donation', (field, value) => {
    expect(categorize(expense({ [field]: value })).category).toBe('donation');
  });

  it('fuzzy (OMX-050b round 1) covers บ→ป but not ด↔ต or a dropped vowel', () => {
    expect(categorize(expense({ payee: 'ถุงเงิน เดิมปุญ' })).category).not.toBe('donation');
    expect(categorize(expense({ memo: 'ทำปุญ' })).category).toBe('donation');
    expect(categorize(expense({ payee: 'มูลนิธ' })).category).not.toBe('donation');
  });
});

describe('OMX-058 AC4 — travel', () => {
  it.each([
    ['payee', 'วิสาหกิจชุมชนท่องเที่ยว'],
    ['payee', 'บริษัท ทัวร์ไทย จำกัด'],
    ['payee', 'Siam Tour Co., Ltd.'],
    ['payee', 'โรงแรมริมน้ำ'],
    ['payee', 'Riverside Hotel'],
    ['payee', 'บ้านสวนรีสอร์ท'],
    ['payee', 'Koh Chang Resort'],
    ['payee', 'AGODA COMPANY PTE. LTD.'],
    ['memo', 'จองผ่าน Booking.com'],
    ['memo', 'ค่าที่พัก 2 คืน'],
    ['memo', 'เที่ยวท่องเทียวเชียงใหม่'],
  ] as const)('%s "%s" → travel', (field, value) => {
    expect(categorize(expense({ [field]: value })).category).toBe('travel');
  });
});

describe('OMX-058 AC4 — negatives (no false donation / travel)', () => {
  it.each([
    // "วัด" = to measure, or inside another word / an address
    ['memo', 'ค่าวัดผล', 'other'],
    ['memo', 'วัดผลสอบ', 'other'],
    ['memo', 'วัดขนาดเสื้อ', 'shopping'],
    ['memo', 'วัดสายตา', 'other'],
    ['payee', 'ร้านข้าวมันไก่ ถนนวัดเกตุ', 'food'],
    ['payee', 'ก๋วยเตี๋ยว ซ.วัดใหม่', 'food'],
    ['payee', 'ร้านป้าแดง ซอยวัดดอน', 'other'],
    // a hotel restaurant is food: the longer food keyword wins inside the field (§4)
    ['payee', 'ร้านอาหารในโรงแรมแม่น้ำ', 'food'],
    ['payee', 'Starbucks Hotel Lobby', 'food'],
    // English words that merely contain the keyword
    ['payee', 'TOURNAMENT ARENA', 'other'],
    ['payee', 'HOTELIER SUPPLY CO', 'other'],
    ['payee', 'FOUNDATIONS BOOKSTORE', 'other'],
    // "Booking" alone is not the hotel site "Booking.com"
    ['payee', 'Booking Engine Co', 'other'],
  ] as const)('%s "%s" → %s', (field, value, expected) => {
    expect(categorize(expense({ [field]: value })).category).toBe(expected);
  });

  it('the temple word is ignored in the whole slip text (addresses), only payee/memo', () => {
    const text = 'โอนเงินสำเร็จ\nที่อยู่ 12 ซ. วัดดอน\nจำนวน 50.00 บาท';
    expect(categorize(expense({ text })).category).not.toBe('donation');
  });
});

describe('BUG-039 — High-confidence false positives (synthetic slips)', () => {
  const slip = (payee: string, memo = '') =>
    parseSlip(
      `โอนเงินสำเร็จ\n13 พ.ย. 69 10:00 น.\nไปยัง\n${payee}\nจำนวน: 120.00 บาท${memo && `\nบันทึกช่วยจำ: ${memo}`}`,
      '2026-11-13',
    );

  it.each([
    // a person whose name or surname starts with "วัด"
    ['นาง สมศรี วัดแก้ว', 'transfer'],
    ['น.ส. ทดสอบ วัดทอง', 'transfer'],
    ['นาย วัดทดสอบ ทดสอบ', 'transfer'],
    ['นางสาวทดสอบ วัดเงิน', 'transfer'],
    // "ทัวร์" / "ที่พัก" inside a longer word
    ['ค่าสมัครทัวร์นาเมนต์ ROV', 'other'],
    ['ทัวร์นาเมนต์เกม', 'entertainment'],
    ['ร้านที่พักใจ', 'other'],
    ['สวนที่พักผ่อน', 'other'],
    // a hotel's dining room is food
    ['ห้องอาหาร โรงแรมทดสอบ', 'food'],
  ])('payee "%s" → %s', (payee, category) => {
    expect(slip(payee).categoryId).toBe(category);
  });

  it.each([
    ['ค่าที่พักใจ', 'other'],
    ['ทัวร์ นาเมนต์', 'other'],
  ])('memo "%s" → %s', (memo, category) => {
    expect(categorize(expense({ memo })).category).toBe(category);
  });

  it.each([
    ['payee', 'วัดนางชี', 'donation'],
    ['payee', 'วัดทอง', 'donation'],
    ['payee', 'ทัวร์นาวาไทย', 'travel'],
    ['memo', 'ที่พักใจกลางเมือง', 'travel'],
    ['memo', 'ที่พัก ทัวร์นาเมนต์', 'travel'],
    ['payee', 'โรงแรมทดสอบ', 'travel'],
  ] as const)('still matches: %s "%s" → %s', (field, value, category) => {
    expect(categorize(expense({ [field]: value })).category).toBe(category);
  });

  it('a donation memo still decides when the payee is a person', () => {
    const r = categorize(expense({ payee: 'นาง สมศรี วัดแก้ว', memo: 'ทำบุญ' }));
    expect(r.category).toBe('donation');
  });
});

describe('containsAnchoredKeyword', () => {
  it.each([
    ['วัดกลาง', true],
    ['(วัดกลาง)', true],
    ['ถุงเงิน วัดกลาง', true],
    ['วัด กลาง', true],
    ['ถนนวัดเกตุ', false],
    ['วัดผล', false],
    ['วัด ผล', false],
    ['ซ.วัดใหม่', false],
  ])('"%s" → %s', (text, ok) => {
    expect(containsAnchoredKeyword(text, 'วัด', ['ผล'])).toBe(ok);
  });
});

describe('rules data (AC4/R6)', () => {
  it('every fuzzy keyword is also a keyword and folds to ≥ 5 characters', () => {
    for (const rule of CATEGORY_RULES.filter((r) => ['donation', 'travel'].includes(r.category)))
      for (const k of rule.fuzzy ?? []) {
        expect(rule.keywords, k).toContain(k);
        expect(keywordLength(fold(k)), k).toBeGreaterThanOrEqual(FUZZY_MIN_LENGTH);
      }
  });
});
