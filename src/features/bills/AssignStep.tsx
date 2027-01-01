/** Step 2: pick a person, then tap what they ate (OMX-080). Same layout as bill-split #4.x. */
import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, CircleAlert, CircleCheck, SlidersHorizontal, UserPlus, Users } from 'lucide-react';
import { ActionFooter } from '../../components/ActionFooter';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import type { DraftItem, StoredBill } from '../../domain/bill';
import { useUiStore } from '../../store/uiStore';
import type { Update } from './BillPage';
import { ALL, hasDish, restoreShares, splitEqually, tapDish, type TakenAway } from './edits';
import { useBackCloses } from './hooks';
import { grossOf, netOf, splitItem, type Evaluation } from './model';
import { Avatar, personColor, useBillFormat, Warning } from './parts';
import { PeopleSheet, RatioSheet } from './sheets';
import s from './bills.module.css';

type Sheet = { kind: 'people' } | { kind: 'ratio'; itemId: string };

function Eaters({ item, bill }: { item: DraftItem; bill: StoredBill }) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const eaters = bill.people.filter((p) => (item.shares[p.id] ?? 0) > 0);
  const weights = eaters.map((p) => item.shares[p.id]!);
  const even = weights.every((w) => w === weights[0]);
  const all = eaters.length === bill.people.length && eaters.length > 1;
  if (!eaters.length)
    return grossOf(item) ? (
      <span className={cn(s.eaters, s.nobody)}>
        <CircleAlert size={16} aria-hidden="true" />
        {t('bills.nobody')}
      </span>
    ) : (
      <span className={s.eaters}>{t('bills.free')}</span>
    );
  const each = Math.max(...splitItem(item, bill.people));
  return (
    <span className={s.eaters}>
      {!(all && even) && (
        <span className={s.avatars}>
          {eaters.map((p) => (
            <Avatar key={p.id} name={f.person(p)} color={personColor(bill.people, p.id)} small />
          ))}
        </span>
      )}
      <span>
        {eaters.length === 1 ? (
          f.person(eaters[0])
        ) : even ? (
          <>
            {!all && (
              <span className="omx-visually-hidden">{eaters.map(f.person).join(', ')} </span>
            )}
            {t(all ? 'bills.everyoneEach' : 'bills.eachAmount', { amount: f.amount(each) })}
          </>
        ) : (
          eaters.map((p) => `${f.person(p)} ${item.shares[p.id]}`).join(' : ')
        )}
      </span>
    </span>
  );
}

