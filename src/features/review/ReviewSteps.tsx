/** OMX-060b — phone Review, one slip at a time: status strip, footer actions, summary before saving. */
import { useTranslation } from 'react-i18next';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  CopyCheck,
  ListChecks,
  Redo2,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react';
import { Button, IconButton } from '../../components/Button';
import { AmountText } from '../../components/AmountText';
import { parseMoneyInput } from '../../domain/money';
import { useFormat } from '../../i18n/format';
import { isRiskySlip, isSkippedTopUp, slipDoubt, type QueueItem } from '../../store/queueStore';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import s from './review.module.css';
import { STRIP_MAX, SUMMARY, slipState, type SlipState } from './stepModel';

const STATE_ICON: Record<SlipState, LucideIcon> = {
  confirmed: CircleCheck,
  skipped: Redo2,
  check: TriangleAlert,
  pending: Circle,
};

export const SUMMARY_TITLE_ID = 'review-summary-title';

interface StripProps {
  items: readonly QueueItem[];
  current: string;
  pendingCount: number;
  onGo: (step: string) => void;
}

/** AC1 status strip (shape + number, never colour alone) and AC4 "ใบที่ x จาก n" live text. */
export function StepStrip({ items, current, pendingCount, onGo }: StripProps) {
  const { t } = useTranslation();
  const at = items.findIndex((i) => i.id === current);
  const onSummary = current === SUMMARY;
  const tag = at >= 0 ? warningTag(items[at]!) : null;
  const prev = onSummary ? items[items.length - 1]?.id : at > 0 ? items[at - 1]!.id : null;
  const next = onSummary ? null : (items[at + 1]?.id ?? SUMMARY);
  return (
    <nav
      id="review-strip"
      className={s.strip}
      aria-label={t('review.stripLabel')}
      data-testid="review-strip"
    >
      {items.length <= STRIP_MAX ? (
        <ol className={s.stripList}>
          {items.map((item, i) => {
            const st = slipState(item);
            const Icon = STATE_ICON[st];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={s.stripBtn}
                  data-state={st}
                  aria-current={item.id === current ? 'step' : undefined}
                  aria-label={t('review.stripItem', {
                    index: i + 1,
                    state: t(`review.state.${st}`),
                  })}
                  onClick={() => onGo(item.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span aria-hidden="true">{i + 1}</span>
                </button>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              className={s.stripBtn}
              data-state="summary"
              aria-current={onSummary ? 'step' : undefined}
              onClick={() => onGo(SUMMARY)}
            >
              <ListChecks size={16} aria-hidden="true" />
              <span>{t('review.stripSummary')}</span>
            </button>
          </li>
        </ol>
      ) : (
        <div className={s.stripNav}>
          <IconButton
            label={t('review.prevSlip')}
            disabled={!prev}
            onClick={() => prev && onGo(prev)}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </IconButton>
          <IconButton
            label={t('review.nextSlip')}
            disabled={!next}
            onClick={() => next && onGo(next)}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </IconButton>
          <Button
            variant="ghost"
            size="sm"
            aria-current={onSummary ? 'step' : undefined}
            icon={<ListChecks size={18} aria-hidden="true" />}
            onClick={() => onGo(SUMMARY)}
          >
            {t('review.stripSummary')}
          </Button>
        </div>
      )}
      <p className={s.position}>
        {/* AC4: only the position is announced — the count after it changes with every decision */}
        <span aria-live="polite" aria-atomic="true" data-testid="review-position">
          {onSummary
            ? t('review.summaryTitle')
            : t('review.position', { index: at + 1, total: items.length })}
        </span>
        {pendingCount > 0 && (
          <span>
            {' · '}
            {t('review.toCheck', { count: pendingCount })}
          </span>
        )}
        {tag && (
          <span
            className={cn(ui.badge, tag.dup ? ui.badgeInfo : ui.badgeWarning, s.positionTag)}
            data-testid="review-warning-tag"
          >
            {tag.dup ? (
              <CopyCheck size={12} aria-hidden="true" />
            ) : (
              <TriangleAlert size={12} aria-hidden="true" />
            )}
            {t(tag.key)}
          </span>
        )}
      </p>
    </nav>
  );
}

/**
 * BUG-047: on a narrow screen or at large text the warning of the open slip is below the fold, so
 * the strip repeats it as a short word until the slip is confirmed or skipped.
 */
function warningTag(item: QueueItem) {
  const state = slipState(item);
  if (state === 'confirmed' || state === 'skipped') return null;
  if (item.duplicate)
    return {
      dup: true,
      key: item.duplicate.kind === 'exact' ? 'review.duplicate' : 'review.possibleDuplicate',
    };
  if (!item.parsed || !isRiskySlip(item.parsed)) return null;
  // BUG-054: a slip in doubt only for its date says so
  const doubt = slipDoubt(item.parsed);
  const { amount } = doubt;
  const date = doubt.date && !item.dateEdited;
  // BUG-060: the date was the only doubt and the user has set it
  if (doubt.date && !date && !amount) return null;
  return { dup: false, key: date && !amount ? 'review.dateTag' : 'review.confidence.low' };
}

interface ActionsProps {
  item: QueueItem;
  index: number;
  othersPending: boolean;
  onDecide: (item: QueueItem, decision: 'confirmed' | 'skipped') => void;
  onNext: () => void;
}

/** AC3: "ข้ามไว้ก่อน" + "ยอดตรง ไปใบถัดไป" full width in the footer (thumb zone), ≥ 48px. */
export function StepActions({ item, index, othersPending, onDecide, onNext }: ActionsProps) {
  const { t } = useTranslation();
  const f = useFormat();
  const money = parseMoneyInput(item.draft?.amount ?? '');
  const amountOk = money.ok && money.satang > 0;
  const decided = item.decision === 'skipped' || (item.decision === 'confirmed' && amountOk);
  const dup = !!item.duplicate;
  // BUG-047: the full warning (in the amount box) is the description of the confirm button
  const warned = dup || (!!item.parsed && isRiskySlip(item.parsed));
  if (decided)
    return (
      <div className={s.stepActions}>
        <Button
          icon={<ChevronRight size={20} aria-hidden="true" />}
          onClick={onNext}
          data-testid="step-next"
        >
          {t(othersPending ? 'review.nextSlip' : 'review.toSummary')}
        </Button>
      </div>
    );
  const confirmKey = dup
    ? 'review.confirmDuplicate'
    : othersPending
      ? 'review.confirmAndNext'
      : 'review.confirmAmount';
  // BUG-036: the button says the amount it confirms, so it is seen (and heard) even when large text
  // leaves no room for the amount box next to it. The name keeps the visible text whole (WCAG 2.5.3).
  const amount = money.ok ? `${f.money(money.satang)} ${t('app.currency')}` : '';
  const confirmText = t(confirmKey);
  return (
    <div className={s.stepActions}>
      <Button
        // on a duplicate, skipping is the main action (OMX-011)
        variant={dup || !amountOk ? 'primary' : 'secondary'}
        aria-label={t('review.skipItem', { index })}
        icon={<Redo2 size={20} aria-hidden="true" />}
        onClick={() => onDecide(item, 'skipped')}
        data-testid="step-skip"
      >
        {t('review.skip')}
      </Button>
      {amountOk && (
        <Button
          variant={dup ? 'secondary' : 'primary'}
          aria-label={t(`${confirmKey}Item`, { index }).replace(
            confirmText,
            () => `${confirmText} ${amount}`,
          )}
          icon={<Check size={20} aria-hidden="true" />}
          onClick={() => onDecide(item, 'confirmed')}
          aria-describedby={warned ? `rv-${item.id}-verify-text` : undefined}
          data-testid="step-confirm"
        >
          <span className={s.confirmLabel}>
            <span>{confirmText} </span>
            <span className={cn(s.confirmAmount, 'omx-amount')}>
              {money.ok && <AmountText text={f.money(money.satang)} />}{' '}
              <span className={s.confirmUnit}>{t('app.currency')}</span>
            </span>
          </span>
        </Button>
      )}
    </div>
  );
}

interface SummaryProps {
  items: readonly QueueItem[];
  confirmed: number;
  skipped: number;
  pending: number;
  onGo: (step: string) => void;
}

/** AC5: "ยืนยันแล้ว x · ข้าม y" before saving; each row goes back to its slip. */
export function StepSummary({ items, confirmed, skipped, pending, onGo }: SummaryProps) {
  const { t } = useTranslation();
  const f = useFormat();
  return (
    <section
      className={cn(ui.card, s.summaryCard)}
      aria-labelledby={SUMMARY_TITLE_ID}
      data-testid="review-summary"
    >
      <h2 id={SUMMARY_TITLE_ID} tabIndex={-1} className={s.summaryTitle}>
        {t('review.summaryTitle')}
      </h2>
      <p className={s.summaryCounts} data-testid="review-summary-counts">
        {pending > 0
          ? t('review.decisionSummary', { confirmed, skipped, pending })
          : t('review.summaryCounts', { confirmed, skipped })}
      </p>
      <ul className={s.sumList}>
        {items.map((item, i) => {
          const st = slipState(item);
          const Icon = STATE_ICON[st];
          const money = parseMoneyInput(item.draft?.amount ?? '');
          const payee = item.draft?.payee.trim();
          const topUp = isSkippedTopUp(item); // BUG-044
          return (
            <li key={item.id}>
              <button
                type="button"
                className={cn(s.sumRow, topUp && s.sumRowReason)}
                data-state={st}
                onClick={() => onGo(item.id)}
              >
                <Icon size={20} aria-hidden="true" />
                <span className={s.sumMain}>
                  <span className={s.sumNo}>{t('review.slipNumber', { index: i + 1 })}</span>
                  {payee && <span className={s.sumPayee}>{payee}</span>}
                </span>
                <span className={s.sumEnd}>
                  <span className={cn(s.sumAmount, 'omx-amount')}>
                    {money.ok ? <AmountText text={f.money(money.satang)} /> : '—'}
                  </span>
                  <span className={s.sumState}>{t(`review.state.${st}`)}</span>
                </span>
                {topUp && <span className={s.sumReason}>{t('review.walletTopUpShort')}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
