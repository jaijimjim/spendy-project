/** `/bills/:id/summary`: title, back and delete around `BillSummary` (OMX-082). */
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft } from 'lucide-react';
import { PageHeader } from '../../app/PageHeader';
import { IconButton } from '../../components/Button';
import { BillSummary } from './BillSummary';
import { useBills, useTitleFocus } from './hooks';
import { useDeleteBill } from './useDeleteBill';
import s from './bills.module.css';

export function SummaryPage() {
  const { id = '' } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const bill = useBills().find((b) => b.id === id);
  const { askDelete, dialog } = useDeleteBill({ id, name: bill?.name ?? '' });
  useTitleFocus();
  return (
    <div className={s.page}>
      <PageHeader
        title={t('bills.summaryTitle')}
        lead={
          <IconButton label={t('common.back')} onClick={() => navigate('/bills')}>
            <ChevronLeft size={24} aria-hidden="true" />
          </IconButton>
        }
      />
      <BillSummary
        billId={id}
        onEdit={() => navigate(`/bills/${id}?step=items`, { state: { stepped: true } })}
        onDelete={askDelete}
      />
      {dialog}
    </div>
  );
}
