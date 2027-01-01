/** Settings → "ดึงสลิปเอง" (design omx-066-sync, 6; AC6). Not shown where it cannot work (AC7). */
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, FolderOpen, FolderSync, RefreshCw, Undo2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { syncedFolderNames, useFolderSyncStore } from '../../store/folderSyncStore';
import { useUiStore } from '../../store/uiStore';
import { SyncBar } from './SyncBar';
import { useSyncTime } from './useSyncText';
import { cn } from '../../components/cn';
import ui from '../../components/ui.module.css';
import rows from '../settings/settings.module.css';
import s from './sync.module.css';

function Row(p: {
  icon: ReactNode;
  title: string;
  hint: string;
  onClick: () => void;
  leads?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className={rows.rowBtn}
      aria-disabled={p.disabled || undefined}
      onClick={() => !p.disabled && p.onClick()}
    >
      <span className={rows.rowIcon} aria-hidden="true">
        {p.icon}
      </span>
      <span className={rows.rowText}>
        <span className={rows.rowTitle}>{p.title}</span>
        <span className={rows.rowHint}>{p.hint}</span>
      </span>
      {p.leads && <ChevronRight size={20} aria-hidden="true" />}
    </button>
  );
}

export function SyncSettings() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const time = useSyncTime();
  const { phase, config, lastRound, skippedCount } = useFolderSyncStore();
  const { sync, setPaused, bringBack } = useFolderSyncStore.getState();
  const showToast = useUiStore((st) => st.showToast);
  if (phase === 'unsupported' || phase === 'loading') return null;
  const on = !config?.paused;
  const nowHint =
    phase === 'scanning'
      ? t('folderSync.scanning')
      : lastRound
        ? [
            t('folderSync.nowLast', { time: time(lastRound.at), count: lastRound.found }),
            lastRound.refused > 0 && t('folderSync.nowRefused', { count: lastRound.refused }),
          ]
            .filter(Boolean)
            .join(' · ')
        : t('folderSync.nowNever');
  return (
    <section aria-labelledby="set-sync" data-testid="sync-settings">
      <h2 id="set-sync" className={rows.sectionTitle}>
        {t('folderSync.settingsTitle')}
      </h2>
      <div className={cn(ui.card, s.rows)}>
        {!config ? (
          <Row
            icon={<FolderSync size={20} />}
            title={t('folderSync.setUp')}
            hint={t('folderSync.setUpHint')}
            onClick={() => navigate('/sync')}
            leads
          />
        ) : (
          <>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              className={rows.rowBtn}
              onClick={() => void setPaused(on)}
            >
              <span className={rows.rowText}>
                <span className={rows.rowTitle}>{t('folderSync.switch')}</span>
                <span className={rows.rowHint}>
                  {t(on ? 'folderSync.switchOn' : 'folderSync.switchOff')}
                </span>
              </span>
              <span className={s.switch} aria-hidden="true" />
            </button>
            {on && (
              <Row
                icon={<RefreshCw size={20} />}
                title={t('folderSync.now')}
                hint={nowHint}
                onClick={() => void sync('tap')}
              />
            )}
            <SyncBar inline />
            <Row
              icon={<FolderOpen size={20} />}
              title={t('folderSync.change')}
              hint={syncedFolderNames(config).join(', ')}
              onClick={() => navigate('/sync')}
              leads
            />
            <Row
              icon={<Undo2 size={20} />}
              title={t('folderSync.bringBack')}
              hint={
                skippedCount
                  ? t('folderSync.bringBackCount', { count: skippedCount })
                  : t('folderSync.bringBackNone')
              }
              disabled={!skippedCount || !on}
              onClick={() => {
                void bringBack();
                showToast({ message: t('folderSync.broughtBack'), variant: 'info' });
              }}
            />
          </>
        )}
      </div>
    </section>
  );
}
