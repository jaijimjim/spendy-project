/**
 * OMX-066a spike — folder sync setup (#/sync). Way A: pick `Pictures` once and tick sub-folders
 * (the 5 bank folders are pre-ticked). Way B: pick slip folders one by one. Both are offered
 * because which one Chrome on Android allows is what the spike has to find out.
 */
import { useTranslation } from 'react-i18next';
import { FolderOpen, FolderPlus, RefreshCw, Trash2, X } from 'lucide-react';
import { PageHeader } from '../../app/PageHeader';
import { Button, IconButton } from '../../components/Button';
import {
  folderSyncSupported,
  syncedFolderNames,
  useFolderSyncStore,
} from '../../store/folderSyncStore';
import { folderKey, isLockedFolder } from '../../services/folderSync/sync';
import type { FolderReport } from '../../services/folderSync/types';
import type { TFunction } from 'i18next';
import { SyncDiagnostics } from './Diagnostics';
import { SyncResult } from './FolderSyncCard';
import ui from '../../components/ui.module.css';
import s from './sync.module.css';

function folderLine(t: TFunction, r: FolderReport | undefined): string {
  if (!r) return '';
  if (r.status === 'missing') return t('folderSync.folderMissing');
  if (r.status === 'denied') return t('folderSync.folderDenied');
  if (r.status === 'error') return t('folderSync.folderError');
  return t('folderSync.folderOk', { images: r.images, candidates: r.candidates });
}

export function FolderSyncPage() {
  const { t } = useTranslation();
  const st = useFolderSyncStore();
  const names = syncedFolderNames(st.config);

  return (
    <>
      <PageHeader title={t('folderSync.title')} />
      <div className={s.card}>
        <p className={s.text}>{t('folderSync.intro')}</p>

        {!folderSyncSupported() ? (
          <div className={ui.card}>
            <p className={s.warn}>{t('folderSync.unsupported')}</p>
          </div>
        ) : st.pendingRoot ? (
          <section className={`${ui.card} ${s.card}`} aria-labelledby="sync-choose">
            <h2 id="sync-choose" className={s.head}>
              {t('folderSync.chooseTitle')} · {st.pendingRoot.root.name}
            </h2>
            <p className={s.muted}>{t('folderSync.chooseHint')}</p>
            {st.pendingRoot.names.length === 0 ? (
              <p className={s.warn}>{t('folderSync.noSubfolders')}</p>
            ) : (
              <ul className={s.list}>
                {st.pendingRoot.names.map((n) => (
                  <li key={n}>
                    <label className={s.check}>
                      <input
                        type="checkbox"
                        checked={st.pendingRoot!.selected.includes(n)}
                        disabled={isLockedFolder(n)}
                        onChange={() => st.toggleSelected(n)}
                      />
                      {n}
                      {isLockedFolder(n) && (
                        <span className={s.muted}>{t('folderSync.locked')}</span>
                      )}
                    </label>
                  </li>
                ))}
              </ul>
            )}
            <div className={s.actions}>
              <Button
                disabled={!st.pendingRoot.selected.length}
                onClick={() => void st.confirmRoot()}
              >
                {t('folderSync.save')}
              </Button>
              <Button variant="ghost" onClick={st.cancelRoot}>
                {t('common.cancel')}
              </Button>
            </div>
          </section>
        ) : (
          <>
            {names.length > 0 && (
              <section className={`${ui.card} ${s.card}`} aria-labelledby="sync-folders">
                <h2 id="sync-folders" className={s.head}>
                  {t('folderSync.folders')}
                  {st.config?.mode === 'root' ? ` · ${st.config.root.name}` : ''}
                </h2>
                <ul className={s.list}>
                  {names.map((n) => (
                    <li key={n} className={s.folderRow}>
                      <span>
                        {n}
                        <span className={s.muted}>
                          {' '}
                          {folderLine(
                            t,
                            st.last?.folders.find((f) => folderKey(f.name) === folderKey(n)),
                          )}
                        </span>
                      </span>
                      <IconButton
                        label={t('folderSync.remove', { name: n })}
                        onClick={() => void st.removeFolder(n)}
                      >
                        <X size={20} aria-hidden="true" />
                      </IconButton>
                    </li>
                  ))}
                </ul>
                <Button
                  className={s.big}
                  block
                  icon={<RefreshCw size={20} aria-hidden="true" />}
                  onClick={() => void st.sync('tap')}
                >
                  {t('folderSync.syncNow')}
                </Button>
                <SyncResult />
              </section>
            )}
            <section className={`${ui.card} ${s.card}`}>
              <Button
                variant={names.length ? 'secondary' : 'primary'}
                icon={<FolderOpen size={20} aria-hidden="true" />}
                onClick={() => void st.pickRoot()}
              >
                {t('folderSync.pickRoot')}
              </Button>
              <p className={s.muted}>{t('folderSync.pickRootHint')}</p>
              <Button
                variant="secondary"
                icon={<FolderPlus size={20} aria-hidden="true" />}
                onClick={() => void st.addFolder()}
              >
                {t('folderSync.addFolder')}
              </Button>
              <p className={s.muted}>{t('folderSync.addFolderHint')}</p>
              {st.lockedName && (
                <p className={s.warn} role="alert">
                  {t('folderSync.lockedPicked', { name: st.lockedName })}
                </p>
              )}
              {names.length > 0 && (
                <Button
                  variant="dangerGhost"
                  icon={<Trash2 size={20} aria-hidden="true" />}
                  onClick={() => void st.reset()}
                >
                  {t('folderSync.reset')}
                </Button>
              )}
            </section>
          </>
        )}
        <SyncDiagnostics />
      </div>
    </>
  );
}
