/** "Delete bill?" with undo, shared by the bill and its summary. */
import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '../../components/Modal';
import type { StoredBill } from '../../domain/bill';
import { useBillStore } from '../../store/billStore';
import { useUiStore } from '../../store/uiStore';
import { tellNotSaved } from './session';

export function useDeleteBill(bill: Pick<StoredBill, 'id' | 'name'>) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  /** Set before leaving, so the page does not clear the undo message on its way out. */
  const deleted = useRef(false);

  const remove = () => {
    setOpen(false);
    const inList = useBillStore.getState().bills.some((b) => b.id === bill.id);
    const removed = useBillStore.getState().remove(bill.id);
    if (inList && !removed) return tellNotSaved();
    deleted.current = true;
    navigate('/bills', { replace: true });
    if (!removed) return;
    const { showToast } = useUiStore.getState();
    showToast({
      message: t('bills.deleted'),
      variant: 'success',
      action: {
        label: t('common.undo'),
        onAction: () => {
          if (!useBillStore.getState().restore(removed)) return tellNotSaved();
          showToast({ message: t('bills.restored'), variant: 'success' });
        },
      },
    });
  };

  return {
    isDeleted: useCallback(() => deleted.current, []),
    askDelete: () => setOpen(true),
    dialog: (
      <ConfirmDialog
        open={open}
        destructive
        title={t('bills.deleteTitle')}
        body={t('bills.deleteBody', { name: bill.name || t('bills.untitled') })}
        confirmLabel={t('bills.delete')}
        cancelLabel={t('bills.keep')}
        onConfirm={remove}
        onCancel={() => setOpen(false)}
      />
    ),
  };
}
