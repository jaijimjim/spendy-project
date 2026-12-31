/**
 * Amount extraction (OMX-007). Returns integer satang or null.
 *
 * Strategy:
 * 1. Salary slips: first matching net-pay label in fixed order; never gross pay.
 * 2. Transfer slips: number on the same line after an amount label, else on the next line.
 *    Counts ("3 ใบ") are never amounts, and a bare "จำนวน" is only trusted with a money format
 *    (BUG-040): otherwise a later, more specific label wins, or the value is reported as 'fallback'.
 * 3. Fallback (no label found — OCR often mangles Thai labels): a money-looking token
 *    (two decimals or followed by บาท/THB/฿) on a non-excluded line. Fallback results are
 *    reported with source 'fallback' so Review highlights the field.
 */
import { containsKeyword } from './keywords';
import { hasThai, normalizeText } from './normalize';
import { findDates } from './slipDate';

export const AMOUNT_LABELS = ['จำนวนเงิน', 'ยอดชำระ', 'ยอดโอน', 'จำนวน', 'Amount'] as const;
export const NET_PAY_LABELS = [
  'เงินได้สุทธิ',
  'รับสุทธิ',
  'ยอดสุทธิ',
  'Net Pay',
  'Net Income',
  'Net Salary',
] as const;

/** Lines whose numbers must never be used as the amount (AC3). */
const EXCLUDED_LINE =
  /ค่าธรรมเนียม|คงเหลือ|เลขที่รายการ|เลขที่อ้างอิง|รหัสอ้างอิง|รหัสรายการ|(?<![A-Za-z])(fee|balance|ref|reference|transaction id)(?![A-Za-z])/i;
const GROSS_LINE = /รายได้รวม|รวมรายได้|gross|total income|รายการหัก|รวมรายการหัก|deduction/i;

export function isExcludedLine(line: string): boolean {
  return EXCLUDED_LINE.test(line);
}

const OCR_DIGIT = '[0-9OoIl|]';
/** Candidate numeric tokens incl. OCR look-alikes; validated by parseAmountToken. */
const TOKEN_RE = new RegExp(
  `${OCR_DIGIT}{1,3}(?:[ ,]${OCR_DIGIT}{3})+(?:\\.${OCR_DIGIT}{1,3})?|${OCR_DIGIT}+(?:[.,]${OCR_DIGIT}{1,3})?`,
  'g',
);

/**
 * Parse one numeric token into satang. Handles thousands separators (comma or a single space),
 * OCR confusions O→0 and l/I/|→1. Rejects 3 decimals and European "1.250,00".
 */
export function parseAmountToken(raw: string): number | null {
  let s = raw.trim();
  if (!/[0-9]/.test(s)) return null; // pure letters like "OO" are not numbers
  s = s.replace(/[Oo]/g, '0').replace(/[Il|]/g, '1');
  if (/^\d{1,3}( \d{3})+(\.\d+)?$/.test(s)) s = s.replace(/ /g, '');
  if (/ /.test(s)) return null;
  if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(s)) s = s.replace(/,/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null;
  // 10+ digit runs without separators are account/reference numbers, not amounts.
  if (/^\d{10,}$/.test(s)) return null;
  const [i = '0', d = ''] = s.split('.');
  const satang = Number(i) * 100 + Number(d.padEnd(2, '0'));
  return Number.isSafeInteger(satang) ? satang : null;
}

interface Token {
  raw: string;
  value: number | null;
  index: number;
  hasCurrency: boolean;
  hasTwoDecimals: boolean;
  /** right after a "." — the tail of an amount split by OCR (".00 บาท"), never an amount itself */
  afterDot: boolean;
}

/**
 * OMX-053 AC3: "บาท" as Tesseract reads it on make by KBank slips ("vn", "um", "vm", "unm").
 * Counted as currency only right after a number and as a whole word (conservative).
 */
const BAHT_OCR = '(?:vn|um|vm|unm)(?![A-Za-z])';
const CURRENCY_AFTER = new RegExp(`^\\s*(?:฿|THB|บาท|บ\\.|${BAHT_OCR})`, 'i');

/**
 * BUG-040: units that make the number before them a count, e.g. "จำนวนสลากฯ 3 ใบ". Not "ใบเสร็จ",
 * "ใบกำกับ", "ใบแจ้ง" (documents), which can follow a real amount.
 */
