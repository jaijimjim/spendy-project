/** What we cannot see on the real phone ourselves. Folded away; holds counts and states only. */
import { useTranslation } from 'react-i18next';
import { folderSyncSupported, useFolderSyncStore } from '../../store/folderSyncStore';
import s from './sync.module.css';

export function SyncDiagnostics() {
  const { t } = useTranslation();
  const st = useFolderSyncStore();
  const l = st.last;
  return (
    <details className={s.details}>
      <summary>{t('folderSync.diagTitle')}</summary>
      <p className={s.diag} data-testid="sync-diag">
        {st.phase} ·{' '}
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
        {` · ${st.config?.mode ?? '—'} · picker AbortError ×${st.pickerAborts} · request ${st.requests.join(', ') || '—'}`}
        {st.errorText ? ` · ${st.errorText}` : ''}
      </p>
    </details>
  );
}
