/** Review screen (OMX-012a/b): edit, select, save atomically; image viewer; leave guard. */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useBlocker, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ChevronLeft,
  CircleAlert,
  CircleCheck,
  ImageUp,
  PencilLine,
  ScanText,
  TriangleAlert,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PageHeader } from '../../app/PageHeader';
import { Button, IconButton } from '../../components/Button';
import { ConfirmDialog, Modal } from '../../components/Modal';
import { EmptyState } from '../../components/Feedback';
import { TransactionRow } from '../../components/TransactionRow';
import { ActionFooter } from '../../components/ActionFooter';
import {
  isItemValid,
  isReadyToSave,
  processingCount,
  reviewableItems,
  useQueueStore,
  type QueueItem,
} from '../../store/queueStore';
import { useAppStore } from '../../store/appStore';
import { useUiStore } from '../../store/uiStore';
import { useBeforeUnload } from '../add/useBeforeUnload';
import { ReviewCard } from './ReviewCard';
import { categoryNeedsCheck } from '../../domain/slip/needsReview';
import { cn } from '../../components/cn';
import { useIsDesktop } from '../../app/useMediaQuery';
import { StepActions, StepStrip, StepSummary, SUMMARY_TITLE_ID } from './ReviewSteps';
import { SUMMARY, nextStep, resolveStep } from './stepModel';
import ui from '../../components/ui.module.css';
import s from './review.module.css';

function ImageViewer({ item, onClose }: { item: QueueItem | null; onClose: () => void }) {
  const { t } = useTranslation();
  const [zoom, setZoom] = useState(1);
  return (
    <Modal open={!!item} onClose={onClose} title={t('review.imageDialogTitle')} variant="sheet">
      {item && (
        <div className={s.viewer}>
          <div className={ui.row}>
            <IconButton
              label={t('review.zoomOut')}
              disabled={zoom <= 1}
              onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
            >
              <ZoomOut size={22} aria-hidden="true" />
            </IconButton>
            <IconButton
              label={t('review.zoomIn')}
              disabled={zoom >= 4}
              onClick={() => setZoom((z) => Math.min(4, z + 0.5))}
            >
              <ZoomIn size={22} aria-hidden="true" />
            </IconButton>
          </div>
          <div className={s.viewerFrame}>
            <img src={item.url} alt={item.name} style={{ width: `${zoom * 100}%` }} />
          </div>
        </div>
      )}
    </Modal>
  );
}