const COUNT_AFTER =
  /^\s*(?:ใบ(?!เสร็จ|กำกับ|แจ้ง)|ฉบับ|ชิ้น|รายการ|ชุด|เล่ม|กล่อง|หน่วย|(?:tickets?|items?|pieces?|pcs|units?)(?![A-Za-z]))/i;

const CURRENCY_RE = /฿|THB|บาท|บ\./gi;

/** Extract numeric tokens from a line, skipping date/time/account fragments. */
export function tokensIn(line: string): Token[] {
  const cleaned = line.replace(CURRENCY_RE, (m) => ' '.repeat(m.length));
  const out: Token[] = [];
  for (const m of cleaned.matchAll(TOKEN_RE)) {
    const raw = m[0];
    if (!/[0-9]/.test(raw)) continue; // letters only (e.g. a lone "I") are not numbers
    const index = m.index ?? 0;
    const before = cleaned[index - 1] ?? ' ';
    const after = cleaned[index + raw.length] ?? ' ';
    // Part of a word (e.g. "Olivia", "K1") or of dates/times/account numbers.
    if (/[A-Za-z]/.test(before) || /[A-Za-z]/.test(after)) continue;
    if (/[:/\-xX*]/.test(before) || /[:/\-xX*]/.test(after)) continue;
    const trimmed = raw.replace(/[ ,]$/, '');
    if (COUNT_AFTER.test(line.slice(index + raw.length))) continue;
    const rest = line.slice(index + raw.length, index + raw.length + 8);
    const prev = line.slice(Math.max(0, index - 5), index);
    out.push({
      raw: trimmed,
      value: parseAmountToken(trimmed),
      index,
      hasCurrency: CURRENCY_AFTER.test(rest) || /(฿|THB)\s*$/i.test(prev),
      hasTwoDecimals: /[.]\S{2}$/.test(trimmed),
      afterDot: before === '.',
    });
  }
  return out;
}

export interface AmountResult {
  satang: number | null;
  source: 'label' | 'fallback' | 'none';
  /** A labelled value existed but was malformed (e.g. 3 decimals) — AC5: leave empty. */
  rejected?: boolean;
}

/** BUG-048: also where the value was read, so the engine can look at that spot again. */
export interface LocatedAmount extends AmountResult {
  at?: { line: number; raw: string };
}

export function firstLabelIndex(
  line: string,
  labels: readonly string[],
): { label: string; end: number } | null {
  for (const label of labels) {
    const m = new RegExp(
      [...label.replace(/\s+/g, '')]
        .map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('\\s*'),
      'i',
    ).exec(line);
    if (m && containsKeyword(line, label)) return { label, end: m.index + m[0].length };
  }
  return null;
}

/** Look for a value after `labelEnd` on line i, else on line i+1. */
function valueNear(lines: string[], i: number, labelEnd: number): LocatedAmount | null {
  const sameLine = tokensIn((lines[i] ?? '').slice(labelEnd));
  const candidates = sameLine.length
    ? sameLine
    : (() => {
        const next = lines[i + 1];
        if (next === undefined || isExcludedLine(next)) return [];
        return tokensIn(next);
      })();
  const first = candidates[0];
  if (!first) return null;
  if (first.value === null) return { satang: null, source: 'none', rejected: true };
  return {
    satang: first.value,
    source: 'label',
    at: { line: sameLine.length ? i : i + 1, raw: first.raw },
  };
}

/** A real amount candidate: positive, not a split fragment. */
const usable = (t: Token) => t.value !== null && t.value > 0 && !t.afterDot;
/** Money-like: 2 decimals or a currency next to it, or the number is the whole line ("120"). */
const moneyLike = (t: Token, line: string) =>
  t.hasTwoDecimals || t.hasCurrency || line.trim() === t.raw;

const LABEL_LOOKAHEAD = 3;

/** The one label that also names counts ("จำนวนสลากฯ", "จำนวนรายการ"). */
const COUNT_LABEL = 'จำนวน';

/**
 * BUG-048: slips print 1,000 and more with a comma, so "9120.00" is likely 120.00 with a digit that
 * OCR added in front (or a lost comma). Worth a look either way.
 */
const missingComma = (t: Token) => (t.value ?? 0) >= 100_000 && !t.raw.includes(',');

/** BUG-048: decimals that are money, not a clock time ("12.41 น.", "5 พ.ย. 2569 12.41"). */
function decimalAmounts(line: string): Token[] {
  if (findDates(line, hasThai(line)).length) return [];
  return tokensIn(line).filter(
    (t) => usable(t) && t.hasTwoDecimals && !/^\s*น/.test(line.slice(t.index + t.raw.length)),
  );
}

