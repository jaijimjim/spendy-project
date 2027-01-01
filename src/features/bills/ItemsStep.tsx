/** Step 1: what is on the bill (OMX-079). Same layout as docs/design/bill-split #3.x. */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ChevronUp, CircleCheck, Info, Plus, Trash2 } from 'lucide-react';
import { ActionFooter } from '../../components/ActionFooter';
import { Button, IconButton } from '../../components/Button';
import { DateInput, Field, controlClass } from '../../components/FormControls';
import { Modal } from '../../components/Modal';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import type { DraftItem, StoredBill } from '../../domain/bill';
import { isValidYmd } from '../../domain/date';
import { useUiStore } from '../../store/uiStore';
import type { Update } from './BillPage';
import {
  restoreItem,
  withCharges,
  withItem,
  withoutBillDiscount,
  withoutCoupon,
  withoutItem,
} from './edits';
import { useBackCloses } from './hooks';
import { blankItem, discountOf, grossOf, type Evaluation, type ItemsBlock } from './model';
import { InvalidFields, NumberInput, Segmented, useBillFormat, Warning } from './parts';
import { DiscountSheet, PeopleSheet } from './sheets';
import s from './bills.module.css';

type Sheet = { kind: 'discount'; itemId?: string } | { kind: 'people' };

