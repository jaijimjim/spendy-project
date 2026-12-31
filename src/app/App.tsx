import { lazy, Suspense, type ComponentType } from 'react';
import { createHashRouter, Navigate, RouterProvider } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppShell } from './AppShell';
import { PageHeader } from './PageHeader';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { TransactionsPage } from '../features/transactions/TransactionsPage';
import { TransactionFormPage } from '../features/transactions/TransactionFormPage';
import { AddSlipPage } from '../features/add/AddSlipPage';
import { ReviewPage } from '../features/review/ReviewPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { FolderSyncPage } from '../features/sync/FolderSyncPage';

const loadBills = () => import('../features/bills');
const BillsHub = lazy(() => loadBills().then((m) => ({ default: m.BillsHub })));
const NewBill = lazy(() => loadBills().then((m) => ({ default: m.NewBill })));
const BillPage = lazy(() => loadBills().then((m) => ({ default: m.BillPage })));

const SummaryPage = lazy(() => loadBills().then((m) => ({ default: m.SummaryPage })));

/** Pages loaded on demand; the title is there at once, so focus has somewhere to go. */
function OnDemand({ page: Page }: { page: ComponentType }) {
  const { t } = useTranslation();
  return (
    <Suspense fallback={<PageHeader title={t('nav.bills')} />}>
      <Page />
    </Suspense>
  );
}

/** HashRouter — GitHub Pages has no SPA fallback, so deep links use #/… (OMX-025 AC4). */
export const router = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'transactions', element: <TransactionsPage /> },
      { path: 'transactions/new', element: <TransactionFormPage /> },
      { path: 'transactions/:id', element: <TransactionFormPage /> },
      { path: 'add', element: <AddSlipPage /> },
      { path: 'add/review', element: <ReviewPage /> },
      { path: 'bills', element: <OnDemand page={BillsHub} /> },
      { path: 'bills/new', element: <OnDemand page={NewBill} /> },
      { path: 'bills/:id', element: <OnDemand page={BillPage} /> },
      { path: 'bills/:id/summary', element: <OnDemand page={SummaryPage} /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'sync', element: <FolderSyncPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