export function AssignStep({
  bill,
  evaluation,
  update,
  takenAway,
  onJoin,
  onNext,
  onItems,
}: {
  bill: StoredBill;
  evaluation: Evaluation;
  update: Update;
  takenAway: TakenAway;
  onJoin: (person: string) => void;
  onNext: () => void;
  onItems: () => void;
}) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const { people, items } = bill;
  const { result, open, block } = evaluation;
  const [chosen, setBrush] = useState(people[0]?.id ?? ALL);
  const brush = chosen === ALL || people.some((p) => p.id === chosen) ? chosen : people[0]!.id;
  // Nobody to share with yet: start with the names.
  const [sheet, setSheet] = useState<Sheet | null>(people.length < 2 ? { kind: 'people' } : null);
  useBackCloses(!!sheet, () => setSheet(null));
  const peopleButton = useRef<HTMLButtonElement>(null);
  const closed = !sheet;
  const wasOpen = useRef(false);
  useEffect(() => {
    // The sheet that opens by itself has no button to give the focus back to (BUG-067).
    if (closed && wasOpen.current && document.activeElement === document.body)
      peopleButton.current?.focus();
    wasOpen.current = !closed;
  }, [closed]);
  const list = useRef<HTMLUListElement>(null);
  const tray = useRef<HTMLDivElement>(null);

  // Messages and keyboard scrolling stay clear of the tray, whatever the text size.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const measure = () => {
      const bar = tray.current;
      if (!bar) return;
      root.style.setProperty('--omx-tray-h', `${bar.offsetHeight}px`);
      // With few dishes the tray sits higher than where it sticks: messages go above it there
      // too (BUG-074), but never so high that they leave the screen.
      const { top, bottom } = bar.getBoundingClientRect();
      const lift = window.innerHeight - parseFloat(getComputedStyle(bar).bottom) - bottom;
      const message = document.querySelector<HTMLElement>('[data-testid="toast"]');
      const room = top - (message?.offsetHeight ?? 0) - 24;
      root.style.setProperty('--omx-tray-lift', `${Math.max(0, Math.min(lift, room))}px`);
    };
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(tray.current!);
    observer?.observe(tray.current!.parentElement!);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    // A new message: measure once the page behind it has its new layout.
    const unsubscribe = useUiStore.subscribe(() => requestAnimationFrame(measure));
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
      unsubscribe();
      root.style.removeProperty('--omx-tray-h');
      root.style.removeProperty('--omx-tray-lift');
    };
  }, []);

  const give = (id: string) => update(tapDish(id, brush, takenAway));

  /** "Not saved" shows under an open sheet, so the sheet makes way for it. */
  const updateFromSheet: Update = (change) => {
    const saved = update(change);
    if (!saved) setSheet(null);
    return saved;
  };

  const splitAll = () => {
    let before = bill;
    const saved = update((b) => {
      before = b;
      return splitEqually(b);
    });
    if (!saved) return;
    useUiStore.getState().showToast({
      message: t('bills.splitDone'),
      variant: 'success',
      action: {
        label: t('common.undo'),
        onAction: () => update(restoreShares(before)),
      },
    });
  };

  const findOpen = () => {
    const row = list.current?.children[open[0]!];
    row?.scrollIntoView({ block: 'center' });
    row?.querySelector('button')?.focus({ preventScroll: true });
  };

  // Keyboard focus must not end up behind the tray (WCAG 2.4.11); a tap must not move the page.
  const keepVisible = (e: FocusEvent) => {
    if (e.target.matches(':focus-visible')) e.target.scrollIntoView({ block: 'nearest' });
  };

  const ratioItem = sheet?.kind === 'ratio' ? items.find((i) => i.id === sheet.itemId) : undefined;
  const total = result ? result.totalSatang : 0;

  return (
    <>
      <div className={s.assign}>
        <p className={ui.helper}>{t('bills.assignHint')}</p>
        <div className={s.assignTools}>
          <Button
            variant="secondary"
            icon={<Users size={20} aria-hidden="true" />}
            onClick={splitAll}
          >
            {t('bills.splitEqually')}
          </Button>
          <Button
            ref={peopleButton}
            variant="secondary"
            icon={<UserPlus size={20} aria-hidden="true" />}
            onClick={() => setSheet({ kind: 'people' })}
          >
            {t('bills.people')}
          </Button>
        </div>
        <ul className={cn(s.plainList, s.dishes)} ref={list} onFocus={keepVisible}>
          {items.map((item, index) => {
            const on = hasDish(item, brush, people);
            const name = item.name || t('bills.noItemName');
            return (
              <li
                key={item.id}
                className={cn(s.dish, on && s.dishTaken, open.includes(index) && s.dishOpen)}
                data-testid="bill-dish"
              >
                <button
                  type="button"
                  className={s.dishMain}
                  aria-pressed={on}
                  onClick={() => give(item.id)}
                >
                  <span className={s.tick} aria-hidden="true">
                    <Check size={18} />
                  </span>
                  <span className={s.dishText}>
                    <span className={s.dishName}>
                      {name}
                      {item.qty > 1 && <span className={ui.muted}> ×{item.qty}</span>}
                    </span>
                    <Eaters item={item} bill={bill} />
                  </span>
                  <b className={s.num}>{f.amount(netOf(item))}</b>
                </button>
                <button
                  type="button"
                  className={s.dishRatio}
                  aria-label={t('bills.portions', { name })}
                  onClick={() => setSheet({ kind: 'ratio', itemId: item.id })}
                >
                  <SlidersHorizontal size={20} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
        {!open.length &&
          result?.warnings.map(
            (w) =>
              w.type === 'couponSpread' && (
                <Warning key={w.person}>
                  {t('bills.couponSpread', {
                    name: f.person(people.find((p) => p.id === w.person)),
                    amount: f.amount(w.satang),
                  })}
                </Warning>
              ),
          )}
        <div className={s.trayBar} ref={tray}>
          <div className={s.tray} role="group" aria-label={t('bills.givingTo')}>
            <button type="button" aria-pressed={brush === ALL} onClick={() => setBrush(ALL)}>
              <span className={s.avatar} data-color="neutral" aria-hidden="true">
                <Users size={18} />
              </span>
              <span className={s.trayName}>{t('bills.everyone')}</span>
              <span className={s.num}>
                {f.amount(total - (result?.unassignedTotalSatang ?? 0))}
              </span>
            </button>
            {people.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={brush === p.id}
                onClick={() => setBrush(p.id)}
              >
                <Avatar name={f.person(p)} color={personColor(people, p.id)} />
                <span className={s.trayName}>{f.person(p)}</span>
                <span className={s.num}>{f.amount(result?.shares[p.id]?.totalSatang ?? 0)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ActionFooter className={cn(s.footer, s.footerUnderTray)}>
        <div role="status" className={s.footerStatus}>
          {block ? (
            <Warning>{t('bills.itemsChanged')}</Warning>
          ) : open.length ? (
            <p className={s.openText}>
              {t('bills.openItems', {
                count: open.length,
                amount: f.amount(result?.unassignedSatang ?? 0),
              })}
            </p>
          ) : (
            <p className={s.good}>
              <CircleCheck size={18} aria-hidden="true" />
              {t('bills.allGiven', { amount: f.amount(total) })}
            </p>
          )}
        </div>
        {block ? (
          <Button variant="secondary" block onClick={onItems}>
            {t('bills.backToItems')}
          </Button>
        ) : open.length ? (
          <Button variant="secondary" block onClick={findOpen}>
            {t('bills.findOpen')}
          </Button>
        ) : (
          <Button block onClick={onNext}>
            {t('bills.toPayer')}
          </Button>
        )}
      </ActionFooter>

      <Modal
        open={!!sheet}
        onClose={() => setSheet(null)}
        title={
          ratioItem
            ? `${ratioItem.name || t('bills.noItemName')} ${f.amount(netOf(ratioItem))}`
            : t('bills.peopleTitle')
        }
        variant="sheet"
      >
        {sheet?.kind === 'ratio' && (
          <RatioSheet
            bill={bill}
            update={updateFromSheet}
            itemId={sheet.itemId}
            onClose={() => setSheet(null)}
          />
        )}
        {sheet?.kind === 'people' && (
          <PeopleSheet
            bill={bill}
            update={updateFromSheet}
            onJoin={onJoin}
            onClose={() => setSheet(null)}
          />
        )}
      </Modal>
    </>
  );
}
