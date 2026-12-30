/** OMX-060b — moving between slips one at a time. */
import { describe, expect, it } from 'vitest';
import type { QueueItem } from '../../store/queueStore';
import { nextStep, resolveStep, slipState, SUMMARY } from './stepModel';

const item = (id: string, decision: QueueItem['decision'], amount = '10.00'): QueueItem =>
  ({
    id,
    status: 'done',
    decision,
    duplicate: null,
    draft: {
      type: 'expense',
      categoryId: 'food',
      amount,
      date: '2026-11-13',
      time: '',
      payee: '',
      note: '',
    },
    parsed: {
      confidence: 'high',
      flags: { noAmount: false, amountUnusual: false, amountFallback: false },
    },
  }) as unknown as QueueItem;

describe('nextStep', () => {
  const items = [
    item('a', 'confirmed'),
    item('b', 'pending'),
    item('c', 'skipped'),
    item('d', 'pending'),
  ];
  it.each([
    ['a', 'b'],
    ['b', 'd'],
    ['d', 'b'], // wraps round to the first pending slip
    [null, 'b'],
  ] as const)('after %s → %s', (from, to) => expect(nextStep(items, from)).toBe(to));
  it('goes to the summary when nothing else is pending', () => {
    expect(nextStep([item('a', 'confirmed'), item('b', 'pending')], 'b')).toBe(SUMMARY);
  });
});

describe('resolveStep', () => {
  const items = [item('a', 'confirmed'), item('b', 'pending')];
  it.each([
    [null, 'b'], // first pending
    ['a', 'a'], // a chosen slip, even when decided
    ['gone', 'b'], // a saved / discarded slip falls back to the first pending
    [SUMMARY, SUMMARY],
  ] as const)('%s → %s', (chosen, shown) => expect(resolveStep(items, chosen)).toBe(shown));
  it('all decided → summary; nothing to review → null', () => {
    expect(resolveStep([item('a', 'skipped')], null)).toBe(SUMMARY);
    expect(resolveStep([], 'a')).toBeNull();
  });
});

describe('slipState', () => {
  it.each([
    [item('a', 'confirmed'), 'confirmed'],
    [item('a', 'confirmed', ''), 'check'], // BUG-028: no amount is never "confirmed"
    [item('a', 'skipped'), 'skipped'],
    [item('a', 'pending'), 'pending'],
    [{ ...item('a', 'pending'), duplicate: { kind: 'exact', existingId: 'x' } }, 'check'],
  ] as const)('%#', (it_, st) => expect(slipState(it_ as QueueItem)).toBe(st));
});

it('BUG-046: a confirmed slip that cannot be saved (no date) is "check", not "confirmed"', () => {
  const slip = item('a', 'confirmed');
  slip.draft!.date = '';
  expect(slipState(slip)).toBe('check');
});
