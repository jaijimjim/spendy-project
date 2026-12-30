/**
 * BUG-040 — a count ("จำนวนสลากฯ 3 ใบ") is never the amount, and an amount we are not sure of is
 * highlighted, never silent. Synthetic text modelled on a PaoTang lottery slip — no real data.
 */
import { describe, expect, it } from 'vitest';
import { extractAmount } from './amount';
import { normalizeText, toLines } from './normalize';
import { parseSlip } from './parseSlip';

const amount = (s: string) => extractAmount(toLines(normalizeText(s)), false);

const LOTTERY = `ชําระเงินสําเร็จ
ชําระเงินให้ ร้านสลากทดสอบ
งวดวันที่ 16 พ.ย. 2569
จํานวนสลากฯ 3ใบ
ยอดชําระทั้งหมด 240 บาท
วันที่ทํารายการ 12 พ.ย. 2569`;

describe('BUG-040 — counts are not amounts', () => {
  it('lottery slip: the amount paid, not the number of tickets', () => {
    const r = parseSlip(LOTTERY, '2026-11-13');
    expect(r.amountSatang).toBe(24000);
    expect(r.flags.amountFallback).toBe(false);
  });

  it.each(['3 ใบ', '3ใบ', '3 ฉบับ', '3 ชิ้น', '3 รายการ', '๓ ใบ', '3 items', '3.00 ใบ'])(
    '"จำนวน %s" is skipped for the labelled amount below',
    (count) => {
      expect(amount(`จำนวน ${count}\nยอดชำระ 240.00 บาท`)).toEqual({
        satang: 24000,
        source: 'label',
      });
    },
  );

  it('a count alone gives no amount', () => {
    expect(amount('จำนวนสลากฯ 3 ใบ').satang).toBeNull();
    expect(amount('จำนวน\n3 ใบ').satang).toBeNull();
    expect(amount('ยอดชำระ 3 รายการ').satang).toBeNull();
  });

  it('a count and the amount on one line: the amount', () => {
    expect(amount('ยอดชำระ 3 รายการ 240.00 บาท')).toEqual({ satang: 24000, source: 'label' });
  });

  it('the unit price under a count is not taken as a sure amount', () => {
    expect(amount('จำนวนสลากฯ 3 ใบ\nราคาใบละ 80 บาท\nยอดชำระทั้งหมด 240 บาท')).toEqual({
      satang: 24000,
      source: 'label',
    });
    expect(amount('จำนวนสลากฯ 3 ใบ\nราคาใบละ 80 บาท').source).toBe('fallback');
  });

  it('the unit lost or misread by OCR: the labelled amount wins; alone it is highlighted', () => {
    for (const count of [
      'จำนวนสลากฯ 3',
      'จำนวนสลากฯ 3 lu',
      'จำนวน 3',
      'จำนวน\n3',
      'จำนวน (ใบ) 3',
    ]) {
      expect(amount(`${count}\nยอดชำระทั้งหมด 240 บาท`), count).toEqual({
        satang: 24000,
        source: 'label',
      });
      expect(amount(`${count}\n240 บาท`).source, count).not.toBe('none');
      expect(amount(count).source, count).toBe('fallback');
    }
  });

  it('real amounts next to words that only start like a unit are kept', () => {
    expect(amount('จำนวน 240.00 ใบเสร็จ')).toEqual({ satang: 24000, source: 'label' });
    expect(amount('จำนวน: 13.00 บาท')).toEqual({ satang: 1300, source: 'label' });
    expect(amount('จำนวน 1,200 บาท')).toEqual({ satang: 120000, source: 'label' });
    expect(amount('จำนวนเงิน 120')).toEqual({ satang: 12000, source: 'label' });
  });
});
