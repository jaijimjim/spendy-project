/** The "Split" tab: what is owed, and every bill (OMX-079). Same layout as bill-split #1.x. */
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Check,
  ChevronRight,
  HandCoins,
  Plus,
  ReceiptText,
  TriangleAlert,
  Wallet,
} from 'lucide-react';
import { PageHeader } from '../../app/PageHeader';
import { ActionFooter } from '../../components/ActionFooter';
import { AmountText } from '../../components/AmountText';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/Feedback';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import { ME } from '../../domain/bill';
import { useBills, useTitleFocus } from './hooks';
import { evaluate } from './model';
import { check, fixStep, myMoney } from './summaryModel';
import { useBillFormat } from './parts';
import s from './bills.module.css';

export function BillsHub() {
  const { t } = useTranslation();
  const f = useBillFormat();
  const navigate = useNavigate();
  const bills = useBills();
  useTitleFocus();

  const rows = useMemo(
    () =>
      [...bills]
        .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
        .map((bill) => {
          const state = check(bill);
          if (state.block)
            return {
              bill,
              total: evaluate(bill).result?.totalSatang ?? 0,
              money: null,
              // Drafts that were never confirmed owe nobody anything yet: no message for those.
              fix:
                bill.wasConfirmed || bill.status === 'confirmed'
                  ? `/bills/${bill.id}?step=${fixStep(bill, state.block)}`
                  : null,
            };
          const money = myMoney(bill, state.result);
          return { bill, total: state.result.totalSatang, money, fix: null };
        }),
    [bills],
  );
  const sum = (side: 'toGet' | 'toPay') => rows.reduce((n, r) => n + (r.money?.[side] ?? 0), 0);
  const people = (side: 'from' | 'to') => new Set(rows.flatMap((r) => r.money?.[side] ?? [])).size;
  const toGet = sum('toGet');
  const toPay = sum('toPay');
  const unfinished = rows.filter((r) => r.fix);
  const nothing = unfinished.length ? null : t('bills.nothingOwed');

  if (!rows.length)
    return (
      <div className={cn(s.page, s.hub)}>
        <PageHeader title={t('bills.title')} />
        <div className={s.emptyHub}>
          <EmptyState
            icon={<ReceiptText size={44} />}
            title={t('bills.emptyTitle')}
            body={t('bills.emptyBody')}
          />
        </div>
        <ActionFooter className={cn(s.footer, s.hubFooter, s.bare)}>
          <Button
            block
            icon={<Plus size={20} aria-hidden="true" />}
            onClick={() => navigate('/bills/new')}
          >
            {t('bills.addFirst')}
          </Button>
        </ActionFooter>
      </div>
    );

  return (
    <div className={cn(s.page, s.hub)}>
      <PageHeader title={t('bills.title')} />
      <div className={s.stack}>
        <div className={s.tiles}>
          <section className={s.tile}>
            <h2>
              <span className={cn(s.tileIcon, s.avatar)} data-color="teal" aria-hidden="true">
                <HandCoins size={18} />
              </span>
              {t('bills.toGet')}
            </h2>
            <p className={cn(s.tileAmount, s.toGet)} data-testid="bills-to-get">
              <AmountText text={f.amount(toGet)} />
            </p>
            <p className={ui.helper}>
              {toGet ? t('bills.fromPeople', { count: people('from') }) : nothing}
            </p>
          </section>
          <section className={s.tile}>
            <h2>
              <span className={cn(s.tileIcon, s.avatar)} data-color="owe" aria-hidden="true">
                <Wallet size={18} />
              </span>
              {t('bills.toPay')}
            </h2>
            <p className={cn(s.tileAmount, s.toPay)} data-testid="bills-to-pay">
              <AmountText text={f.amount(toPay)} />
            </p>
            <p className={ui.helper}>
              {toPay ? t('bills.toPeople', { count: people('to') }) : nothing}
            </p>
          </section>
        </div>
        {unfinished[0] && (
          <button
            type="button"
            className={cn(s.warning, s.unfinished)}
            data-testid="bills-unfinished"
            onClick={() => navigate(unfinished[0]!.fix!)}
          >
            <TriangleAlert size={18} aria-hidden="true" />
            <span className={s.rowMain}>
              {t('bills.unfinished', { count: unfinished.length })} <u>{t('bills.finishEdit')}</u>
            </span>
          </button>
        )}
        <p className={ui.helper}>{t('bills.hubNote')}</p>
        <h2 className={s.listTitle}>{t('bills.single')}</h2>
        <ul className={cn(ui.card, s.listCard)}>
          {rows.map(({ bill, total, money, fix }) => {
            const payer = bill.people.find((p) => p.id === bill.paidBy);
            return (
              <li key={bill.id} className={s.billRow}>
                <button
                  type="button"
                  onClick={() => navigate(fix ?? `/bills/${bill.id}`)}
                  data-testid="bill-row"
                >
                  <span className={s.rowMain}>
                    <b>{bill.name || t('bills.untitled')}</b>
                    <span className={ui.helper}>
                      {f.date(bill.date)}{' '}
                      {money &&
                        (payer?.id === ME
                          ? t('bills.iPaid')
                          : t('bills.theyPaid', { name: f.person(payer) }))}{' '}
                      <span className={s.num}>{f.amount(total)}</span>
                    </span>
                    <span className={s.billState}>
                      {!money ? (
                        <span className={cn(ui.badge, ui.badgeWarning)}>
                          {t(fix ? 'bills.draftEdited' : 'bills.draft')}
                        </span>
                      ) : money.toGet || money.toPay ? (
                        <>
                          {money.toGet > 0 && (
                            <span className={s.toGet}>
                              {t('bills.toGet')}{' '}
                              <span className={s.num}>{f.amount(money.toGet)}</span>
                            </span>
                          )}
                          {money.toPay > 0 && (
                            <span className={s.toPay}>
                              {t('bills.mustPay')}{' '}
                              <span className={s.num}>{f.amount(money.toPay)}</span>
                            </span>
                          )}
                        </>
                      ) : (
                        <span className={cn(ui.badge, s.badgeDone)}>
                          <Check size={12} aria-hidden="true" />
                          {t('bills.settled')}
                        </span>
                      )}
                    </span>
                  </span>
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <ActionFooter className={cn(s.footer, s.hubFooter)}>
        <Button
          block
          icon={<Plus size={20} aria-hidden="true" />}
          onClick={() => navigate('/bills/new')}
        >
          {t('bills.add')}
        </Button>
      </ActionFooter>
    </div>
  );
}
