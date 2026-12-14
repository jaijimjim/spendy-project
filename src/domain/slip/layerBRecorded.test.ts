/**
 * Layer B — recorded real-OCR text of the synthetic slips (27 original + 4 arrow-layout, Sprint 2) (OMX-051 AC2–AC4, OMX-049 AC7).
 *
 * `tests/fixtures/slips/benchmark-results.json` keeps the raw Tesseract text that the real-OCR
 * benchmark (`tests/e2e/benchmark.real-ocr.spec.ts`) read from each image. Re-parsing it here lets
 * every CI run check the parser against Layer B without a browser:
 *  - type / category / date must stay 100% and amount ≥ 26/27 (b16 = BUG-007) — regression gate
 *  - payee exact-match % and CER are REPORTED; the ratchet only blocks a drop below BASELINE
 * Expected values come from `tests/fixtures/slips/expected.json` (fake names only).
 */
import { parseSlip } from './parseSlip';
import { payeeCer, payeeMatches, payeeReport } from './payeeMetrics';
import bench from '../../../tests/fixtures/slips/benchmark-results.json';
import expectedFile from '../../../tests/fixtures/slips/expected.json';

interface Expected {
  type: string;
  category: string;
  amountSatang: number | null;
  date: string | null;
  payee: string | null;
}

const IMAGES = expectedFile.images as Record<string, { expected: Expected }>;
const TODAY = expectedFile.today;

/**
 * Payee ratchet: OMX-051 AC3 baseline 17 on the original 27 + each Sprint 2 arrow template whose
 * payee is read correctly (b19, d25, b21). b20 misses only because OCR reads "ไก่ย่าง" as "ไก่ข่าง".
 */
const BASELINE_PAYEE = 20;
/** Arrow-layout templates added in Sprint 2 (OMX-049 AC7, OMX-050a AC7, OMX-050b AC6). */
const ARROW = [
  'b19-arrow-transfer-person.png',
  'd25-b19-arrow-degraded.jpg',
  'b21-arrow-marketplace-wallet.png',
];

const rows = bench.rows.map((row) => {
  const e = IMAGES[row.file]!.expected;
  const r = parseSlip(row.rawText, TODAY);
  return { file: row.file, e, r };
});

describe('Layer B recorded OCR text (31 synthetic slips)', () => {
  it('has an expected payee for every image', () => {
    expect(rows).toHaveLength(31);
    for (const { e } of rows) expect(e.payee, 'payee').toBeDefined();
  });

  it('arrow-layout templates: payee read under the arrow (OMX-049 AC7, 050b AC6)', () => {
    for (const f of ARROW) {
      const x = rows.find((r) => r.file === f)!;
      expect(payeeMatches(x.r.payee, x.e.payee), `${f}: ${x.r.payee}`).toBe(true);
      expect(x.r.payeeSource, f).toBe('arrow');
    }
  });

  it('restaurant bill template b20: "…FOOD" biller beats "จ่ายบิล" (OMX-050a AC7)', () => {
    const x = rows.find((r) => r.file === 'b20-arrow-bill-restaurant-food.png')!;
    expect(x.r.categoryId).toBe('food');
    expect(x.r.payeeExtra).toBe('TESTGRILL FOOD');
  });

  it('marketplace e-wallet template b21 → shopping via Lazada keywords (OMX-050b AC6)', () => {
    const x = rows.find((r) => r.file === 'b21-arrow-marketplace-wallet.png')!;
    expect(x.r.categoryId).toBe('shopping');
  });

  it('keeps type / category / date at 100% and amount ≥ 30/31 (b16 = BUG-007)', () => {
    const miss = (k: 'type' | 'category' | 'date' | 'amount') =>
      rows
        .filter(({ e, r }) =>
          k === 'type'
            ? r.type !== e.type
            : k === 'category'
              ? r.categoryId !== e.category
              : k === 'date'
                ? r.date !== e.date // as the benchmark: the date input (today fallback counts)
                : r.amountSatang !== e.amountSatang,
        )
        .map((x) => x.file);
    expect(miss('type')).toEqual([]);
    expect(miss('category')).toEqual([]);
    expect(miss('date')).toEqual([]);
    expect(miss('amount').length).toBeLessThanOrEqual(1);
  });

  it('reports payee exact-match / CER and holds the payee ratchet', () => {
    const report = payeeReport(rows.map(({ e, r }) => ({ actual: r.payee, expected: e.payee })));
    console.table(
      rows.map(({ file, e, r }) => ({
        file,
        payee: payeeMatches(r.payee, e.payee) ? '✓' : '✗',
        cer: e.payee === null ? '—' : Math.round(payeeCer(r.payee, e.payee) * 100) / 100,
        got: r.payee ?? '∅',
      })),
    );
    console.log(`[layer-b payee] ${JSON.stringify(report)}`);
    expect(report.exact).toBeGreaterThanOrEqual(BASELINE_PAYEE);
  });
});
