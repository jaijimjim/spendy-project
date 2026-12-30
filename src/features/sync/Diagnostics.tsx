/** OMX-066a spike: one diagnostics line — what we cannot test on the real phone ourselves. */
import { useTranslation } from 'react-i18next';
import { folderSyncSupported, useFolderSyncStore } from '../../store/folderSyncStore';
import s from './sync.module.css';

export function SyncDiagnostics() {
  const { t } = useTranslation();
  const st = useFolderSyncStore();
  const l = st.last;
  return (
    <p className={s.diag} data-testid="sync-diag">
      {t('folderSync.diagTitle')}: {st.phase} ·{' '}
      {t('folderSync.diag', {
        supported: folderSyncSupported() ? 'yes' : 'no',
        permAtOpen: st.permAtOpen ?? '—',
        permNow: st.permNow ?? '—',
        seen: l?.seen ?? 0,
        candidates: l?.candidates ?? 0,
        queued: l?.queued ?? 0,
        remaining: l?.remaining ?? 0,
        duplicates: l?.duplicates ?? 0,
        trigger: l?.trigger ?? '—',
        time: l ? new Date(l.at).toLocaleTimeString('en-GB') : '',
      })}
      {` · picker AbortError ×${st.pickerAborts} · request ${st.requests.join(', ') || '—'}`}
      {st.errorText ? ` · ${st.errorText}` : ''}
    </p>
  );
}
