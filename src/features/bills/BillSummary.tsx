/**
 * Who pays whom for one saved bill (OMX-082): where each amount comes from, copy and share,
 * marking as paid. The page around it owns the title and the back button.
 */
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Check,
  ChevronDown,
  ChevronUp,
  CircleCheck,
  Copy,
  PencilLine,
  ReceiptText,
  Share2,
  Trash2,
  TriangleAlert,
} from 'lucide-react';
import { ActionFooter } from '../../components/ActionFooter';
import { AmountText } from '../../components/AmountText';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/Feedback';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import { ME, type BillPerson, type BillResult, type StoredBill } from '../../domain/bill';
import { MINUS } from '../../domain/money';
import { useFormat } from '../../i18n/format';
import { nowIso } from '../../services/clock';
import { useBillStore } from '../../store/billStore';
import { useUiStore } from '../../store/uiStore';
import { tellNotSaved } from './session';
import {
  check,
  dishLines,
  fixStep,
  myMoney,
  oneLine,
  payments,
  type Payment,
} from './summaryModel';
import s from './BillSummary.module.css';

export interface BillSummaryProps {
  billId: string;
  /** Defaults to opening the items step of the bill. */
  onEdit?: () => void;
  /** The delete button is shown only when the page can handle it. */
  onDelete?: () => void;
}

const COLORS = ['teal', 'amber', 'olive', 'blue', 'berry', 'violet', 'neutral'];

/** A short name in full, else its first letter (not a Thai leading vowel). */
function initials(name: string): string {
  if (name.length <= (/[\u0e00-\u0e7f]/.test(name) ? 3 : 2)) return name;
  return [...name.replace(/^[เ-ไ]/, '')][0]!.toUpperCase();
}

function useText() {
  const { t } = useTranslation();
  const f = useFormat();
  return {
    t,
    date: f.date,
    amount: (satang: number) => (satang < 0 ? MINUS : '') + f.money(satang),
    name: (p: BillPerson | undefined) =>
      !p ? '' : p.id === ME ? t('bills.summary.me') : oneLine(p.name),
  };
}

export function BillSummary(props: BillSummaryProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { ready, init } = useBillStore.getState();
  if (!ready) init();
  const bill = useBillStore((st) => st.bills.find((b) => b.id === props.billId));

  if (!bill)
    return (
      <div className={ui.card}>
        <EmptyState
          icon={<ReceiptText size={44} />}
          title={t('bills.summary.notFound')}
          body={t('bills.summary.notFoundBody')}
          actions={
            <Button onClick={() => navigate('/bills')}>{t('bills.summary.backToList')}</Button>
          }
        />
      </div>
    );

  const state = check(bill);
  if (state.block) {
    const reason = {
      empty: t('bills.summary.blockEmpty'),
      missingPrice: t('bills.summary.blockMissingPrice'),
      invalid: t('bills.summary.blockInvalid'),
      mismatch: t('bills.summary.blockMismatch'),
      unassigned: t('bills.summary.blockUnassigned'),
      noPayer: t('bills.summary.blockNoPayer'),
      notConfirmed: t('bills.summary.blockNotConfirmed'),
    }[state.block];
    const step = fixStep(bill, state.block);
    return (
      <div className={ui.card}>
        <EmptyState
          icon={<TriangleAlert size={44} />}
          title={t('bills.summary.blocked')}
          body={reason}
          actions={
            <Button onClick={() => navigate(`/bills/${bill.id}?step=${step}`)}>
              {t('bills.summary.fix')}
            </Button>
          }
        />
      </div>
    );
  }
  return <Summary {...props} bill={bill} result={state.result} />;
}