/** Amounts with decimals in the lines under a label, up to the fee/balance/ref line. */
function decimalsBelow(lines: string[], i: number): LocatedAmount | null {
  for (let k = i + 1; k <= i + LABEL_LOOKAHEAD && k < lines.length; k++) {
    if (isExcludedLine(lines[k]!)) return null;
    const t = decimalAmounts(lines[k]!)[0];
    if (t) return { satang: t.value, source: 'fallback', at: { line: k, raw: t.raw } };
  }
  return null;
}

/** "๑ บาท" at line start = OCR split of "… บาท", when the decimals are on the line next to it. */
const LONE_DIGIT_BAHT = /^\d\s*(บาท|฿)/;

/**
 * BUG-040: is the value of a "จำนวน" label surely money? Not when the label goes on into another
 * word ("จำนวนสลากฯ …") or the number has neither two decimals nor a currency ("จำนวน 3").
 */
function isSureAmount(label: string, afterLabel: string, value: Token): boolean {
  if (missingComma(value)) return false;
  if (label !== COUNT_LABEL) return true;
  return !/^[ก-๙]/.test(afterLabel) && (value.hasTwoDecimals || value.hasCurrency);
}

/**
 * OMX-053: value for a transfer-slip amount label. Same line first (as before); else the next
 * ≤ 3 lines, skipping lines without a money-like token (OCR junk such as "[ต1ขะ5ต]") instead of
 * taking their first digit; never crossing into an excluded (fee/balance/ref) line.
 * Within the chosen line a 2-decimal token beats a currency-marked one; two different 2-decimal
 * values there cannot be ranked → source 'fallback' so Review highlights the amount (AC4).
 */
function valueAfterLabel(
  lines: string[],
  i: number,
  { label, end }: { label: string; end: number },
): LocatedAmount | null {
  const afterLabel = (lines[i] ?? '').slice(end);
  const sourceOf = (t: Token) => (isSureAmount(label, afterLabel, t) ? 'label' : 'fallback');
  const sameLine = tokensIn(afterLabel);
  if (sameLine.length) {
    const first = sameLine[0]!;
    if (first.value === null) return { satang: null, source: 'none', rejected: true };
    // BUG-048: a bare number beside the label ("จำนวน   [EE 5]") loses to decimals below it
    const below = first.hasTwoDecimals || first.hasCurrency ? null : decimalsBelow(lines, i);
    return (
      below ?? {
        satang: first.value,
        source: sourceOf(first),
        at: { line: i, raw: first.raw },
      }
    );
  }
  for (let k = i + 1; k <= i + LABEL_LOOKAHEAD && k < lines.length; k++) {
    const line = lines[k]!;
    if (isExcludedLine(line)) return null;
    if (LONE_DIGIT_BAHT.test(line)) {
      const below = decimalsBelow(lines, k);
      if (below) return below;
    }
    const tokens = tokensIn(line);
    const money = tokens.filter((t) => moneyLike(t, line));
    if (!money.length) continue;
    // A malformed labelled value right under the label stays empty (OMX-007 AC5).
    if (k === i + 1 && money[0]!.value === null)
      return { satang: null, source: 'none', rejected: true };
    const ok = money.filter(usable);
    if (!ok.length) continue;
    const twoDec = ok.filter((t) => t.hasTwoDecimals);
    const pick = twoDec[0] ?? ok.find((t) => t.hasCurrency) ?? ok[0]!;
    const conflict = new Set(twoDec.map((t) => t.value)).size > 1;
    return {
      satang: pick.value,
      source: conflict ? 'fallback' : sourceOf(pick),
      at: { line: k, raw: pick.raw },
    };
  }
  return null;
}

const FEE_OR_BALANCE = /ค่าธรรมเนียม|คงเหลือ|(?<![A-Za-z])(fee|balance)(?![A-Za-z])/i;

/**
 * BUG-058: lines that hold the value of a fee/balance label above them ("ค่าธรรมเนียม" / "10.00 บาท").
 * When the amount line is lost they are the only money left, but they are never the amount.
 */
function feeValueLines(lines: string[]): Set<number> {
  const out = new Set<number>();
  const hasMoney = (line: string) => tokensIn(line).some((t) => t.hasCurrency || t.hasTwoDecimals);
  lines.forEach((line, i) => {
    if (!FEE_OR_BALANCE.test(line) || hasMoney(line)) return;
    for (let k = i + 1; k <= i + LABEL_LOOKAHEAD && k < lines.length; k++) {
      if (isExcludedLine(lines[k]!) || firstLabelIndex(lines[k]!, AMOUNT_LABELS)) return;
      if (!hasMoney(lines[k]!)) continue;
      out.add(k);
      return;
    }
  });
  return out;
}