export function ItemsStep({
  bill,
  evaluation,
  update,
  onFieldError,
  onJoin,
  onNext,
  onDelete,
}: {
  bill: StoredBill;
  evaluation: Evaluation;
  update: Update;
  /** Whether a field shows an error; null = the fields are leaving the screen. */
  onFieldError: (bad: boolean | null) => void;
  onJoin: (person: string) => void;
  onNext: () => void;
  onDelete: () => void;
}) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const { charges, items } = bill;
  const { result } = evaluation;
  const [open, setOpen] = useState<string | null>(() => {
    const only = items.length === 1 ? items[0]! : null;
    return only && !only.name && only.unitPriceSatang === null ? only.id : null;
  });
  const [sheet, setSheet] = useState<Sheet | null>(null);
  useBackCloses(!!sheet, () => setSheet(null));
  const [date, setDate] = useState(bill.date);
  const [knownDate, setKnownDate] = useState(bill.date);
  if (bill.date !== knownDate) {
    // Changed here or in another tab; an unfinished date stays as typed.
    setKnownDate(bill.date);
    setDate(bill.date);
  }
  const [invalid, setInvalid] = useState<ReadonlySet<string>>(new Set());
  const badDate = !isValidYmd(date);
  const fieldError = invalid.size > 0 || badDate;
  useEffect(() => onFieldError(fieldError), [onFieldError, fieldError]);
  useEffect(() => () => onFieldError(null), [onFieldError]);
  const focusItem = useRef<string | null>(null);
  const addButton = useRef<HTMLButtonElement>(null);

  const report = useCallback((id: string, bad: boolean) => {
    setInvalid((now) => {
      if (now.has(id) === bad) return now;
      const next = new Set(now);
      if (bad) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!focusItem.current) return;
    document.getElementById(`${focusItem.current}-name`)?.focus();
    focusItem.current = null;
  });

  const setCharges = (patch: Partial<StoredBill['charges']>) => update(withCharges(patch));
  const setItem = (id: string, patch: Partial<DraftItem>) => update(withItem(id, patch));
  /** "Not saved" shows under an open sheet, so the sheet makes way for it. */
  const updateFromSheet: Update = (change) => {
    const saved = update(change);
    if (!saved) setSheet(null);
    return saved;
  };

  /** A row with a number in error stays open, or the number is dropped without a word (BUG-072). */
  const keptOpen = () => {
    const bad = [`${open}-qty`, `${open}-price`].find((id) => invalid.has(id));
    if (bad) document.getElementById(bad)?.focus();
    return !!bad;
  };

  const addItem = () => {
    if (keptOpen()) return;
    const item = blankItem();
    update((b) => ({ ...b, items: [...b.items, item] }));
    setOpen(item.id);
    focusItem.current = item.id;
  };
  const deleteItem = (id: string) => {
    let before = bill;
    const saved = update((b) => {
      before = b;
      return withoutItem(id)(b);
    });
    setOpen(null);
    addButton.current?.focus();
    if (!saved) return;
    useUiStore.getState().showToast({
      message: t('bills.itemDeleted'),
      variant: 'success',
      action: {
        label: t('common.undo'),
        onAction: () => update(restoreItem(before, id)),
      },
    });
  };

  const service = charges.serviceChargeBp ?? 0;
  const vatMode = charges.vatMode ?? 'excluded';
  const money = (satang: number | undefined) => (
    <b className={s.num}>{satang === undefined ? '–' : f.amount(satang)}</b>
  );

  const discounts: {
    key: string;
    label: string;
    satang: number | undefined;
    remove: () => void;
  }[] = [
    ...items
      .filter((i) => i.discountSatang || i.discountBp)
      .map((i) => ({
        key: i.id,
        label:
          t('bills.itemDiscount', { name: i.name || t('bills.noItemName') }) +
          (i.discountBp ? ` ${i.discountBp / 100}%` : ''),
        satang: discountOf(i) as number | undefined,
        remove: () => setItem(i.id, { discountSatang: undefined, discountBp: undefined }),
      })),
    ...Object.entries(charges.personalDiscountsSatang ?? {}).map(([id, satang]) => ({
      key: `p-${id}`,
      label: t('bills.couponOf', { name: f.person(bill.people.find((p) => p.id === id)) }),
      satang: satang as number | undefined,
      remove: () => update(withoutCoupon(id)),
    })),
    ...(charges.billDiscounts ?? []).map((d, index) => ({
      key: `b-${index}`,
      label: t('bills.billDiscount') + ('percentBp' in d ? ` ${d.percentBp / 100}%` : ''),
      satang: result?.billDiscountsSatang[index] ?? ('satang' in d ? d.satang : undefined),
      remove: () => update(withoutBillDiscount(index)),
    })),
  ];

  return (
    <InvalidFields.Provider value={report}>
      <div className={s.stack}>
        <section className={cn(ui.card, s.stack)}>
          <div className={ui.field}>
            <label className={s.fieldLabel} htmlFor="bill-name">
              {t('bills.name')}
            </label>
            <div className={controlClass()}>
              <input
                id="bill-name"
                maxLength={80}
                autoComplete="off"
                placeholder={t('bills.namePlaceholder')}
                value={bill.name}
                onChange={(e) => update((b) => ({ ...b, name: e.target.value }))}
              />
            </div>
          </div>
          <Field
            id="bill-date"
            label={t('bills.date')}
            error={badDate ? t(date ? 'validation.dateInvalid' : 'validation.dateRequired') : null}
          >
            <DateInput
              id="bill-date"
              value={date}
              error={badDate ? 'x' : null}
              onChange={(next) => {
                setDate(next);
                if (isValidYmd(next)) update((b) => ({ ...b, date: next }));
              }}
            />
          </Field>
        </section>

        <section className={cn(ui.card, s.listCard)}>
          <div className={s.sectionHead}>
            <h2>{t('bills.items')}</h2>
            {items.length > 0 && <span className={ui.helper}>{t('bills.tapToEdit')}</span>}
          </div>
          <ul className={s.plainList}>
            {items.map((item) => (
              <li key={item.id} className={s.item} data-testid="bill-item">
                <button
                  type="button"
                  className={s.itemRow}
                  aria-expanded={open === item.id}
                  onClick={() => {
                    if (!keptOpen()) setOpen(open === item.id ? null : item.id);
                  }}
                >
                  <span className={cn(s.num, ui.muted)}>{item.qty}×</span>
                  <span className={s.itemName}>
                    {item.name || <span className={ui.muted}>{t('bills.noItemName')}</span>}
                  </span>
                  <b className={s.num}>{f.amount(grossOf(item))}</b>
                  {open === item.id ? (
                    <ChevronUp size={20} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={20} aria-hidden="true" />
                  )}
                </button>
                {open === item.id && (
                  <div className={s.itemForm}>
                    <div className={ui.field}>
                      <label className={s.fieldLabel} htmlFor={`${item.id}-name`}>
                        {t('bills.itemName')}
                      </label>
                      <div className={controlClass()}>
                        <input
                          id={`${item.id}-name`}
                          maxLength={80}
                          autoComplete="off"
                          value={item.name}
                          onChange={(e) => setItem(item.id, { name: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className={s.qtyPrice}>
                      <NumberInput
                        id={`${item.id}-qty`}
                        kind="count"
                        required
                        label={t('bills.qty')}
                        value={item.qty}
                        onChange={(qty) => qty && setItem(item.id, { qty })}
                      />
                      <NumberInput
                        id={`${item.id}-price`}
                        kind="money"
                        label={t('bills.price')}
                        value={item.unitPriceSatang}
                        onChange={(unitPriceSatang) => setItem(item.id, { unitPriceSatang })}
                        onEnter={addItem}
                      />
                    </div>
                    <div className={s.two}>
                      <Button
                        variant="ghost"
                        className={s.compact}
                        icon={<Plus size={20} aria-hidden="true" />}
                        onClick={() => setSheet({ kind: 'discount', itemId: item.id })}
                      >
                        {t('bills.discountItem')}
                      </Button>
                      <Button
                        variant="dangerGhost"
                        className={s.compact}
                        icon={<Trash2 size={20} aria-hidden="true" />}
                        onClick={() => deleteItem(item.id)}
                      >
                        {t('bills.deleteItem')}
                      </Button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className={s.addRow}>
            <Button
              ref={addButton}
              variant="secondary"
              block
              icon={<Plus size={20} aria-hidden="true" />}
              onClick={addItem}
            >
              {t('bills.addItem')}
            </Button>
          </div>
        </section>

        <section className={cn(ui.card, s.listCard)}>
          <div className={s.line}>
            <span>{t('bills.foodTotal')}</span>
            {money(items.reduce((n, i) => n + grossOf(i), 0))}
          </div>
          {discounts.map((d) => (
            <div key={d.key} className={s.line}>
              <span className={s.lineMain}>{d.label}</span>
              {money(d.satang === undefined ? undefined : -d.satang)}
              <IconButton label={t('bills.removeDiscount', { name: d.label })} onClick={d.remove}>
                <Trash2 size={20} aria-hidden="true" />
              </IconButton>
            </div>
          ))}
          <div className={s.line}>
            <Button
              variant="ghost"
              className={s.compact}
              icon={<Plus size={20} aria-hidden="true" />}
              onClick={() => setSheet({ kind: 'discount' })}
            >
              {t('bills.addDiscount')}
            </Button>
          </div>
          <div className={s.line}>
            <button
              type="button"
              role="switch"
              aria-checked={service > 0}
              className={s.switchRow}
              onClick={() => setCharges({ serviceChargeBp: service ? 0 : 1000 })}
            >
              <span className={s.switch} aria-hidden="true" />
              {t('bills.service')}
            </button>
            {service > 0 && (
              <>
                {money(result?.serviceChargeSatang)}
                <div className={s.rateRow}>
                  <label htmlFor="bill-service">{t('bills.rate')}</label>
                  <NumberInput
                    id="bill-service"
                    kind="percent"
                    required
                    className={s.shortField}
                    value={service}
                    onChange={(bp) => bp && setCharges({ serviceChargeBp: bp })}
                  />
                </div>
                <Segmented
                  label={t('bills.serviceBase')}
                  value={charges.serviceChargeBase ?? 'afterDiscount'}
                  options={[
                    { value: 'afterDiscount', label: t('bills.afterDiscount') },
                    { value: 'beforeDiscount', label: t('bills.beforeDiscount') },
                  ]}
                  onChange={(serviceChargeBase) => setCharges({ serviceChargeBase })}
                />
              </>
            )}
          </div>
          <div className={s.line}>
            <span>{t('bills.vat')}</span>
            {money(result?.vatSatang)}
            <Segmented
              label="VAT"
              value={vatMode}
              options={[
                { value: 'excluded', label: t('bills.vatAdded') },
                { value: 'included', label: t('bills.vatIncluded') },
                { value: 'none', label: t('bills.none') },
              ]}
              onChange={(mode) => setCharges({ vatMode: mode })}
            />
          </div>
          <div className={s.line}>
            <label className={s.lineLabel} htmlFor="bill-rounding">
              {t('bills.rounding')}
            </label>
            <NumberInput
              id="bill-rounding"
              kind="signed"
              className={s.signedField}
              signLabel={t('bills.flipSign')}
              value={charges.roundingSatang ?? null}
              onChange={(v) => setCharges({ roundingSatang: v ?? undefined })}
            />
            {result?.warnings.some((w) => w.type === 'largeRounding') && (
              <Warning>{t('bills.largeRounding')}</Warning>
            )}
          </div>
          <div className={s.line}>
            <label className={cn(s.lineLabel, s.strong)} htmlFor="bill-printed">
              {t('bills.printed')}
            </label>
            <NumberInput
              id="bill-printed"
              kind="money"
              className={s.shortField}
              value={charges.printedTotalSatang ?? null}
              onChange={(v) => setCharges({ printedTotalSatang: v ?? undefined })}
            />
          </div>
        </section>

        <Button
          variant="dangerGhost"
          icon={<Trash2 size={20} aria-hidden="true" />}
          onClick={onDelete}
        >
          {t('bills.delete')}
        </Button>
      </div>

      <ItemsFooter
        bill={bill}
        evaluation={evaluation}
        invalid={fieldError}
        onUseRounding={(difference) =>
          setCharges({ roundingSatang: (charges.roundingSatang ?? 0) + difference })
        }
        onNext={onNext}
      />

      <Modal
        open={!!sheet}
        onClose={() => setSheet(null)}
        title={t(sheet?.kind === 'people' ? 'bills.peopleTitle' : 'bills.addDiscount')}
        variant="sheet"
      >
        {sheet?.kind === 'discount' && (
          <DiscountSheet
            bill={bill}
            update={updateFromSheet}
            itemId={sheet.itemId}
            onPeople={() => setSheet({ kind: 'people' })}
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
    </InvalidFields.Provider>
  );
}

const BLOCK_TEXT: Partial<Record<ItemsBlock, string>> = {
  discountExceedsAmount: 'discountTooBig',
  negativeTotal: 'negative',
  amountTooLarge: 'tooLarge',
};

function ItemsFooter({
  bill,
  evaluation,
  invalid,
  onUseRounding,
  onNext,
}: {
  bill: StoredBill;
  evaluation: Evaluation;
  invalid: boolean;
  onUseRounding: (difference: number) => void;
  onNext: () => void;
}) {
  const { t } = useTranslation();
  const f = useBillFormat();
  const { result, block, missingPrice } = evaluation;
  const printed = bill.charges.printedTotalSatang;
  const difference = result?.differenceSatang ?? 0;
  const mismatch = block === 'mismatch' && !invalid;
  const free = bill.items.some((i) => i.unitPriceSatang === 0);

  const message = invalid
    ? t('bills.fixFields')
    : block === 'missingPrice'
      ? t('bills.missingPrice', { count: missingPrice })
      : mismatch
        ? `${t(difference > 0 ? 'bills.billHigher' : 'bills.billLower', {
            amount: f.amount(Math.abs(difference)),
          })} ${t(Math.abs(difference) >= 100 ? 'bills.maybeTypo' : 'bills.maybeRounding')}`
        : block && block !== 'empty'
          ? t(`bills.${BLOCK_TEXT[block] ?? 'invalid'}`)
          : null;

  return (
    <ActionFooter className={s.footer}>
      <div className={s.compare}>
        <span>
          {t('bills.computed')}{' '}
          <b className={s.num} data-testid="bill-computed">
            {result ? f.amount(result.totalSatang) : '–'}
          </b>
        </span>
        {printed !== undefined && (
          <span>
            {t('bills.onBill')} <b className={s.num}>{f.amount(printed)}</b>
          </span>
        )}
      </div>
      <div role="status" className={s.footerStatus}>
        {message ? (
          <Warning>{message}</Warning>
        ) : block !== 'empty' ? (
          <>
            {free && <Warning>{t('bills.zeroPrice')}</Warning>}
            <p className={s.good}>
              {printed === undefined ? (
                <Info size={18} aria-hidden="true" />
              ) : (
                <CircleCheck size={18} aria-hidden="true" />
              )}
              {t(printed === undefined ? 'bills.enterPrinted' : 'bills.matches')}
            </p>
          </>
        ) : null}
      </div>
      {mismatch ? (
        <div className={s.two}>
          <Button variant="secondary" onClick={() => onUseRounding(difference)}>
            {t('bills.useRounding')}
          </Button>
          <Button disabled className={s.next}>
            {t('bills.toAssign')}
          </Button>
        </div>
      ) : (
        <Button block disabled={!!block || invalid} className={s.next} onClick={onNext}>
          {t(block === 'empty' ? 'bills.needItem' : 'bills.toAssign')}
        </Button>
      )}
    </ActionFooter>
  );
}
