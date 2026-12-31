/** BUG-048: which part of the slip image to read a second time to check the amount. */
import { AMOUNT_LABELS, firstLabelIndex, isExcludedLine, locateAmount, tokensIn } from './amount';
import { normalizeText, toLines } from './normalize';
import { detectType } from './type';

export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
export interface OcrWord extends Box {
  text: string;
}
export interface OcrLine {
  text: string;
  words: OcrWord[];
}
export interface AmountRegion extends Box {
  /** 'word' = the amount that was read · 'gap' = the space where a lost amount line should be */
  kind: 'word' | 'gap';
}

/** An amount is at most this many OCR words ("1 200.00"). */
const MAX_WORDS = 3;

function union(words: OcrWord[]): Box {
  return {
    x0: Math.min(...words.map((w) => w.x0)),
    y0: Math.min(...words.map((w) => w.y0)),
    x1: Math.max(...words.map((w) => w.x1)),
    y1: Math.max(...words.map((w) => w.y1)),
  };
}

/** The fewest words that together hold the amount as it was read. */
function wordsOf(line: OcrLine, raw: string): OcrWord[] | null {
  for (let n = 1; n <= MAX_WORDS; n++)
    for (let i = 0; i + n <= line.words.length; i++) {
      const run = line.words.slice(i, i + n);
      const text = normalizeText(run.map((w) => w.text).join(' '));
      if (tokensIn(text).some((t) => t.raw === raw)) return run;
    }
  return null;
}

/** BUG-057: does the parser get an amount from this text? Then it has to be checked. */
export function hasAmount(rawText: string): boolean {
  const text = normalizeText(rawText);
  return locateAmount(toLines(text), detectType(text, false).isSalary).satang !== null;
}

export function findAmountRegion(ocrLines: OcrLine[], pageWidth: number): AmountRegion | null {
  // Same lines as the parser sees: normalized, blank ones dropped.
  const rows = ocrLines
    .map((line) => ({ line, text: normalizeText(line.text) }))
    .filter((r) => r.text && r.line.words.length);
  const texts = rows.map((r) => r.text);
  const { isSalary } = detectType(texts.join('\n'), false);
  const { at, satang } = locateAmount(texts, isSalary);
  if (at) {
    const words = wordsOf(rows[at.line]!.line, at.raw);
    return words && { kind: 'word', ...union(words) };
  }
  if (satang !== null || isSalary) return null;

  // No amount: look between the label and the fee line, left half only (the QR code is on the right).
  const label = texts.findIndex((t) => !isExcludedLine(t) && firstLabelIndex(t, AMOUNT_LABELS));
  if (label < 0) return null;
  const fee = texts.findIndex((t, i) => i > label && isExcludedLine(t));
  if (fee < 0) return null;
  const top = rows[label]!.line.words[0]!;
  const bottom = rows[fee]!.line.words[0]!;
  if (bottom.y0 - top.y1 < (top.y1 - top.y0) / 2) return null;
  return { kind: 'gap', x0: top.x0, x1: pageWidth / 2, y0: top.y1, y1: bottom.y0 };
}