function Summary({
  bill,
  result,
  onEdit,
  onDelete,
}: BillSummaryProps & { bill: StoredBill; result: BillResult }) {
  const { t, amount, date, name } = useText();
  const navigate = useNavigate();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [manual, setManual] = useState<string | null>(null);
  const toggles = useRef<Record<string, HTMLButtonElement | null>>({});

  const others = bill.people.filter((p) => p.id !== ME).map((p) => p.id);
  const person = (id: string) => bill.people.find((p) => p.id === id);
  const payer = person(bill.paidBy!);
  const payerName = name(payer);
  const list = payments(bill, result);
  const money = myMoney(bill, result);
  const title = oneLine(bill.name) || t('bills.summary.untitled');
  const changed = list.filter((p) => p.paid !== null && p.paid !== p.owed);
  /** Marked as paid before this person became the payer. */
  const stale = bill.settled[bill.paidBy!];

  const change = (p: Payment) =>
    p.due
      ? t('bills.summary.payMore', {
          name: name(person(p.id)),
          payer: payerName,
          amount: amount(p.due),
        })
      : t('bills.summary.giveBack', {
          name: name(person(p.id)),
          payer: payerName,
          amount: amount(p.refund),
        });

  /** `satang` null removes the mark. */
  const mark = (id: string, satang: number | null, announcement: string) => {
    const saved = useBillStore.getState().update(bill.id, (current) => {
      if (!current) return null; // deleted in another tab
      const settled = { ...current.settled };
      if (satang === null) delete settled[id];
      else settled[id] = { satang, at: nowIso() };
      return { ...current, settled, updatedAt: nowIso() };
    });
    if (!saved) return tellNotSaved();
    useUiStore.getState().announce(announcement);
  };

  const message = () => {
    const transfers = list.flatMap((p) => {
      const who = name(person(p.id));
      if (p.due)
        return [t('bills.summary.shareLine', { from: who, to: payerName, amount: amount(p.due) })];
      if (p.refund)
        return [
          t('bills.summary.shareLine', { from: payerName, to: who, amount: amount(p.refund) }),
        ];
      return [];
    });
    return [
      title,
      t('bills.summary.shareTotal', { amount: amount(result.totalSatang), name: payerName }),
      '',
      ...bill.people.map((p) => `${name(p)} ${amount(result.shares[p.id]!.totalSatang)}`),
      '',
      ...(transfers.length
        ? [t('bills.summary.shareTransfers'), ...transfers]
        : [t('bills.summary.allSettled')]),
    ].join('\n');
  };

  const copy = async (text: string) => {
    let done = false;
    try {
      await navigator.clipboard.writeText(text);
      done = true;
    } catch {
      // no clipboard API (old browser, plain http): try the older way
      const focused = document.activeElement as HTMLElement | null;
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try {
        done = document.execCommand('copy');
      } catch {
        done = false;
      }
      area.remove();
      focused?.focus();
    }
    setManual(done ? null : text);
    useUiStore.getState().showToast({
      message: done ? t('bills.summary.copied') : t('bills.summary.copyFailed'),
      variant: done ? 'success' : 'warning',
    });
  };

  const share = async () => {
    const text = message();
    if (typeof navigator.share !== 'function') return copy(text);
    try {
      await navigator.share({ text });
    } catch (error) {
      // closing the share sheet is not an error
      if ((error as { name?: string } | null)?.name !== 'AbortError') await copy(text);
    }
  };

  return (
    <div className={s.stack}>
      <section className={ui.card}>
        <h2 className={s.title}>{title}</h2>
        <p className={s.big}>
          <AmountText text={amount(result.totalSatang)} />
        </p>
        <p className={ui.muted}>
          {date(bill.date)}{' '}
          {bill.paidBy === ME
            ? t('bills.summary.iPaidAll')
            : t('bills.summary.theyPaidAll', { name: payerName })}
        </p>
        <dl className={s.money}>
          <div>
            <dt>{t('bills.summary.myShare')}</dt>
            <dd>{amount(money.share)}</dd>
          </div>
          {bill.paidBy === ME ? (
            <div>
              <dt>{t('bills.summary.toGet')}</dt>
              <dd className={s.get} data-testid="to-get">
                {amount(money.toGet)}
              </dd>
            </div>
          ) : (
            <div>
              <dt>{t('bills.summary.toPay')}</dt>
              <dd className={s.pay} data-testid="to-pay">
                {amount(money.toPay)}
              </dd>
            </div>
          )}
          {bill.paidBy === ME && money.toPay > 0 && (
            <div>
              <dt>{t('bills.summary.toReturn')}</dt>
              <dd className={s.pay}>{amount(money.toPay)}</dd>
            </div>
          )}
          {bill.paidBy !== ME && money.toGet > 0 && (
            <div>
              <dt>{t('bills.summary.toGet')}</dt>
              <dd className={s.get}>{amount(money.toGet)}</dd>
            </div>
          )}
        </dl>
      </section>

      {(changed.length > 0 || stale) && (
        <div className={s.warning} role="status">
          <TriangleAlert size={18} aria-hidden="true" />
          <div>
            <p>{t('bills.summary.changed')}</p>
            {changed.map((p) => (
              <p key={p.id}>{change(p)}</p>
            ))}
            {stale && (
              <>
                <p>
                  {t('bills.summary.payerChanged', {
                    name: payerName,
                    amount: amount(stale.satang),
                  })}
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => mark(bill.paidBy!, null, t('bills.summary.markRemoved'))}
                >
                  {t('bills.summary.removeMark')}
                </Button>
              </>
            )}
          </div>
        </div>
      )}

      <ul className={cn(ui.card, s.list)}>
        {bill.people.map((p) => {
          const share = result.shares[p.id]!;
          const who = name(p);
          const pay = list.find((x) => x.id === p.id);
          const expanded = !!open[p.id];
          const color = p.id === ME ? 'primary' : COLORS[others.indexOf(p.id) % COLORS.length];
          const markLabel =
            bill.paidBy === ME
              ? t('bills.summary.gotMoney')
              : p.id === ME
                ? t('bills.summary.iHavePaid')
                : t('bills.summary.markPaid');
          const toggleLabel = pay?.paid == null ? markLabel : t('bills.summary.undo');
          return (
            <li key={p.id} data-testid="summary-person">
              <button
                type="button"
                className={s.row}
                aria-expanded={expanded}
                onClick={() => setOpen((o) => ({ ...o, [p.id]: !o[p.id] }))}
              >
                <span className={s.avatar} data-color={color} aria-hidden="true">
                  {initials(who)}
                </span>
                <span className={s.rowMain}>
                  <b>{who}</b>
                  <span className={ui.helper}>
                    {p.id === bill.paidBy
                      ? t('bills.summary.paidShop')
                      : t('bills.summary.paysTo', { name: payerName })}
                  </span>
                </span>
                <b className={s.num}>{amount(share.totalSatang)}</b>
                {expanded ? (
                  <ChevronUp size={20} aria-hidden="true" />
                ) : (
                  <ChevronDown size={20} aria-hidden="true" />
                )}
              </button>
              {expanded && <Breakdown bill={bill} result={result} person={p.id} />}
              {pay && (
                <div className={s.actions}>
                  {pay.paid !== null && (
                    <span key="state" className={pay.paid === pay.owed ? s.done : s.differs}>
                      {pay.paid === pay.owed && <Check size={16} aria-hidden="true" />}
                      {t('bills.summary.paid', { amount: amount(pay.paid) })}
                      {pay.due > 0 &&
                        ` · ${t('bills.summary.dueMore', { amount: amount(pay.due) })}`}
                      {pay.refund > 0 &&
                        ` · ${t('bills.summary.dueBack', { amount: amount(pay.refund) })}`}
                    </span>
                  )}
                  {pay.paid !== null && pay.paid !== pay.owed && (
                    <Button
                      key="settle"
                      variant="secondary"
                      size="sm"
                      aria-label={`${pay.due ? t('bills.summary.settleMore') : t('bills.summary.settleBack')} (${who})`}
                      onClick={() => {
                        mark(p.id, pay.owed, t('bills.summary.announceSettled', { name: who }));
                        toggles.current[p.id]?.focus();
                      }}
                    >
                      {pay.due ? t('bills.summary.settleMore') : t('bills.summary.settleBack')}
                    </Button>
                  )}
                  <Button
                    key="toggle"
                    ref={(el) => {
                      toggles.current[p.id] = el;
                    }}
                    className={s.toggle}
                    variant={pay.paid === null ? 'secondary' : 'ghost'}
                    size="sm"
                    aria-label={`${toggleLabel} (${who})`}
                    onClick={() =>
                      pay.paid === null
                        ? mark(
                            p.id,
                            pay.owed,
                            t('bills.summary.announcePaid', {
                              name: who,
                              amount: amount(pay.owed),
                            }),
                          )
                        : mark(p.id, null, t('bills.summary.announceUnpaid', { name: who }))
                    }
                  >
                    {toggleLabel}
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className={s.good}>
        <CircleCheck size={18} aria-hidden="true" />
        {t('bills.summary.addsUp', { amount: amount(result.totalSatang) })}
      </p>
      <p className={ui.helper}>{t('bills.summary.notInExpenses')}</p>
      <div className={s.two}>
        <Button
          variant="secondary"
          icon={<PencilLine size={20} aria-hidden="true" />}
          onClick={onEdit ?? (() => navigate(`/bills/${bill.id}?step=items`))}
        >
          {t('bills.summary.edit')}
        </Button>
        {onDelete && (
          <Button
            variant="dangerGhost"
            icon={<Trash2 size={20} aria-hidden="true" />}
            onClick={onDelete}
          >
            {t('bills.summary.delete')}
          </Button>
        )}
      </div>

      {manual !== null && (
        <label className={s.manual}>
          {t('bills.summary.manualLabel')}
          <textarea readOnly rows={10} value={manual} onFocus={(e) => e.target.select()} />
        </label>
      )}

      <ActionFooter className={s.footer}>
        <div className={s.two}>
          <Button
            variant="secondary"
            icon={<Copy size={20} aria-hidden="true" />}
            onClick={() => void copy(message())}
          >
            {t('bills.summary.copy')}
          </Button>
          <Button icon={<Share2 size={20} aria-hidden="true" />} onClick={() => void share()}>
            {t('bills.summary.share')}
          </Button>
        </div>
      </ActionFooter>
    </div>
  );
}

function Breakdown({
  bill,
  result,
  person,
}: {
  bill: StoredBill;
  result: BillResult;
  person: string;
}) {
  const { t, amount } = useText();
  const share = result.shares[person]!;
  const { serviceChargeBp = 0, vatBp = 700 } = bill.charges;
  const line = (key: string, label: string, satang: number, className?: string) => (
    <div key={key} className={className}>
      <dt>{label}</dt>
      <dd>{amount(satang)}</dd>
    </div>
  );
  const optional = (key: string, label: string, satang: number) =>
    satang !== 0 && line(key, label, satang);
  return (
    <dl className={s.why}>
      {dishLines(bill, person, share.foodGrossSatang).map((d) =>
        line(
          d.id,
          `${d.name || t('bills.summary.unnamedItem')}${d.part ? ` (${d.part})` : ''}`,
          d.satang,
        ),
      )}
      {line('food', t('bills.summary.food'), share.foodGrossSatang, s.rule)}
      {optional('item', t('bills.summary.itemDiscount'), -share.itemDiscountSatang)}
      {optional('coupon', t('bills.summary.coupon'), -share.personalDiscountSatang)}
      {optional('bill', t('bills.summary.billDiscount'), -share.billDiscountSatang)}
      {optional(
        'sc',
        t('bills.summary.service', { rate: serviceChargeBp / 100 }),
        share.serviceChargeSatang,
      )}
      {optional('vat', t('bills.summary.vat', { rate: vatBp / 100 }), share.vatSatang)}
      {optional('round', t('bills.summary.rounding'), share.roundingSatang)}
      {line('total', t('bills.summary.total'), share.totalSatang, s.total)}
      {result.vatIncludedInPrices && (
        <div>
          <dt>{t('bills.summary.vatIncluded')}</dt>
        </div>
      )}
    </dl>
  );
}
