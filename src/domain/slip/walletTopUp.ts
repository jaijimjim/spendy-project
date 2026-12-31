/**
 * BUG-044 — a slip that tops up the user's G-Wallet. It is not an expense: the money is counted when
 * it is spent through PaoTang. The slip reads
 *   "เติมเงินสำเร็จ" → sender → "เติมเงิน G-Wallet" → "(G-WALLET)" → wallet number → amount.
 * One line can be a memo or OCR noise, so two of those three must agree. When unsure → false: a
 * top-up the user sees as a normal slip is better than an expense that is skipped by mistake.
 */

/** "เติมเงิน" with vowels / tone marks that OCR drops or swaps. */
const TOP_UP = 'เ\\s*ต(?:ิ|ี|ึ|ื)?\\s*ม\\s*เ\\s*ง(?:ิ|ี|ึ|ื)?\\s*น';
/** "G-Wallet": any case, dash or space; G read as 6, l as I / 1 / |. */
const WALLET =
  '(?<![A-Za-z0-9])[G6]\\s*[-–—_.]?\\s*W\\s*a\\s*[lI1|]\\s*[lI1|]\\s*e\\s*t(?![A-Za-z])';
/** Up to three characters of icon / OCR junk before the text ("6)", "๕", "@"). */
const JUNK = '^\\s*(?:\\S{1,3}\\s+)?';

const HEADER_RE = new RegExp(`${JUNK}${TOP_UP}\\s*ส(?:ำ|า|ํ)`);
const PAYEE_RE = new RegExp(`${JUNK}${TOP_UP}\\s*\\(?\\s*${WALLET}`, 'i');
const NAME_RE = new RegExp(`${JUNK}\\(\\s*${WALLET}\\s*\\)`, 'i');
/** The payer's own wallet on a PaoTang slip: "G-Wallet ID: …" (also misread) or "ช่องทางชำระเงิน". */
const PAYER_RE = new RegExp(`${WALLET}\\s*(?:[I1l|]\\s*[D0Oฏ]|[^\\s:]{0,3}\\s*:)|ช่องทาง`, 'i');
/** Another kind of slip: transfer, payment, bill. */
const OTHER_HEADER_RE = /^\s*(?:\S{1,3}\s+)?(?:โอน|จ่าย|ชำระ|รับเงิน)\S*\s*สำ/;
const MEMO_LABEL_RE = /(?:บันทึก|หมายเหตุ|(?<![A-Za-z])(?:memo|note)(?![A-Za-z]))/i;
/** First amount / fee line; the decimals must end the line, so dates and "12.41 น." do not match. */
const AMOUNT_RE = /จำนวน|ค่าธรรมเนียม|บาท|THB|(?:^|\s)\d[\d,]*\.\d{2}$/i;

/** The payee the parser found (`extra` = the line under it). */
export interface TopUpPayee {
  name: string | null;
  extra: string | null;
}

/** A payee that was read and is not the G-Wallet, e.g. "Rabbit Card". */
function isOtherPayee({ name, extra }: TopUpPayee): boolean {
  if (!name || PAYEE_RE.test(name) || NAME_RE.test(name)) return false;
  return !(extra && NAME_RE.test(extra)); // misread payee line right above "(G-WALLET)"
}

/**
 * The memo is told apart by position, not by its text (BUG-049): banks print it after the amount, or
 * after a memo label. So only the lines above both are evidence, and a memo alone never is (BUG-050).
 * No amount line → the position is unknown → not skipped.
 */
export function isWalletTopUp(lines: readonly string[], payee: TopUpPayee): boolean {
  const slip = lines.filter((l) => !MEMO_LABEL_RE.test(l));
  if (slip.some((l) => PAYER_RE.test(l) || OTHER_HEADER_RE.test(l))) return false;
  if (isOtherPayee(payee)) return false;
  const amountAt = lines.findIndex((l) => AMOUNT_RE.test(l));
  if (amountAt < 0) return false;
  const memoAt = lines.findIndex((l) => MEMO_LABEL_RE.test(l));
  const printed = lines.slice(0, memoAt < 0 ? amountAt : Math.min(amountAt, memoAt));
  const seen = [HEADER_RE, PAYEE_RE, NAME_RE].filter((re) => printed.some((l) => re.test(l)));
  return seen.length >= 2;
}