export function ReviewPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const items = useQueueStore((st) => st.items);
  const saveConfirmed = useQueueStore((st) => st.saveConfirmed);
  const discard = useQueueStore((st) => st.discard);
  const setDecision = useQueueStore((st) => st.setDecision);
  const transactions = useAppStore((st) => st.transactions);
  const showToast = useUiStore((st) => st.showToast);

  // BUG-076: say why slips left the list or need a check again, once the user looks at this tab.
  useEffect(() => {
    let tell: (() => void) | null = null;
    const onVisible = () => {
      if (document.visibilityState !== 'visible' || !tell) return;
      tell();
      tell = null;
    };
    const stop = useQueueStore.subscribe((now, before) => {
      if (!now.savedElsewhere || now.savedElsewhere === before.savedElsewhere) return;
      const { count } = now.savedElsewhere;
      tell = () => showToast({ message: t('review.savedElsewhere', { count }), variant: 'info' });
      onVisible();
    });
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [showToast, t]);

  const reviewable = reviewableItems(items);
  const stillProcessing = processingCount(items);
  const [savedAny, setSavedAny] = useState(false);
  const failedAll =
    !savedAny &&
    items.length > 0 &&
    reviewable.length === 0 &&
    stillProcessing === 0 &&
    items.every((i) => i.status === 'failed' || i.status === 'cancelled');
  // OMX-060a + BUG-029: one decision per slip; the save button counts exactly the "confirmed" of
  // the summary (AC5), skipped and pending slips stay in Review (AC6).
  const ready = reviewable.filter(isReadyToSave);
  const skippedCount = reviewable.filter((i) => i.decision === 'skipped').length;
  const pending = reviewable.filter((i) => !isReadyToSave(i) && i.decision !== 'skipped');
  const invalidReady = ready.filter((i) => !isItemValid(i)).length;
  const canSave = ready.length > 0 && invalidReady === 0;
  const allDecided = reviewable.length > 0 && pending.length === 0;

  /**
   * "ไปใบที่ยังไม่ตรวจ": the next pending card after the last card that held focus, else the first.
   * Tracked in a ref — pressing the footer button moves focus out of the card before onClick runs.
   */
  const lastCard = useRef<string | null>(null);
  const trackCard = (target: EventTarget) => {
    const hit = reviewable.find((i) =>
      document
        .getElementById(`rv-${i.id}-verify`)
        ?.closest('article')
        ?.contains(target as Node),
    );
    if (hit) lastCard.current = hit.id;
  };
  const goToNextPending = () => {
    const at = reviewable.findIndex((i) => i.id === lastCard.current);
    const next = pending.find((i) => reviewable.indexOf(i) > at) ?? pending[0];
    const el = next && document.getElementById(`rv-${next.id}-verify`);
    if (!el) return;
    lastCard.current = next.id;
    el.scrollIntoView?.({ block: 'center' });
    el.focus({ preventScroll: true });
  };

  // OMX-060b: below 1024px one slip at a time (status strip, image, amount box, footer actions).
  const stepMode = !useIsDesktop();
  const [chosen, setChosen] = useState<string | null>(null);
  const current = stepMode ? resolveStep(reviewable, chosen) : null;
  const currentItem =
    current && current !== SUMMARY ? reviewable.find((i) => i.id === current) : undefined;
  const moved = useRef(false);
  // BUG-046: the slip on screen changes only when the user moves on (or it is saved / discarded).
  // Without this, "first slip still to check" is worked out again on every edit and can jump away.
  // BUG-044: a summary nobody asked for (only skipped top-ups read so far) is not kept, so the next
  // slip that finishes reading and needs a check is shown.
  useEffect(() => {
    if (current) setChosen((prev) => (prev === null && current === SUMMARY ? null : current));
  }, [current]);
  const goTo = (step: string) => {
    moved.current = true;
    setChosen(step);
  };
  // A new slip starts at the top of the page; if the button that moved us is gone, focus lands on
  // the new slip's amount box (or the summary heading) instead of <body> (WCAG 2.4.3).
  useLayoutEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    (document.scrollingElement ?? document.documentElement).scrollTop = 0;
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest('[hidden]')) return;
    const target = document.getElementById(
      current === SUMMARY ? SUMMARY_TITLE_ID : `rv-${current}-verify`,
    );
    target?.focus({ preventScroll: true });
  }, [current]);
  const decideStep = (item: QueueItem, decision: 'confirmed' | 'skipped') => {
    setDecision(item.id, decision);
    goTo(nextStep(reviewableItems(useQueueStore.getState().items), item.id));
  };

  // First card needing attention starts expanded.
  const firstAttention = useMemo(
    () =>
      reviewable.find(
        (i) =>
          !isItemValid(i) ||
          i.parsed?.confidence !== 'high' ||
          (i.parsed && categoryNeedsCheck(i.parsed)),
      )?.id ?? reviewable[0]?.id,
    // only on first render
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  // Forms the user opened or closed; every other form follows opensForm(). BUG-037: that is worked
  // out per slip, not once on mount, so a slip still being read when Review opened is covered too.
  const [toggled, setToggled] = useState<ReadonlyMap<string, boolean>>(new Map());
  const isExpanded = (item: QueueItem) =>
    toggled.get(item.id) ?? (stepMode ? opensForm(item) : item.id === firstAttention);
  const [showErrors, setShowErrors] = useState(false);
  const [viewer, setViewer] = useState<QueueItem | null>(null);
  const [toDiscard, setToDiscard] = useState<QueueItem | null>(null);
  const [existing, setExisting] = useState<QueueItem | null>(null);
  const allowLeave = useRef(false);

  const unsaved = reviewable.length > 0;
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      unsaved &&
      !allowLeave.current &&
      currentLocation.pathname !== nextLocation.pathname &&
      nextLocation.pathname !== '/add',
  );
  useBeforeUnload(unsaved);

  const save = async () => {
    setShowErrors(true);
    if (!canSave) return;
    const r = await saveConfirmed();
    if (!r.ok) return; // storage banner (OMX-012a AC7)
    setSavedAny(true);
    const parts = [
      r.saved > 0 && t('review.saved', { count: r.saved }),
      r.already > 0 && t('review.alreadySaved', { count: r.already }),
      r.unsure > 0 && t('review.maybeSaved', { count: r.unsure }),
    ];
    showToast({
      message: parts.filter(Boolean).join(' · '),
      variant: r.unsure ? 'warning' : r.already ? 'info' : 'success',
      action: {
        label: t('review.savedAction'),
        onAction: () => {
          allowLeave.current = true;
          navigate('/transactions');
        },
      },
    });
    if (useQueueStore.getState().items.filter((i) => i.status === 'done').length === 0) {
      allowLeave.current = true;
    }
  };

  const existingTx =
    existing?.duplicate && !existing.duplicate.existingId.startsWith('queue:')
      ? transactions.find((tx) => tx.id === existing.duplicate!.existingId)
      : undefined;
  const reasonId = 'review-save-reason';
  const hintId = 'review-save-hint';

  return (
    <>
      <PageHeader
        title={t('review.title')}
        showLang={false}
        lead={
          <IconButton label={t('common.back')} onClick={() => navigate('/add')}>
            <ChevronLeft size={24} aria-hidden="true" />
          </IconButton>
        }
        trailing={
          reviewable.length > 0 ? (
            <span className={ui.muted}>
              {t('transactions.results', { count: reviewable.length })}
            </span>
          ) : undefined
        }
      />
      {failedAll ? (
        <div className={ui.card}>
          <EmptyState
            icon={<ScanText size={40} />}
            title={t('empty.reviewAllFailed.title')}
            body={t('empty.reviewAllFailed.body')}
            actions={
              <>
                <Button
                  icon={<PencilLine size={20} aria-hidden="true" />}
                  onClick={() => navigate('/transactions/new')}
                >
                  {t('empty.reviewAllFailed.action')}
                </Button>
                <Button
                  variant="secondary"
                  icon={<ImageUp size={20} aria-hidden="true" />}
                  onClick={() => navigate('/add')}
                >
                  {t('empty.reviewAllFailed.secondary')}
                </Button>
              </>
            }
          />
        </div>
      ) : reviewable.length === 0 && stillProcessing === 0 ? (
        <div className={ui.card}>
          <EmptyState
            icon={<CircleCheck size={40} />}
            title={t('empty.reviewNothing.title')}
            body={t('empty.reviewNothing.body')}
            actions={
              <Button onClick={() => navigate('/transactions')}>
                {t('empty.reviewNothing.action')}
              </Button>
            }
          />
        </div>
      ) : (
        <>
          {/* BUG-036: with a slip on a phone its amount box says what to do; the space goes to the
              slip image and the amount */}
          {!currentItem && <p className={s.intro}>{t('review.intro')}</p>}
          {stillProcessing > 0 && (
            <p className={s.processing} aria-live="polite">
              <span className={ui.spinner} aria-hidden="true" />
              {t('review.stillProcessing', { count: stillProcessing })}
            </p>
          )}
          {stepMode && current && (
            <StepStrip
              items={reviewable}
              current={current}
              pendingCount={pending.length}
              onGo={goTo}
            />
          )}
          {stepMode && current === SUMMARY && (
            <StepSummary
              items={reviewable}
              confirmed={ready.length}
              skipped={skippedCount}
              pending={pending.length}
              onGo={goTo}
            />
          )}
          <div className={s.list} onFocus={(e) => trackCard(e.target)}>
            {reviewable.map((item, i) => (
              <ReviewCard
                key={item.id}
                mode={stepMode ? 'step' : 'list'}
                active={item.id === current}
                item={item}
                index={i + 1}
                total={reviewable.length}
                expanded={isExpanded(item)}
                showErrors={showErrors}
                onToggle={() => {
                  const open = !isExpanded(item);
                  setToggled((prev) => new Map(prev).set(item.id, open));
                }}
                onOpenImage={setViewer}
                onDiscard={setToDiscard}
                onViewExisting={setExisting}
              />
            ))}
          </div>
          <ActionFooter className={s.footer}>
            <div className={s.footerInner}>
              {/* AC7: only this summary line is live — never the warnings or the hint below */}
              <p
                className={cn(s.confirmStatus, allDecided && s.confirmStatusDone)}
                role="status"
                aria-live="polite"
                data-testid="confirm-status"
              >
                {allDecided ? (
                  <CircleCheck size={18} aria-hidden="true" />
                ) : (
                  <TriangleAlert size={18} aria-hidden="true" />
                )}
                <span>
                  {t('review.decisionSummary', {
                    confirmed: ready.length,
                    skipped: skippedCount,
                    pending: pending.length,
                  })}
                </span>
              </p>
              {currentItem ? (
                <StepActions
                  item={currentItem}
                  index={reviewable.indexOf(currentItem) + 1}
                  othersPending={pending.some((i) => i.id !== currentItem.id)}
                  onDecide={decideStep}
                  onNext={() => goTo(nextStep(reviewable, currentItem.id))}
                />
              ) : (
                <>
                  <p id={hintId} className={s.hint}>
                    {t('review.unconfirmedHint')}
                  </p>
                  {!canSave && (
                    <p id={reasonId} className={s.reason}>
                      <CircleAlert size={16} aria-hidden="true" />
                      {ready.length === 0
                        ? t('review.noneConfirmed')
                        : t('review.needsFixing', { count: invalidReady })}
                    </p>
                  )}
                  <div className={s.footerRow}>
                    {pending.length > 0 && (
                      <Button
                        variant="ghost"
                        onClick={stepMode ? () => goTo(pending[0]!.id) : goToNextPending}
                      >
                        {t('review.nextToCheck', { count: pending.length })}
                      </Button>
                    )}
                    <Button
                      disabled={!canSave}
                      aria-describedby={canSave ? hintId : `${hintId} ${reasonId}`}
                      onClick={() => void save()}
                      data-testid="save-confirmed"
                    >
                      {t('review.saveCount', { count: ready.length })}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </ActionFooter>
        </>
      )}

      <ImageViewer item={viewer} onClose={() => setViewer(null)} />
      <Modal open={!!existing} onClose={() => setExisting(null)} title={t('review.existingTitle')}>
        {existingTx ? (
          <TransactionRow tx={existingTx} />
        ) : (
          <p className={ui.muted}>{t('review.possibleDuplicate')}</p>
        )}
        <div className={ui.dialogActions}>
          <Button variant="secondary" onClick={() => setExisting(null)}>
            {t('common.close')}
          </Button>
        </div>
      </Modal>
      <ConfirmDialog
        open={!!toDiscard}
        destructive
        title={t('review.discardTitle')}
        body={t('review.discardBody')}
        confirmLabel={t('review.discardConfirm')}
        cancelLabel={t('common.cancel')}
        onConfirm={() => {
          if (toDiscard) discard(toDiscard.id);
          setToDiscard(null);
        }}
        onCancel={() => setToDiscard(null)}
      />
      <ConfirmDialog
        open={blocker.state === 'blocked'}
        destructive
        title={t('review.leaveTitle')}
        body={t('review.leaveBody')}
        confirmLabel={t('review.leaveConfirm')}
        cancelLabel={t('review.stay')}
        onConfirm={() => blocker.proceed?.()}
        onCancel={() => blocker.reset?.()}
      />
    </>
  );
}

/**
 * OMX-060b (audit §6): on a phone, a slip with no / an unusual amount or low confidence opens its
 * edit form; the rest need one tap. Desktop opens the first card needing attention instead.
 */
function opensForm({ parsed }: QueueItem): boolean {
  return (
    !!parsed && (parsed.flags.noAmount || parsed.flags.amountUnusual || parsed.confidence === 'low')
  );
}