export function extractAmount(lines: string[], isSalary: boolean): AmountResult {
  const { at: _at, ...result } = locateAmount(lines, isSalary);
  return result;
}

export function locateAmount(lines: string[], isSalary: boolean): LocatedAmount {
  if (isSalary) {
    for (const label of NET_PAY_LABELS) {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]!;
        const hit = firstLabelIndex(line, [label]);
        if (!hit) continue;
        const r = valueNear(lines, i, hit.end);
        if (r) return r;
      }
    }
    for (let i = 0; i < lines.length; i++) {
      const idx = lines[i]!.indexOf('สุทธิ');
      if (idx >= 0) {
        const r = valueNear(lines, i, idx + 'สุทธิ'.length);
        if (r) return r;
      }
    }
    return { satang: null, source: 'none' };
  }

  let unsure: LocatedAmount | null = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (isExcludedLine(line)) continue;
    const hit = firstLabelIndex(line, AMOUNT_LABELS);
    if (!hit) continue;
    const r = valueAfterLabel(lines, i, hit);
    if (!r) continue;
    // BUG-040: a doubtful "จำนวน" value waits — a later label may name the amount paid
    if (hit.label === COUNT_LABEL && r.source === 'fallback') unsure ??= r;
    else return r;
  }

  // Fallback: money-looking tokens on non-excluded lines.
  const pool: (Token & { line: number })[] = [];
  const feeValues = feeValueLines(lines);
  lines.forEach((line, k) => {
    if (isExcludedLine(line) || GROSS_LINE.test(line) || feeValues.has(k)) return;
    // OMX-053 AC3: "๑ บาท" at line start next to a 2-decimal amount = OCR split of "… บาท", not 1.
    const loneDigitBaht =
      LONE_DIGIT_BAHT.test(line) &&
      (tokensIn(lines[k - 1] ?? '').some((t) => t.hasTwoDecimals) ||
        decimalsBelow(lines, k) !== null);
    for (const t of tokensIn(line)) {
      if (loneDigitBaht && t.index === 0) continue;
      if (usable(t) && (t.hasCurrency || t.hasTwoDecimals)) pool.push({ ...t, line: k });
    }
  });
  const found = (t: (typeof pool)[number]): LocatedAmount => ({
    satang: t.value,
    source: 'fallback',
    at: { line: t.line, raw: t.raw },
  });
  const withCurrency = pool.find((t) => t.hasCurrency);
  if (withCurrency) return found(withCurrency);
  if (unsure) return unsure;
  const largest = pool.sort((a, b) => (b.value ?? 0) - (a.value ?? 0))[0];
  return largest ? found(largest) : { satang: null, source: 'none' };
}

/**
 * BUG-056: below this, two equal reads are not proof (dirt on a digit fools both the same way).
 * Clean slips score higher; it catches only part of the dirty ones.
 */
const MIN_REREAD_CONFIDENCE = 80;

/**
 * BUG-048: compare with a second OCR read of the same spot. Same value → unchanged, unless
 * that read was unsure (BUG-056). Otherwise the
 * result always carries a warning; the second read's value is used when it is one clean amount
 * (it sees the amount alone, without the QR code beside it).
 */
export function checkWithReread(
  first: LocatedAmount,
  reread: string,
  confidence = 100,
): AmountResult {
  const tokens = tokensIn(normalizeText(reread)).filter(usable);
  if (first.satang !== null && tokens.some((t) => t.value === first.satang))
    return confidence < MIN_REREAD_CONFIDENCE ? { ...first, source: 'fallback' } : first;
  const only = tokens.length === 1 ? tokens[0]! : null;
  // "12000" for 120.00 is a lost dot: a whole number only replaces another whole number
  const wholeBaht = !!first.at && !first.at.raw.includes('.');
  if (only && (only.hasTwoDecimals || wholeBaht)) return { satang: only.value, source: 'fallback' };
  return first.satang === null ? first : { ...first, source: 'fallback' };
}

/** AC6: outside (0, 10,000,000.00] ⇒ unusual. */
export function isUnusualAmount(satang: number): boolean {
  return satang <= 0 || satang > 1_000_000_000;
}
