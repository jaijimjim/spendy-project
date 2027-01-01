/** Review card (design-system §6.17, OMX-012a/b, OMX-011): collapsed summary + editable form. */
import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Circle,
  CircleAlert,
  CircleCheck,
  CopyCheck,
  FileText,
  Info,
  PencilLine,
  Redo2,
  Trash2,
  TriangleAlert,
  Undo2,
  ZoomIn,
} from 'lucide-react';
import type { QueueItem } from '../../store/queueStore';
import { isRiskySlip, isSkippedTopUp, slipDoubt, useQueueStore } from '../../store/queueStore';
import { useUiStore } from '../../store/uiStore';
import { validateDraft, type Draft, type DraftErrors } from '../../domain/validation';
import { parseMoneyInput } from '../../domain/money';
import { resetCategoryForType } from '../../domain/categories';
import { categoryNeedsCheck } from '../../domain/slip/needsReview';
import type { TxType } from '../../domain/types';
import {
  AmountInput,
  CategoryPicker,
  DateInput,
  Field,
  TypeToggle,
  controlClass,
  describedBy,
} from '../../components/FormControls';
import { CategoryChip } from '../../components/CategoryIcon';
import { AmountText } from '../../components/AmountText';
import { Button } from '../../components/Button';
import { useFormat } from '../../i18n/format';
import ui from '../../components/ui.module.css';
import s from './review.module.css';
import { useFitSlipImage } from './useFitSlipImage';
import { cn } from '../../components/cn';

const BANK_LABEL: Record<string, string> = {
  kplus: 'K PLUS',
  scb: 'SCB EASY',
  ktb: 'Krungthai NEXT',
  bbl: 'Bangkok Bank',
  bay: 'Krungsri',
  ttb: 'ttb',
  gsb: 'MyMo',
  promptpay: 'PromptPay',
};

interface Props {
  item: QueueItem;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
  showErrors: boolean;
  onOpenImage: (item: QueueItem) => void;
  onDiscard: (item: QueueItem) => void;
  onViewExisting: (item: QueueItem) => void;
  /**
   * OMX-060b: phones (<1024px) show one slip at a time. In `step` mode the slip image is shown
   * full width above the amount box, "ยอดตรง" / "ข้ามไว้ก่อน" live in the page footer (thumb zone)
   * and only the current slip (`active`) is visible.
   */
  mode?: 'list' | 'step';
  active?: boolean;
}

