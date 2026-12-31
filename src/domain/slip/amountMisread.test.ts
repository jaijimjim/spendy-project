/** BUG-048: a misread amount must be right or flagged, never silently wrong. Synthetic text only. */
import { describe, expect, it } from 'vitest';
import { locateAmount } from './amount';
import { findAmountRegion, type OcrLine } from './amountRegion';
import { parseSlip } from './parseSlip';

const TODAY = '2026-12-31';
const slip = (...amount: string[]) =>
  [
    'โอนเงินสำเร็จ',
    '13 พ.ย. 69 14:35 น.',
    'นาย ทดสอบ ก',
    'XXX-X-X1111-X',
    ...amount,
    'ค่าธรรมเนียม             [ต 1',
    '0.00 บาท',
  ].join('\n');
const read = (text: string, reread?: string) => {
  const p = parseSlip(text, TODAY, reread);
  return { satang: p.amountSatang, warned: p.flags.amountFallback || p.flags.noAmount };
};

describe('BUG-048 A: junk beside the label', () => {
  it('does not beat an amount with decimals on a later line', () => {
    expect(read(slip('จํานวน        [EE 5]', 'เฟ a of พ', '120.00   mk'))).toEqual({
      satang: 12000,
      warned: true,
    });
    expect(read(slip('จํานวน        [ต] 12', '120.00     pe ร', '๑    บาท')).satang).toBe(12000);
  });
  it('keeps a whole number beside the label when only the fee follows', () => {
    expect(read(slip('ยอดโอน 120'))).toEqual({ satang: 12000, warned: false });
  });
  it('keeps a labelled whole amount with a currency', () => {
    expect(read(slip('จำนวนเงิน 100 บาท', '99.50'))).toEqual({ satang: 10000, warned: false });
  });
  it('a lone "๑ บาท" above the decimals is a split "บาท", not 1.00', () => {
    expect(read(slip('จํานวน       เท', '๑     บาท      eg', '30.00       Tr'))).toEqual({
      satang: 3000,
      warned: true,
    });
  });
  it('a real "5 บาท" with no decimals below is still read', () => {
    expect(read(slip('จำนวน', '5 บาท')).satang).toBe(500);
  });
});

describe('BUG-048 B: extra digit in front of the amount', () => {
  it('warns on 1,000 or more without a comma', () => {
    expect(read(slip('จํานวน', '9120.00 บาท   Tl rip 2'))).toEqual({
      satang: 912000,
      warned: true,
    });
  });
  it('does not warn when the comma is there', () => {
    expect(read(slip('จํานวน', '9,120.00 บาท'))).toEqual({ satang: 912000, warned: false });
  });
  it('second read agrees → no new warning', () => {
    expect(read(slip('จำนวน', '120.00 บาท'), '120.00.')).toEqual({ satang: 12000, warned: false });
    expect(read(slip('จำนวน', '16 บาท'), '16')).toEqual({ satang: 1600, warned: false });
  });
  it('second read differs → its clean value, always with a warning', () => {
    expect(read(slip('จำนวน', '9120.00 บาท'), '120.00')).toEqual({ satang: 12000, warned: true });
    expect(read(slip('จำนวน', '920.00 บาท'), '120.00')).toEqual({ satang: 12000, warned: true });
  });
  it('second read is unusable → first value with a warning', () => {
    for (const bad of ['', 'mk', '12000', '1 20.00 3.00'])
      expect(read(slip('จำนวน', '120.00 บาท'), bad)).toEqual({ satang: 12000, warned: true });
  });
});

describe('BUG-048 C: amount line lost', () => {
  it('stays empty without a second read, never takes the fee', () => {
    expect(read(slip('จํานวน'))).toEqual({ satang: null, warned: true });
  });
  it('uses the second read with a warning', () => {
    expect(read(slip('จํานวน'), '120.00 บาท')).toEqual({ satang: 12000, warned: true });
    expect(read(slip('จํานวน'), 'mk 5')).toEqual({ satang: null, warned: true });
  });
});

/** Words laid out left to right, 10 px per character, one line every 50 px. */
const layout = (lines: string[]): OcrLine[] =>
  lines.map((text, i) => ({
    text,
    words: [...text.matchAll(/\S+/g)].map((m) => ({
      text: m[0],
      x0: m.index * 10,
      x1: (m.index + m[0].length) * 10,
      y0: i * 50,
      y1: i * 50 + 30,
    })),
  }));

describe('BUG-048 region for the second read', () => {
  it('is the word of the amount only, without QR noise on the right', () => {
    const lines = layout(slip('จำนวน', '120.00 บาท      Tl rip 2').split('\n'));
    expect(findAmountRegion(lines, 1000)).toEqual({
      kind: 'word',
      x0: 0,
      x1: 60,
      y0: 250,
      y1: 280,
    });
  });
  it('covers an amount split into words', () => {
    const r = findAmountRegion(layout(slip('จำนวน 1 200.00 บาท').split('\n')), 1000);
    expect(r).toMatchObject({ kind: 'word', x0: 60, x1: 140 });
  });
  it('is the gap between label and fee when the amount line is lost', () => {
    const r = findAmountRegion(layout(slip('จํานวน').split('\n')), 1000);
    expect(r).toMatchObject({ kind: 'gap', x0: 0, x1: 500, y0: 230, y1: 250 });
  });
  it('is null when there is nothing to look at', () => {
    expect(findAmountRegion([], 1000)).toBeNull();
    expect(findAmountRegion(layout(['สวัสดี', 'hello']), 1000)).toBeNull();
  });
});

it('reports where the amount was found', () => {
  expect(locateAmount(['จำนวน', '120.00 บาท'], false).at).toEqual({ line: 1, raw: '120.00' });
});
