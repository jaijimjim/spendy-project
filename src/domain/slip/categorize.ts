/** Rule-based categorization (OMX-010). */
import type { CategoryId, Confidence, TxType } from '../types';
import { CATEGORY_RULES, TX_PHRASES } from './categories.rules';
import {
  containsAnchoredKeyword,
  containsKeyword,
  containsKeywordFuzzy,
  keywordLength,
} from './keywords';
import { isCompany, looksLikePerson } from './parties';

export type MatchField = 'payee' | 'payeeExtra' | 'memo' | 'text';

export interface CategoryResult {
  category: CategoryId;
  confidence: Confidence;
  field: MatchField | 'person' | 'income' | 'weak' | 'default';
  keyword?: string;
  /** OMX-050b: the keyword matched only after OCR-confusable folding */
  fuzzy?: true;
  /** BUG-017: matched a broad venue keyword (mall) — confidence capped at Medium */
  broad?: true;
}

interface Match {
  category: CategoryId;
  keyword: string;
  length: number;
  priority: number;
  fuzzy?: true;
  broad?: true;
}

/**
 * Best match inside one field: longest keyword, then rule priority (AC2).
 * `anchored` keywords (OMX-058, e.g. "วัด") are tried only on the payee / memo fields: the whole
 * slip text also holds addresses ("ซอยวัด…"), where a temple word says nothing about the payment.
 */
export function bestMatch(
  fieldText: string | null | undefined,
  { anchored = true }: { anchored?: boolean } = {},
): Match | null {
  if (!fieldText) return null;
  let best: Match | null = null;
  const consider = (m: Match) => {
    if (!best || m.length > best.length || (m.length === best.length && m.priority > best.priority))
      best = m;
  };
  for (const rule of CATEGORY_RULES) {
    if (anchored)
      for (const a of rule.anchored ?? [])
        if (containsAnchoredKeyword(fieldText, a.keyword, a.notBefore))
          consider({
            category: rule.category,
            keyword: a.keyword,
            length: keywordLength(a.keyword),
            priority: rule.priority,
          });
    for (const keyword of rule.keywords) {
      const exact = containsKeyword(fieldText, keyword, rule.notFollowedBy?.[keyword]);
      if (!exact && !(rule.fuzzy?.includes(keyword) && containsKeywordFuzzy(fieldText, keyword)))
        continue;
      const m: Match = {
        category: rule.category,
        keyword,
        length: keywordLength(keyword),
        priority: rule.priority,
        ...(exact ? {} : { fuzzy: true as const }),
        ...(rule.broad?.includes(keyword) ? { broad: true as const } : {}),
      };
      consider(m);
    }
  }
  return best;
}

export interface CategorizeInput {
  type: TxType;
  isSalary: boolean;
  payee: string | null;
  /** OMX-050a: second merchant/biller line from the arrow layout (OMX-049 AC3) */
  payeeExtra?: string | null;
  memo: string | null;
  text: string;
}

/** Personal prefix (นาย, นาง, น.ส., Mr …) and not a company. */
const isPerson = (name: string | null | undefined): boolean =>
  !!name && looksLikePerson(name) && !isCompany(name);

/** BUG-039: in a person's name "วัด…" is part of the name ("นาง สมศรี วัดแก้ว"), not a temple. */
const matchName = (name: string | null | undefined) =>
  bestMatch(name, { anchored: !isPerson(name) });

export function categorize(input: CategorizeInput): CategoryResult {
  if (input.type === 'income') {
    return input.isSalary
      ? { category: 'salary', confidence: 'high', field: 'income' }
      : { category: 'other_income', confidence: 'medium', field: 'income' };
  }

  const payeeMatch = matchName(input.payee);
  if (payeeMatch)
    return {
      category: payeeMatch.category,
      confidence: payeeMatch.broad ? 'medium' : 'high',
      field: 'payee',
      keyword: payeeMatch.keyword,
      ...(payeeMatch.fuzzy ? { fuzzy: true as const } : {}),
      ...(payeeMatch.broad ? { broad: true as const } : {}),
    };

  const extraMatch = matchName(input.payeeExtra);
  if (extraMatch)
    return {
      category: extraMatch.category,
      confidence: extraMatch.broad ? 'medium' : 'high',
      field: 'payeeExtra',
      keyword: extraMatch.keyword,
      ...(extraMatch.fuzzy ? { fuzzy: true as const } : {}),
      ...(extraMatch.broad ? { broad: true as const } : {}),
    };

  const memoMatch = bestMatch(input.memo);
  if (memoMatch)
    return {
      category: memoMatch.category,
      confidence: memoMatch.broad ? 'medium' : 'high',
      field: 'memo',
      keyword: memoMatch.keyword,
      ...(memoMatch.fuzzy ? { fuzzy: true as const } : {}),
      ...(memoMatch.broad ? { broad: true as const } : {}),
    };

  // Person-to-person transfer: personal prefix and no merchant/bill keyword (AC5). Never for companies.
  if (isPerson(input.payee)) {
    return { category: 'transfer', confidence: 'high', field: 'person' };
  }

  // Whole text minus the payee/memo lines already checked.
  const textMatch = bestMatch(input.text, { anchored: false });
  if (textMatch)
    return {
      category: textMatch.category,
      confidence: 'medium',
      field: 'text',
      keyword: textMatch.keyword,
      ...(textMatch.fuzzy ? { fuzzy: true as const } : {}),
      ...(textMatch.broad ? { broad: true as const } : {}),
    };

  // Weak tier (AC2/AC3): a type phrase only decides when the merchant is unknown.
  if (!input.payee) {
    const weak = TX_PHRASES.find((p) => p.category && containsKeyword(input.text, p.phrase));
    if (weak?.category)
      return { category: weak.category, confidence: 'medium', field: 'weak', keyword: weak.phrase };
  }

  return { category: 'other', confidence: 'low', field: 'default' };
}
