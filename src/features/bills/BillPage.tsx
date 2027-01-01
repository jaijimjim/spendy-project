/**
 * One bill, step by step (OMX-079, 080): items → who ate what → who paid. The
 * summary is a page of its own (`/bills/:id/summary`).
 * Every change is saved at once, so a refresh or a closed tab loses nothing.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ReceiptText } from 'lucide-react';
import { PageHeader } from '../../app/PageHeader';
import { Button, IconButton } from '../../components/Button';
import { EmptyState } from '../../components/Feedback';
import ui from '../../components/ui.module.css';
import type { StoredBill } from '../../domain/bill';
import { nowIso, today } from '../../services/clock';
import { useUiStore } from '../../store/uiStore';
import { AssignStep } from './AssignStep';
import { forgetPerson, type TakenAway } from './edits';
import { ItemsStep } from './ItemsStep';
import { blankBill, evaluate, isBlankItem, uid, type Step } from './model';
import { PayerStep } from './PayerStep';
import { billSession, type BillSession } from './session';
import { useBills, useTitleFocus } from './hooks';
import { useDeleteBill } from './useDeleteBill';
import s from './bills.module.css';

export type Update = BillSession['update'];

interface NavState {
  /** A new bill that is not saved until something is typed. */
  fresh?: boolean;
  /** The step before this one is the previous history entry. */
  stepped?: boolean;
}

const STEPS: readonly Step[] = ['items', 'assign', 'payer'];
const TITLES = {
  items: 'bills.itemsTitle',
  assign: 'bills.assignTitle',
  payer: 'bills.payerTitle',
} as const;

/** `/bills/new` only picks an id: the page itself is always `/bills/:id`. */
export function NewBill() {
  const [id] = useState(uid);
  return <Navigate to={`/bills/${id}`} replace state={{ fresh: true } satisfies NavState} />;
}

export const summaryPath = (id: string) => `/bills/${id}/summary`;

export function BillPage() {
  const { id = '' } = useParams();
  const state = useLocation().state as NavState | null;
  const fresh = !!state?.fresh;
  const saved = useBills().find((b) => b.id === id);
  const [initial] = useState(() => saved ?? (fresh ? blankBill(id, today(), nowIso()) : null));
  const [params] = useSearchParams();
  // The step is always in the address, so an edit that confirms the bill again stays on this page
  // and the device's back button finds the items step (BUG-063, 066).
  if (initial && !params.has('step'))
    return saved?.status === 'confirmed' ? (
      <Navigate to={summaryPath(id)} replace />
    ) : (
      <Navigate to="?step=items" replace state={state} />
    );
  if (initial) return <BillEditor initial={initial} />;
  return <NotFound />;
}

function NotFound() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <div className={s.page}>
      <PageHeader title={t('bills.title')} />
      <div className={ui.card}>
        <EmptyState
          icon={<ReceiptText size={44} />}
          title={t('bills.notFound')}
          body={t('bills.notFoundBody')}
          actions={<Button onClick={() => navigate('/bills')}>{t('bills.backToList')}</Button>}
        />
      </div>
    </div>
  );
}

function BillEditor({ initial }: { initial: StoredBill }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const saved = useBills().find((b) => b.id === initial.id);
  const [session] = useState(() => billSession(initial, !!saved));
  /** Kept here, so it lasts from step to step. */
  const [takenAway] = useState<TakenAway>(() => new Map());
  const onJoin = (person: string) => forgetPerson(takenAway, person);
  const [{ unsaved, exists }, setShown] = useState({
    unsaved: session.unsaved,
    exists: session.exists,
  });
  // Another tab may change the bill while it is open here: show the latest (BUG-065).
  const bill = unsaved ?? saved ?? initial;
  const { isDeleted, askDelete, dialog } = useDeleteBill(bill);
  const evaluation = useMemo(() => evaluate(bill), [bill]);

  const update = useCallback<Update>(
    (change) => {
      const written = session.update(change);
      setShown({ unsaved: session.unsaved, exists: session.exists });
      return written;
    },
    [session],
  );

  const onFieldError = useCallback(
    (bad: boolean | null) => {
      if (bad === null) return session.leaveFields();
      session.setFieldError(bad);
      setShown({ unsaved: session.unsaved, exists: session.exists });
    },
    [session],
  );

  const step = STEPS.find((x) => x === params.get('step')) ?? 'items';
  useTitleFocus(step);

  // An undo on this page must not reach into the next one.
  useEffect(() => {
    const before = useUiStore.getState().toast?.id;
    return () => {
      const { toast, hideToast } = useUiStore.getState();
      if (!isDeleted() && toast?.action && toast.id !== before) hideToast(toast.id);
    };
  }, [step, isDeleted]);

  const forward = { ...location.state, stepped: true } as NavState;
  const go = (next: Step) => navigate(`?step=${next}`, { state: forward });
  const stepped = !!(location.state as NavState | null)?.stepped;
  const back = (previous: string) =>
    stepped ? navigate(-1) : navigate(previous, { replace: true, state: location.state });

  const onBack = () => {
    if (step === 'assign') back('?step=items');
    else if (step === 'payer') back('?step=assign');
    else if (bill.status === 'confirmed') back(summaryPath(bill.id));
    else navigate('/bills');
  };

  if (exists && !saved && !isDeleted()) return <NotFound />;

  return (
    <div className={s.page}>
      <PageHeader
        title={t(TITLES[step])}
        lead={
          <IconButton label={t('common.back')} onClick={onBack}>
            <ChevronLeft size={24} aria-hidden="true" />
          </IconButton>
        }
      />
      {step === 'items' && (
        <ItemsStep
          bill={bill}
          evaluation={evaluation}
          update={update}
          onFieldError={onFieldError}
          onJoin={onJoin}
          onDelete={askDelete}
          onNext={() => {
            if (bill.items.some(isBlankItem))
              update((b) => ({ ...b, items: b.items.filter((i) => !isBlankItem(i)) }));
            go('assign');
          }}
        />
      )}
      {step === 'assign' && (
        <AssignStep
          bill={bill}
          evaluation={evaluation}
          update={update}
          takenAway={takenAway}
          onJoin={onJoin}
          onItems={() => go('items')}
          onNext={() => go('payer')}
        />
      )}
      {step === 'payer' && (
        <PayerStep
          bill={bill}
          evaluation={evaluation}
          update={update}
          onFix={(to) => go(to)}
          onNext={() => {
            // The summary reads the saved bill: stay here when it could not be saved.
            if (update((b) => ({ ...b, status: 'confirmed' })))
              navigate(summaryPath(bill.id), { state: { stepped: true } satisfies NavState });
          }}
        />
      )}
      {dialog}
    </div>
  );
}
