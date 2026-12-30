/**
 * OMX-060b — one slip at a time on phones: pure helpers for the status strip and moving on.
 * A slip is "pending" exactly as the footer summary counts it (OMX-060a / BUG-029): not ready to
 * save and not skipped.
 */
import {
  hasValidAmount,
  isItemValid,
  isReadyToSave,
  isRiskySlip,
  type QueueItem,
} from '../../store/queueStore';

/** The strip shows one button per slip up to this many; beyond it, "ใบที่ x จาก n" + prev/next. */
export const STRIP_MAX = 8;

export type SlipState = 'confirmed' | 'skipped' | 'check' | 'pending';

export const isPending = (item: QueueItem) => !isReadyToSave(item) && item.decision !== 'skipped';

/** Shape (icon) + word in the strip and the summary — never colour alone (OMX-060b AC1). */
export function slipState(item: QueueItem): SlipState {
  // confirmed but e.g. without a date: it blocks saving, so point at it (BUG-046)
  if (isReadyToSave(item)) return isItemValid(item) ? 'confirmed' : 'check';
  if (item.decision === 'skipped') return 'skipped';
  const p = item.parsed;
  if (!hasValidAmount(item) || item.duplicate || (p && isRiskySlip(p))) return 'check';
  return 'pending';
}

/** The slip to show after `fromId` was decided: the next pending one after it (wrapping round), or the summary. */
export function nextStep(items: readonly QueueItem[], fromId: string | null): string {
  const at = items.findIndex((i) => i.id === fromId);
  const pending = items.filter((i) => i.id !== fromId && isPending(i));
  const next = pending.find((i) => items.indexOf(i) > at) ?? pending[0];
  return next ? next.id : SUMMARY;
}

export const SUMMARY = 'summary';

/** What is on screen: the chosen slip if it still exists, else the first pending slip, else the summary. */
export function resolveStep(items: readonly QueueItem[], chosen: string | null): string | null {
  if (items.length === 0) return null;
  if (chosen === SUMMARY) return SUMMARY;
  if (chosen && items.some((i) => i.id === chosen)) return chosen;
  return items.find(isPending)?.id ?? SUMMARY;
}
