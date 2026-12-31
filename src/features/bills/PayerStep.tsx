/** Step 3: who paid the shop (OMX-080 AC5). Same layout as bill-split #5.x, without expenses yet. */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Info } from 'lucide-react';
import { ActionFooter } from '../../components/ActionFooter';
import { AmountText } from '../../components/AmountText';
import { Button } from '../../components/Button';
import { ConfirmDialog } from '../../components/Modal';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import { billMoney, ME, toBillInput, type BillPerson, type StoredBill } from '../../domain/bill';
import type { Update } from './BillPage';
import { withPayer } from './edits';
import type { Evaluation, Step } from './model';
import { Avatar, personColor, useBillFormat, Warning } from './parts';
import s from './bills.module.css';

export function NotInExpenses() {
  const { t } = useTranslation();
  return (
    <p className={s.info}>
      <Info size={18} aria-hidden="true" />
      <span>{t('bills.notInExpenses')}</span>
    </p>
  );
}

export function PayerStep({
  bill,
  evaluation,
  update,
  onNext,
  onFix,
}: {
  bill: StoredBill;
  evaluation: Evaluation;
  update: Update;
  onNext: () => void;
  onFix: (step: Step) => void;
}) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const { result, block, open } = evaluation;
  const fix: Step | null = block ? 'items' : open.length ? 'assign' : null;
  // The user can pay for friends without having eaten.
  const people = bill.people.some((p) => p.id === ME)
    ? bill.people
    : [{ id: ME, name: '' }, ...bill.people];
  const payer = bill.people.find((p) => p.id === bill.paidBy);
  const money = result && payer ? billMoney(toBillInput(bill), result, ME) : null;

  /** Chosen while payments to the previous payer are marked: ask first. */
  const [asking, setAsking] = useState<BillPerson | null>(null);
  const marked = bill.people.filter((p) => bill.settled[p.id]);

  const setPayer = (p: BillPerson) => update(withPayer(p));
  const choose = (p: BillPerson) => {
    if (p.id === bill.paidBy) return;
    if (marked.length) setAsking(p);
    else setPayer(p);
  };

  return (
    <>
      <div className={s.stack}>
        <div className={s.payers} role="group" aria-label={t('bills.payerTitle')}>
          {people.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === bill.paidBy}
              onClick={() => choose(p)}
            >
              <Avatar name={f.person(p)} color={personColor(people, p.id)} />
              <span className={s.pillText}>{f.person(p)}</span>
              {p.id === bill.paidBy && <Check size={20} aria-hidden="true" />}
            </button>
          ))}
        </div>
        {money && payer && (
          <section className={ui.card}>
            <h2 className={s.cardLabel}>{t('bills.yourShare')}</h2>
            <p className={s.big} data-testid="bill-my-share">
              <AmountText text={f.amount(money.myExpenseSatang)} />
            </p>
            {payer.id === ME ? (
              <>
                <div className={s.shareBar} aria-hidden="true">
                  <i style={{ flex: money.myExpenseSatang }} />
                  <i style={{ flex: money.receivableSatang }} />
                </div>
                <p className={s.pair}>
                  <span>{t('bills.getFromFriends')}</span>
                  <b className={cn(s.num, s.toGet)}>{f.amount(money.receivableSatang)}</b>
                </p>
                <p className={s.pair}>
                  <span>{t('bills.youPaidFull')}</span>
                  <b className={s.num}>{f.amount(result!.totalSatang)}</b>
                </p>
              </>
            ) : (
              <p className={s.pair}>
                <span>{t('bills.payTo', { name: f.person(payer) })}</span>
                <b className={cn(s.num, s.toPay)}>{f.amount(money.myExpenseSatang)}</b>
              </p>
            )}
          </section>
        )}
        <NotInExpenses />
      </div>
      <ActionFooter className={s.footer}>
        <div role="status" className={s.footerStatus}>
          {fix ? (
            <Warning>{t(fix === 'items' ? 'bills.itemsChanged' : 'bills.nobody')}</Warning>
          ) : (
            !payer && <p className={s.openText}>{t('bills.choosePayer')}</p>
          )}
        </div>
        {fix ? (
          <Button variant="secondary" block onClick={() => onFix(fix)}>
            {t(fix === 'items' ? 'bills.backToItems' : 'bills.assignTitle')}
          </Button>
        ) : (
          <Button block disabled={!payer} className={s.next} onClick={onNext}>
            {t('bills.toSummary')}
          </Button>
        )}
      </ActionFooter>
      <ConfirmDialog
        open={!!asking}
        destructive
        title={t('bills.changePayerTitle')}
        body={t('bills.changePayerBody', { names: marked.map(f.person).join(', ') })}
        confirmLabel={t('bills.changePayer')}
        cancelLabel={t('bills.keepPayer')}
        onConfirm={() => {
          if (asking) setPayer(asking);
          setAsking(null);
        }}
        onCancel={() => setAsking(null)}
      />
    </>
  );
}
