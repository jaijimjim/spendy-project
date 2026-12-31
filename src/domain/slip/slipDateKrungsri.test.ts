/** BUG-041: a Krungsri header misread by OCR must never give a wrong date silently. Synthetic text. */
import { describe, expect, it } from 'vitest';
import { parseSlip } from './parseSlip';

const slip = (dateLine: string, ref = 'KSA00000000000000001') =>
  ['โอนเงินสําเร็จ', dateLine, 'TEST SENDER', 'นาย ทดสอบ ระบบ', '1,234.00 THB', '0.00 THB', ref].join(
    '\n',
  );
const parse = (text: string) => parseSlip(text, '2026-12-31');

describe('BUG-041 — Krungsri date', () => {
  it.each(['1 ว07ธค.2569 10:11:12', '1 ว 07ธค.2569 10:11:12', 'BAM 7 ธ.ค. 2569 10:11:12'])(
    'flags the date in "%s" for checking',
    (line) => {
      const r = parse(slip(line));
      expect(r.flags.dateUnsure).toBe(true);
      expect(r.confidence).not.toBe('high');
    },
  );

  it('flags a day glued to a letter even without the Krungsri reference', () => {
    expect(parse(slip('ว07ธค.2569 10:11:12', '')).flags.dateUnsure).toBe(true);
  });

  it('warns "no date" when the day cannot be read at all', () => {
    expect(parse(slip('1 ว107ธ.ค.2569 10:11:12')).flags.noDate).toBe(true);
  });

  it.each(['17 ธ.ค. 2569 10:11:12', 'วันที่17 ธ.ค. 2569', 'วันที่ทำรายการ 17 ธ.ค. 2569'])(
    'reads "%s" without a warning',
    (line) => {
      const r = parse(slip(line));
      expect(r.date).toBe('2026-12-17');
      expect(r.flags).toMatchObject({ noDate: false, dateUnsure: false });
    },
  );
});
