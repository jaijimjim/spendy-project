/** Bottom sheets of the bill screens: add a discount, portions of one dish, people. */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, CircleAlert, Minus, Plus, UserPlus, Users } from 'lucide-react';
import { Button } from '../../components/Button';
import { ConfirmDialog } from '../../components/Modal';
import { controlClass } from '../../components/FormControls';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import { ME, type BillPerson, type StoredBill } from '../../domain/bill';
import { useBillStore } from '../../store/billStore';
import { useUiStore } from '../../store/uiStore';
import { stepShare, withBillDiscount, withCoupon, withItem, withShares } from './edits';
import {
  everyone,
  isBlankItem,
  lostWith,
  parseNumber,
  restorePerson,
  splitItem,
  uid,
  withPerson,
  withoutPerson,
} from './model';
import { Avatar, personColor, Segmented, useBillFormat } from './parts';
import type { Update } from './BillPage';
import s from './bills.module.css';

type Scope = 'bill' | 'item' | 'person';

function ErrorText({ id, children }: { id: string; children: string }) {
  return (
    <p className={ui.error} id={id} role="alert">
      <CircleAlert size={16} aria-hidden="true" />
      {children}
    </p>
  );
}

export function DiscountSheet({
  bill,
  update,
  itemId,
  onPeople,
  onClose,
}: {
  bill: StoredBill;
  update: Update;
  /** Opened from one item: start with it. */
  itemId?: string;
  onPeople: () => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const id = useId();
  const [scope, setScope] = useState<Scope>(itemId ? 'item' : 'bill');
  const [target, setTarget] = useState<string | null>(itemId ?? null);
  const [unit, setUnit] = useState<'baht' | 'percent'>('baht');
  const [text, setText] = useState('');
  const [error, setError] = useState<{ text: string; field: boolean } | null>(null);
  const percent = unit === 'percent' && scope !== 'person';

  const submit = () => {
    const parsed = parseNumber(text, percent ? 'percent' : 'money');
    // The one chosen may have left in another tab since.
    const list: { id: string }[] = scope === 'item' ? bill.items : bill.people;
    if (scope !== 'bill' && !list.some((x) => x.id === target))
      return setError({
        text: t(scope === 'item' ? 'bills.chooseItem' : 'bills.chooseOwner'),
        field: false,
      });
    if (!parsed.ok)
      return setError({
        text:
          parsed.error === 'percentMax'
            ? t('bills.percentMax')
            : parsed.error === 'countInvalid'
              ? t('bills.countInvalid')
              : t(`validation.${parsed.error}`),
        field: true,
      });
    const value = parsed.value;
    if (!value) return setError({ text: t('bills.aboveZero'), field: true });
    update(
      scope === 'bill'
        ? withBillDiscount(percent ? { percentBp: value } : { satang: value })
        : scope === 'person'
          ? withCoupon(target!, value)
          : withItem(target!, {
              discountBp: percent ? value : undefined,
              discountSatang: percent ? undefined : value,
            }),
    );
    onClose();
  };

  return (
    <form
      className={s.sheet}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <Segmented<Scope>
        label={t('bills.appliesTo')}
        value={scope}
        options={[
          { value: 'bill', label: t('bills.scopeBill') },
          { value: 'item', label: t('bills.scopeItem') },
          { value: 'person', label: t('bills.scopePerson') },
        ]}
        onChange={(next) => {
          setScope(next);
          setTarget(null);
          setError(null);
        }}
      />
      {scope === 'item' && (
        <div className={s.pills} role="group" aria-label={t('bills.chooseItem')}>
          {bill.items
            .filter((item) => !isBlankItem(item))
            .map((item) => (
              <button
                key={item.id}
                type="button"
                className={s.pill}
                aria-pressed={target === item.id}
                onClick={() => {
                  setTarget(item.id);
                  setError(null);
                }}
              >
                {item.name || t('bills.noItemName')}
              </button>
            ))}
        </div>
      )}
      {scope === 'person' && (
        <div className={s.pills} role="group" aria-label={t('bills.chooseOwner')}>
          {bill.people.map((p) => (
            <button
              key={p.id}
              type="button"
              className={s.pill}
              aria-pressed={target === p.id}
              onClick={() => {
                setTarget(p.id);
                setError(null);
              }}
            >
              <Avatar name={f.person(p)} color={personColor(bill.people, p.id)} small />
              {f.person(p)}
            </button>
          ))}
          <button type="button" className={s.pill} onClick={onPeople}>
            <UserPlus size={18} aria-hidden="true" />
            {t('bills.people')}
          </button>
        </div>
      )}
      <div className={s.discountGrid}>
        {scope === 'person' ? (
          <span className={ui.helper}>{t('bills.couponHint')}</span>
        ) : (
          <Segmented
            label={t('bills.unit')}
            value={unit}
            options={[
              { value: 'baht', label: t('bills.baht') },
              { value: 'percent', label: '%', name: t('bills.percent') },
            ]}
            onChange={(next) => {
              setUnit(next);
              setError(null);
            }}
          />
        )}
        <div className={ui.field}>
          <label className={s.fieldLabel} htmlFor={id}>
            {t(percent ? 'bills.percentOff' : 'bills.bahtOff')}
          </label>
          <div className={controlClass(error?.field ? error.text : null, null, s.numberControl)}>
            <input
              id={id}
              inputMode="decimal"
              autoComplete="off"
              placeholder="0"
              value={text}
              aria-invalid={error?.field || undefined}
              aria-describedby={error?.field ? `${id}-msg` : undefined}
              onChange={(e) => {
                setText(e.target.value);
                setError(null);
              }}
            />
          </div>
        </div>
      </div>
      {error && <ErrorText id={`${id}-msg`}>{error.text}</ErrorText>}
      <Button type="submit" block>
        {t('bills.addDiscount')}
      </Button>
    </form>
  );
}

export function RatioSheet({
  bill,
  update,
  itemId,
  onClose,
}: {
  bill: StoredBill;
  update: Update;
  itemId: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const item = bill.items.find((i) => i.id === itemId);
  if (!item) return null;
  const parts = splitItem(item, bill.people);
  return (
    <div className={s.sheet}>
      <p className={ui.helper}>{t('bills.ratioHint')}</p>
      <ul className={s.plainList}>
        {bill.people.map((p, i) => {
          const name = f.person(p);
          const weight = item.shares[p.id] ?? 0;
          return (
            <li key={p.id} className={s.ratioRow}>
              <Avatar name={name} color={personColor(bill.people, p.id)} />
              <span className={s.rowMain}>
                <b>{name}</b>
                <span className={cn(s.num, ui.muted)}>{f.amount(parts[i]!)}</span>
              </span>
              <span className={s.stepper}>
                <button
                  type="button"
                  aria-label={t('bills.less', { name })}
                  aria-disabled={!weight || undefined}
                  onClick={() => weight && update(stepShare(itemId, p.id, -1))}
                >
                  <Minus size={20} aria-hidden="true" />
                </button>
                <output className={s.num}>{weight}</output>
                <button
                  type="button"
                  aria-label={t('bills.more', { name })}
                  onClick={() => update(stepShare(itemId, p.id, 1))}
                >
                  <Plus size={20} aria-hidden="true" />
                </button>
              </span>
            </li>
          );
        })}
      </ul>
      <div className={s.two}>
        <Button
          variant="secondary"
          icon={<Users size={20} aria-hidden="true" />}
          onClick={() => update(withShares(itemId, () => everyone(bill.people)))}
        >
          {t('bills.equalForAll')}
        </Button>
        <Button onClick={onClose}>{t('common.done')}</Button>
      </div>
    </div>
  );
}

const sameName = (a: string, b: string) =>
  a.trim().toLocaleLowerCase() === b.trim().toLocaleLowerCase();

export function PeopleSheet({
  bill,
  update,
  onJoin,
  onClose,
}: {
  bill: StoredBill;
  update: Update;
  /** Somebody is being added by hand; an undo does not come through here. */
  onJoin: (person: string) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const id = useId();
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  // The order stays put while people are switched on and off.
  const [listed, setListed] = useState<BillPerson[]>(() => {
    const { bills, peopleNames } = useBillStore.getState();
    const known = bills.flatMap((b) => b.people);
    const others = peopleNames
      .filter((name) => !bill.people.some((p) => sameName(f.person(p), name)))
      .map((name) => ({ id: known.find((p) => p.name === name)?.id ?? uid(), name }))
      // Two friends with one name can share an id only once per bill.
      .filter((p) => !bill.people.some((q) => q.id === p.id));
    const me = bill.people.some((p) => p.id === ME) ? [] : [{ id: ME, name: '' }];
    return [...bill.people, ...me, ...others];
  });
  const on = (p: BillPerson) => bill.people.some((q) => q.id === p.id);

  /** Taking this person out would erase something: ask first (BUG-064). */
  const [leaving, setLeaving] = useState<BillPerson | null>(null);
  const lost = leaving && lostWith(bill, leaving.id);
  const losses = lost
    ? [
        lost.payer && t('bills.losePayer'),
        lost.paid !== null && t('bills.losePaid', { amount: f.amount(lost.paid) }),
        lost.dishes > 0 && t('bills.loseDishes', { count: lost.dishes }),
        lost.coupon > 0 && t('bills.loseCoupon', { amount: f.amount(lost.coupon) }),
      ].filter((line) => line !== false)
    : [];

  const toggle = (p: BillPerson) => {
    if (!on(p)) {
      onJoin(p.id);
      return update((b) => withPerson(b, p));
    }
    if (bill.people.length < 2) return;
    if (lostWith(bill, p.id)) setLeaving(p);
    else update((b) => withoutPerson(b, p.id));
  };

  const takeOut = (p: BillPerson) => {
    let before = bill;
    const saved = update((b) => {
      before = b;
      return withoutPerson(b, p.id);
    });
    // The undo message is under an open sheet, so the sheet makes way for it.
    onClose();
    if (!saved) return;
    useUiStore.getState().showToast({
      message: t('bills.personRemoved', { name: f.person(p) }),
      variant: 'success',
      action: {
        label: t('common.undo'),
        onAction: () => update(restorePerson(before, p.id)),
      },
    });
  };

  const add = () => {
    const name = text.trim();
    if (!name) return setError(t('bills.nameNeeded'));
    const known = listed.find((p) => sameName(f.person(p), name));
    if (known && on(known)) return setError(t('bills.nameTaken'));
    const person = known ?? { id: uid(), name };
    if (!known) setListed([...listed, person]);
    onJoin(person.id);
    update((b) => withPerson(b, person));
    setText('');
    setError(null);
  };

  return (
    <div className={s.sheet}>
      <div className={s.pills} role="group" aria-label={t('bills.peopleTitle')}>
        {listed.map((p) => (
          <button
            key={p.id}
            type="button"
            className={s.pill}
            aria-pressed={on(p)}
            onClick={() => toggle(p)}
          >
            <Avatar name={f.person(p)} color={personColor(bill.people, p.id)} small />
            <span className={s.pillText}>{f.person(p)}</span>
            {on(p) && <Check size={18} aria-hidden="true" />}
          </button>
        ))}
      </div>
      <p className={ui.helper}>{t('bills.peopleHint')}</p>
      <form
        className={s.newName}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <div className={ui.field}>
          <label className={s.fieldLabel} htmlFor={id}>
            {t('bills.newName')}
          </label>
          <div className={controlClass(error)}>
            <input
              id={id}
              maxLength={20}
              autoComplete="off"
              value={text}
              aria-invalid={!!error || undefined}
              aria-describedby={error ? `${id}-msg` : undefined}
              onChange={(e) => {
                setText(e.target.value);
                setError(null);
              }}
            />
          </div>
        </div>
        <Button type="submit" variant="secondary">
          {t('bills.addName')}
        </Button>
      </form>
      {error && <ErrorText id={`${id}-msg`}>{error}</ErrorText>}
      <Button block onClick={onClose}>
        {t('common.done')}
      </Button>
      <ConfirmDialog
        open={!!leaving}
        destructive
        title={t('bills.removePersonTitle', { name: f.person(leaving ?? undefined) })}
        body={
          <>
            {t('bills.willLose')}
            {losses.map((line) => (
              <span key={line} className={s.loss}>
                • {line}
              </span>
            ))}
          </>
        }
        confirmLabel={t('bills.removePerson')}
        cancelLabel={t('bills.keepPerson')}
        onConfirm={() => leaving && takeOut(leaving)}
        onCancel={() => setLeaving(null)}
      />
    </div>
  );
}
