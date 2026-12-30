/**
 * OMX-066a spike — Home card. Not set up → link to setup. Permission `prompt` → one big
 * "ดึงสลิปใหม่" button (one tap; no folder picking again). Otherwise the last result.
 */
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FolderSync, RefreshCw } from 'lucide-react';
import { Button } from '../../components/Button';
import { useFolderSyncStore } from '../../store/folderSyncStore';
import { SyncDiagnostics } from './Diagnostics';
import ui from '../../components/ui.module.css';
import s from './sync.module.css';

export function SyncResult() {
  const { t } = useTranslation();
  const phase = useFolderSyncStore((st) => st.phase);
  const last = useFolderSyncStore((st) => st.last);
  if (phase === 'scanning') return <p className={s.text}>{t('folderSync.scanning')}</p>;
  if (phase === 'needsGesture') return <p className={s.warn}>{t('folderSync.needsGesture')}</p>;
  if (phase === 'denied') return <p className={s.warn}>{t('folderSync.denied')}</p>;
  if (phase === 'queueFull') return <p className={s.warn}>{t('folderSync.queueFull')}</p>;
  if (phase === 'error') return <p className={s.warn}>{t('folderSync.failed')}</p>;
  if (!last) return null;
  return (
    <p className={s.text} role="status">
      {last.queued > 0
        ? t('folderSync.queued', { count: last.queued })
        : t('folderSync.nothingNew')}
      {last.remaining > 0 && <> · {t('folderSync.remaining', { count: last.remaining })}</>}
      {last.queued > 0 && (
        <>
          {' '}
          · <Link to="/add">{t('folderSync.review')}</Link>
        </>
      )}
    </p>
  );
}

export function FolderSyncCard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const phase = useFolderSyncStore((st) => st.phase);
  const sync = useFolderSyncStore((st) => st.sync);
  if (phase === 'unsupported' || phase === 'loading') return null;

  if (phase === 'notSetUp')
    return (
      <section className={`${ui.card} ${s.card}`} data-testid="sync-card">
        <p className={s.head}>
          <FolderSync size={20} aria-hidden="true" />
          {t('folderSync.setupCard')}
        </p>
        <div className={s.actions}>
          <Button variant="secondary" size="sm" onClick={() => navigate('/sync')}>
            {t('folderSync.setupAction')}
          </Button>
        </div>
      </section>
    );

  return (
    <section className={`${ui.card} ${s.card}`} data-testid="sync-card">
      <p className={s.head}>
        <FolderSync size={20} aria-hidden="true" />
        {t('folderSync.title')}
      </p>
      {phase === 'needsGesture' ||
      phase === 'queueFull' ||
      phase === 'idle' ||
      phase === 'error' ? (
        <Button
          block={phase === 'needsGesture'}
          className={phase === 'needsGesture' ? s.big : undefined}
          variant={phase === 'needsGesture' ? 'primary' : 'secondary'}
          size={phase === 'needsGesture' ? 'md' : 'sm'}
          icon={<RefreshCw size={20} aria-hidden="true" />}
          onClick={() => {
            void sync('tap');
          }}
        >
          {t('folderSync.syncNow')}
        </Button>
      ) : null}
      <SyncResult />
      <SyncDiagnostics />
      <Link className={s.muted} to="/sync">
        {t('folderSync.open')}
      </Link>
    </section>
  );
}
