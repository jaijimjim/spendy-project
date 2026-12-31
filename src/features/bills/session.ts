/** One open bill: every change on the screens goes through `update`, which saves it at once. */
import type { StoredBill } from '../../domain/bill';
import i18n from '../../i18n';
import { nowIso } from '../../services/clock';
import { useBillStore } from '../../store/billStore';
import { useUiStore } from '../../store/uiStore';
import { withKnownPeople } from './edits';
import { withStatus } from './model';

/** Say at once that the last write failed, and why (BUG-068). Call it whenever the store refuses. */
export function tellNotSaved() {
  const { failure } = useBillStore.getState();
  if (failure !== 'full' && failure !== 'invalid') return; // 'gone': the page says "not found"
  const message =
    failure === 'full' ? i18n.t('bills.notSavedFull') : i18n.t('bills.notSavedInvalid');
  const { toast, showToast } = useUiStore.getState();
  // Typing on a full device fails with every key: one message is enough while it is on screen.
  if (toast?.message !== message) showToast({ message, variant: 'error' });
}

export interface BillSession {
  /** What is on screen but not on disk: a new bill, or one the device had no room for. */
  readonly unsaved: StoredBill | null;
  /** The bill has been on disk, so when it is missing it was deleted. */
  readonly exists: boolean;
  /** Change the bill and save it; false = it was not saved, and the user has been told. */
  update(change: (bill: StoredBill) => StoredBill): boolean;
  /** A field on screen shows an error, or no longer does: a confirmed bill is unfinished until then. */
  setFieldError(bad: boolean): void;
  /** The fields are gone from the screen; a bill left with an error stays unfinished (BUG-069). */
  leaveFields(): void;
}

export function billSession(initial: StoredBill, saved: boolean): BillSession {
  let unsaved = saved ? null : initial;
  let exists = saved;
  let fieldError = false;
  const session: BillSession = {
    get unsaved() {
      return unsaved;
    },
    get exists() {
      return exists;
    },
    update(change) {
      let next: StoredBill | null = null;
      const written = useBillStore.getState().update(initial.id, (onDisk) => {
        if (exists && !onDisk) return null; // deleted in another tab: do not bring it back
        // Another tab may have changed the bill: build on the latest (BUG-065).
        const changed = change(unsaved ?? onDisk ?? initial);
        next = withStatus({ ...withKnownPeople(changed), updatedAt: nowIso() }, fieldError);
        return next;
      });
      if (written) {
        exists = true;
        unsaved = null;
        return true;
      }
      // No room: what was typed stays on screen and the next change tries again. A change that
      // makes the bill invalid is dropped, or it would block every later one (BUG-068).
      if (useBillStore.getState().failure !== 'invalid') unsaved = next;
      tellNotSaved();
      return false;
    },
    setFieldError(bad) {
      if (bad === fieldError) return;
      fieldError = bad;
      const bill = unsaved ?? useBillStore.getState().bills.find((b) => b.id === initial.id);
      if (bill?.status === 'confirmed' || bill?.wasConfirmed) session.update((b) => b);
    },
    leaveFields() {
      fieldError = false;
    },
  };
  return session;
}