export function ReviewCard({
  item,
  index,
  total,
  expanded,
  onToggle,
  showErrors,
  onOpenImage,
  onDiscard,
  onViewExisting,
  mode = 'list',
  active = true,
}: Props) {
  const step = mode === 'step';
  const { t } = useTranslation();
  const f = useFormat();
  const updateDraft = useQueueStore((st) => st.updateDraft);
  const setDecision = useQueueStore((st) => st.setDecision);
  const announce = useUiStore((st) => st.announce);
  const [touched, setTouched] = useState<Partial<Record<keyof Draft, boolean>>>({});
  const d = item.draft!;
  const p = item.parsed!;
  const errors: DraftErrors = validateDraft(d);
  const invalid = Object.keys(errors).length > 0;
  const idp = `rv-${item.id}`;
  const err = (k: keyof DraftErrors) =>
    (showErrors || touched[k as keyof Draft]) && errors[k] ? t(`validation.${errors[k]}`) : null;

  const set = (patch: Partial<Draft>) => {
    updateDraft(item.id, patch);
    setTouched((x) => ({ ...x, ...Object.fromEntries(Object.keys(patch).map((k) => [k, true])) }));
  };
  const setType = (type: TxType) => {
    if (type === d.type) return;
    const categoryId = resetCategoryForType(type, d.categoryId);
    if (categoryId !== d.categoryId)
      announce(t(type === 'income' ? 'categories.resetToIncome' : 'categories.resetToExpense'));
    set({ type, categoryId });
  };

  // "Needs review" highlights (design-system §6.3): untouched flagged fields get border + icon + text.
  const amountWarn = touched.amount
    ? null
    : p.flags.noAmount
      ? t('review.noAmount')
      : p.flags.amountUnusual
        ? t('review.amountUnusual')
        : p.flags.amountFallback
          ? t('review.checkField')
          : null;
  const dateWarn = item.dateEdited
    ? null
    : p.flags.noDate
      ? t('review.noDate')
      : p.flags.dateUnsure
        ? t('review.checkField')
        : null;
  const typeWarn = !touched.type && p.flags.lowType ? t('review.lowTypeConfidence') : null;
  const catWarn = !touched.categoryId && categoryNeedsCheck(p) ? t('review.checkField') : null;
  // OMX-049 AC6 (D1): info — not a warning — when an expense slip had no payee; gone once typed.
  const payeeInfo =
    d.type === 'expense' && p.flags.noPayee && !touched.payee && !d.payee.trim()
      ? t('review.noPayee')
      : null;
  const payeeErr = err('payee');

  const money = parseMoneyInput(d.amount);
  const income = d.type === 'income';
  const Arrow = income ? ArrowDownLeft : ArrowUpRight;
  const titleId = `${idp}-title`;
  const bank = p.bank ? BANK_LABEL[p.bank] : null;

  // OMX-060a + BUG-029 single decision model: pending → confirmed ("ยอดตรง" only, BUG-046) or skipped.
  const amountOk = money.ok && money.satang > 0;
  const decision = item.decision === 'confirmed' && !amountOk ? 'pending' : item.decision; // BUG-028
  const confirmed = decision === 'confirmed';
  const skipped = decision === 'skipped';
  const topUp = isSkippedTopUp(item); // BUG-044
  const dup = !!item.duplicate;
  // BUG-026: "edited" means the value differs from what was read — not that the field was visited
  const edited = money.ok && money.satang !== p.amountSatang;
  const verifyId = `${idp}-verify`;
  const VerifyIcon = confirmed
    ? CircleCheck
    : skipped
      ? Redo2
      : dup
        ? CopyCheck
        : isRiskySlip(p) || !amountOk
          ? TriangleAlert
          : Circle;
  // BUG-054: name the field in doubt; a field the user has set is no longer in doubt
  const doubt = slipDoubt(p);
  const amountDoubt = doubt.amount && !touched.amount;
  const dateDoubt = doubt.date && !item.dateEdited;
  // BUG-059: the warning box leads to the field in doubt — the date, the amount, or both
  const dateAsk = dateDoubt && !confirmed;
  const amountAsk = !dateAsk || amountDoubt || !amountOk;
  const verifyKey = () => {
    if (!amountOk) return dateDoubt ? 'review.verifyNoAmountDate' : 'review.verifyNoAmount';
    if (dup) {
      const key =
        item.duplicate!.kind === 'exact'
          ? 'review.verifyDuplicate'
          : 'review.verifyPossibleDuplicate';
      return dateDoubt ? `${key}Date` : key;
    }
    if (p.flags.amountUnusual && !touched.amount)
      return dateDoubt ? 'review.verifyUnusualDate' : 'review.verifyUnusual';
    if (amountDoubt) return dateDoubt ? 'review.verifyRiskyDate' : 'review.verifyRisky';
    return dateDoubt ? 'review.verifyDate' : 'review.verifyAsk';
  };
  const verifyText = confirmed
    ? t('review.verifyConfirmed')
    : skipped
      ? t(topUp ? 'review.verifyWalletTopUp' : 'review.verifySkipped')
      : t(verifyKey());
  // BUG-031 (WCAG 2.4.3): "ข้ามไว้ก่อน" / "ตรวจใบนี้" unmount the pressed button — move focus to the
  // first action that replaces it in the same box ("ตรวจใบนี้" after a skip; "ยอดตรง" or "กรอกยอด"
  // after un-skipping) instead of letting it fall back to <body>.
  const actionsRef = useRef<HTMLDivElement>(null);
  const refocus = useRef(false);
  const decide = (next: 'pending' | 'skipped') => {
    refocus.current = true;
    setDecision(item.id, next);
  };
  useLayoutEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    actionsRef.current?.querySelector<HTMLElement>('button')?.focus();
  }, [decision]);
  // BUG-036: the slip image never pushes the amount to verify under the footer
  const imageRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const amountRef = useRef<HTMLDivElement>(null);
  useFitSlipImage(imageRef, boxRef, amountRef, step && active);
  const editField = (field: 'amount' | 'date') => {
    if (!expanded) onToggle();
    // the form body mounts (mobile) on the next frame; then move focus into the field
    requestAnimationFrame(() => {
      const el = document.getElementById(`${idp}-${field}`);
      el?.focus();
      el?.scrollIntoView?.({ block: 'center' });
    });
  };

  const summaryRow = (
    <div className={s.summary}>
      {!step && (
        <button
          type="button"
          className={cn(s.thumbBtn)}
          onClick={() => onOpenImage(item)}
          aria-label={t('review.openImage')}
        >
          <img src={item.url} alt="" />
          <span className={s.zoomBadge} aria-hidden="true">
            <ZoomIn size={12} />
          </span>
        </button>
      )}
      <div className={s.meta}>
        <p className={cn(s.amount, 'omx-amount', income ? ui.amountIncome : ui.amountExpense)}>
          <Arrow size={18} aria-hidden="true" />
          <span className={s.amountValue}>
            {money.ok ? (
              <AmountText text={f.txSigned({ type: d.type, amountSatang: money.satang })} />
            ) : (
              '—'
            )}
          </span>
          <span className={s.typeWord}>{t(`type.${d.type}`)}</span>
        </p>
        {d.categoryId && (
          <p className={s.metaLine}>
            <CategoryChip id={d.categoryId} size="sm" />
            {t(`categories.${d.categoryId}`)}
          </p>
        )}
        <p className={s.metaLine}>
          {dateWarn && <TriangleAlert size={14} aria-hidden="true" />}
          {d.date ? f.date(d.date) : ''}
          {d.time ? ` · ${d.time}` : ''}
          {bank ? ` · ${bank}` : ''}
        </p>
        <p className={s.metaLine} data-testid="review-payee-line">
          {d.payee.trim() ? (
            <span className={s.payeeName}>{d.payee.trim()}</span>
          ) : (
            <span className={s.payeeEmpty}>{t('transactions.noPayee')}</span>
          )}
        </p>
        <div className={s.badges}>
          {p.confidence !== 'high' && (
            <span className={cn(ui.badge, ui.badgeWarning)}>
              <TriangleAlert size={12} aria-hidden="true" />
              {t(`review.confidence.${p.confidence}`)}
            </span>
          )}
          {item.duplicate && (
            <span className={cn(ui.badge, ui.badgeInfo)}>
              <CopyCheck size={12} aria-hidden="true" />
              {t(item.duplicate.kind === 'exact' ? 'review.duplicate' : 'review.possibleDuplicate')}
            </span>
          )}
          {invalid && (
            <span className={cn(ui.badge, ui.badgeDanger)}>
              {/* OMX-062 AC4: shape + word, never colour alone */}
              <CircleAlert size={12} aria-hidden="true" />
              {t('review.incomplete')}
            </span>
          )}
        </div>
      </div>
      <button
        type="button"
        className={cn(ui.iconBtn, s.expandBtn)}
        aria-expanded={expanded}
        aria-controls={`${idp}-body`}
        aria-label={expanded ? t('common.collapse') : t('common.expand')}
        onClick={onToggle}
      >
        {expanded ? (
          <ChevronUp size={22} aria-hidden="true" />
        ) : (
          <ChevronDown size={22} aria-hidden="true" />
        )}
      </button>
    </div>
  );
  const verifyHead = (
    <div id={`${verifyId}-text`} className={s.verifyHead}>
      <VerifyIcon size={20} aria-hidden="true" />
      <span>
        {verifyText}
        {dateDoubt && !confirmed && !skipped && d.date && (
          // inside the description of the confirm button, so it is heard with the warning
          <span className={s.verifyDate}>
            {' '}
            {t(p.flags.noDate ? 'review.dateToday' : 'review.dateRead', { date: f.date(d.date) })}
          </span>
        )}
      </span>
    </div>
  );
  const verifyAmount = (
    <div ref={amountRef} className={s.verifyAmount}>
      <span className={s.verifyLabel}>
        {edited ? t('review.amountEdited') : t('review.amountRead')}
      </span>
      <span className={cn(s.verifyValue, 'omx-amount')} data-testid="verify-amount-value">
        {money.ok ? <AmountText text={f.money(money.satang)} /> : '—'}
        {/* BUG-032: "00" + "บาท" has no break opportunity of its own — the unit may wrap whole */}
        <wbr />
        <span className={s.verifyCurrency}>{t('app.currency')}</span>
      </span>
    </div>
  );
  const verifyBox = (
    <div
      ref={boxRef}
      id={verifyId}
      className={s.verify}
      data-decision={decision}
      role="group"
      tabIndex={-1}
      aria-labelledby={`${verifyId}-text`}
      data-testid="verify-amount"
    >
      {/* BUG-036: on a phone the amount sits right under the slip image, then what to do */}
      {step ? (
        <>
          {verifyAmount}
          {verifyHead}
        </>
      ) : (
        <>
          {verifyHead}
          {verifyAmount}
        </>
      )}
      <div ref={actionsRef} className={s.verifyActions}>
        {skipped ? (
          <Button
            variant="secondary"
            aria-label={t(topUp ? 'review.countAsExpenseItem' : 'review.unskipItem', { index })}
            icon={<Undo2 size={20} aria-hidden="true" />}
            onClick={() => decide('pending')}
          >
            {t(topUp ? 'review.countAsExpense' : 'review.unskip')}
          </Button>
        ) : (
          <>
            {amountOk && (!step || confirmed) && (
              <Button
                // confirmed = filled "✓ ยอดตรงแล้ว"; a duplicate's confirm is the secondary action
                variant={dup && !confirmed ? 'secondary' : 'primary'}
                aria-pressed={confirmed}
                aria-describedby={
                  !confirmed && (dup || isRiskySlip(p)) ? `${verifyId}-text` : undefined
                }
                aria-label={t(
                  confirmed
                    ? 'review.confirmedAmountItem'
                    : dup
                      ? 'review.confirmDuplicateItem'
                      : 'review.confirmAmountItem',
                  { index },
                )}
                icon={<Check size={20} aria-hidden="true" />}
                onClick={() => setDecision(item.id, confirmed ? 'pending' : 'confirmed')}
              >
                {t(
                  confirmed
                    ? 'review.confirmedAmount'
                    : dup
                      ? 'review.confirmDuplicate'
                      : 'review.confirmAmount',
                )}
              </Button>
            )}
            {/* spec: a pending duplicate offers only "บันทึกซ้ำ ยอดตรง" · "ข้ามไว้ก่อน", plus the
                date when it is in doubt (OMX-066b) */}
            {!(dup && amountOk && !confirmed) && amountAsk && (
              <Button
                variant={amountOk ? 'secondary' : 'primary'}
                aria-label={t(amountOk ? 'review.editAmountItem' : 'review.enterAmountItem', {
                  index,
                })}
                icon={<PencilLine size={20} aria-hidden="true" />}
                onClick={() => editField('amount')}
              >
                {t(amountOk ? 'review.editAmount' : 'review.enterAmount')}
              </Button>
            )}
            {dateAsk && (
              <Button
                variant="secondary"
                aria-label={t('review.editDateItem', { index })}
                icon={<PencilLine size={20} aria-hidden="true" />}
                onClick={() => editField('date')}
              >
                {t('review.editDate')}
              </Button>
            )}
            {!confirmed && !step && (
              <Button
                // on a duplicate, skipping is the main action (OMX-011)
                variant={dup ? 'primary' : 'ghost'}
                aria-label={t('review.skipItem', { index })}
                icon={<Redo2 size={20} aria-hidden="true" />}
                onClick={() => decide('skipped')}
              >
                {t('review.skip')}
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
  const stepImage = (
    <button
      ref={imageRef}
      type="button"
      className={s.stepImage}
      onClick={() => onOpenImage(item)}
      aria-label={t('review.openImage')}
    >
      <img src={item.url} alt="" />
      <span className={s.zoomBadge} aria-hidden="true">
        <ZoomIn size={14} />
      </span>
    </button>
  );

  return (
    <article
      className={cn(
        ui.card,
        s.card,
        step && s.cardStep,
        invalid && s.cardInvalid,
        item.duplicate && s.cardDup,
      )}
      aria-labelledby={titleId}
      data-testid="review-card"
      hidden={step && !active}
    >
      <h2 id={titleId} className="omx-visually-hidden">
        {t('review.itemLabel', { index, total })}
      </h2>
      {step ? (
        <>
          {stepImage}
          {verifyBox}
          {summaryRow}
        </>
      ) : (
        <>
          {summaryRow}
          {verifyBox}
        </>
      )}

      <div
        id={`${idp}-body`}
        className={s.body}
        data-expanded={expanded}
        hidden={!expanded && !isDesktop()}
      >
        <div className={s.split}>
          <button
            type="button"
            className={s.sideImage}
            onClick={() => onOpenImage(item)}
            aria-label={t('review.openImage')}
          >
            <img src={item.url} alt="" />
          </button>
          <div className={s.list}>
            <div className={ui.field}>
              <span className={ui.label}>{t('type.label')}</span>
              <TypeToggle value={d.type} onChange={setType} />
              {typeWarn && (
                <p className={ui.warnText}>
                  <TriangleAlert size={16} aria-hidden="true" />
                  {typeWarn}
                </p>
              )}
            </div>
            <Field
              id={`${idp}-amount`}
              label={t('form.amount')}
              error={err('amount')}
              warning={amountWarn}
            >
              <AmountInput
                id={`${idp}-amount`}
                value={d.amount}
                onChange={(amount) => set({ amount })}
                error={err('amount')}
                warning={amountWarn}
              />
            </Field>
            <Field
              id={`${idp}-cat`}
              label={t('categories.label')}
              error={err('categoryId')}
              warning={catWarn}
            >
              <CategoryPicker
                id={`${idp}-cat`}
                type={d.type}
                value={d.categoryId}
                onChange={(categoryId) => set({ categoryId })}
                error={err('categoryId')}
                warning={catWarn}
              />
            </Field>
            <Field id={`${idp}-date`} label={t('form.date')} error={err('date')} warning={dateWarn}>
              <DateInput
                id={`${idp}-date`}
                value={d.date}
                onChange={(date) => set({ date })}
                error={err('date')}
                warning={dateWarn}
              />
            </Field>
            <Field id={`${idp}-time`} label={t('form.time')} optional>
              <div className={controlClass()}>
                <input
                  id={`${idp}-time`}
                  type="time"
                  value={d.time}
                  onChange={(e) => set({ time: e.target.value })}
                />
              </div>
            </Field>
            <Field
              id={`${idp}-payee`}
              label={t('form.payee')}
              optional
              error={payeeErr}
              helper={
                payeeInfo && (
                  <span className={s.payeeInfo}>
                    <Info size={16} aria-hidden="true" />
                    {payeeInfo}
                  </span>
                )
              }
            >
              <div className={controlClass(payeeErr)}>
                <input
                  id={`${idp}-payee`}
                  value={d.payee}
                  maxLength={120}
                  placeholder={t('form.payeePlaceholder')}
                  aria-describedby={describedBy(`${idp}-payee`, !!(payeeErr || payeeInfo))}
                  onChange={(e) => set({ payee: e.target.value })}
                />
              </div>
            </Field>
            <Field id={`${idp}-note`} label={t('form.note')} optional error={err('note')}>
              <div className={controlClass(err('note'))}>
                <textarea
                  id={`${idp}-note`}
                  rows={2}
                  value={d.note}
                  maxLength={520}
                  onChange={(e) => set({ note: e.target.value })}
                />
              </div>
            </Field>
            <details className={s.ocr}>
              <summary>
                <FileText size={18} aria-hidden="true" />
                {t('review.ocrText')}
              </summary>
              {/* Plain text only — never HTML (OMX-031 AC2). */}
              <pre>{item.text.trim() || t('review.ocrEmpty')}</pre>
            </details>
            <div className={s.cardActions}>
              <Button
                variant="dangerGhost"
                size="sm"
                icon={<Trash2 size={18} aria-hidden="true" />}
                onClick={() => onDiscard(item)}
              >
                {t('review.discard')}
              </Button>
              {item.duplicate && (
                <Button variant="ghost" size="sm" onClick={() => onViewExisting(item)}>
                  {t('review.viewExisting')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function isDesktop(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(min-width: 1024px)').matches;
}
