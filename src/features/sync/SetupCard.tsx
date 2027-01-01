/** One-time set-up (design omx-066-sync, 1) and "no folder connected yet" (7). */
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, FolderOpen, FolderPlus, ImageUp } from 'lucide-react';
import { Button } from '../../components/Button';
import { useFolderSyncStore } from '../../store/folderSyncStore';
import { ACCEPT_ATTR, filesFromList, useEnqueueFiles } from '../add/useEnqueue';
import ui from '../../components/ui.module.css';
import s from './sync.module.css';

/** "เลือกรูปเอง": opens the normal image picker in the same tap (OMX-001). */
export function PickImagesButton({ variant }: { variant: 'ghost' | 'secondary' }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ref = useRef<HTMLInputElement>(null);
  const enqueue = useEnqueueFiles();
  return (
    <>
      <Button
        variant={variant}
        block
        icon={<ImageUp size={20} aria-hidden="true" />}
        onClick={() => ref.current?.click()}
      >
        {t('folderSync.manual')}
      </Button>
      <input
        ref={ref}
        type="file"
        accept={ACCEPT_ATTR}
        multiple
        hidden
        onChange={(e) => {
          const files = filesFromList(e.target.files);
          e.target.value = '';
          if (!files.length) return;
          navigate('/add');
          void enqueue(files);
        }}
      />
    </>
  );
}

/** `onHome`: may be put away with "ไว้ทีหลัง", and leads to the folder list after a pick. */
export function SetupCard({ onHome = false }: { onHome?: boolean }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const failed = useFolderSyncStore((st) => st.pickFailed);
  const { pickRoot, addFolder, dismiss } = useFolderSyncStore.getState();
  const run = (pick: () => Promise<boolean>) => () =>
    void pick().then((ok) => {
      if (ok && onHome) navigate('/sync');
    });
  const add = (
    <Button
      variant="secondary"
      block
      icon={<FolderPlus size={20} aria-hidden="true" />}
      onClick={run(addFolder)}
    >
      {t('folderSync.addFolder')}
    </Button>
  );
  return (
    <section
      className={`${ui.card} ${s.setup}`}
      aria-labelledby="sync-setup"
      data-testid="sync-setup"
    >
      <div role="status" className={s.stack}>
        <h2 id="sync-setup" className={s.setupTitle}>
          {t(failed ? 'folderSync.failTitle' : 'folderSync.setupTitle')}
        </h2>
        <p className={failed ? undefined : ui.muted}>
          {t(failed ? 'folderSync.failBody' : 'folderSync.setupBody')}
        </p>
      </div>
      {failed ? (
        <div className={s.stack}>
          <Button block icon={<FolderOpen size={20} aria-hidden="true" />} onClick={run(pickRoot)}>
            {t('folderSync.pickAgain')}
          </Button>
          {add}
          <p className={s.muted}>{t('folderSync.failHint')}</p>
          <PickImagesButton variant="ghost" />
        </div>
      ) : (
        <>
          <ul className={s.facts}>
            {(['fact1', 'fact2', 'fact3'] as const).map((k) => (
              <li key={k}>
                <Check size={18} aria-hidden="true" />
                <span>{t(`folderSync.${k}`)}</span>
              </li>
            ))}
          </ul>
          <p className={s.perm}>{t('folderSync.permNote')}</p>
          <p className={s.muted}>{t('folderSync.pickHint')}</p>
          <div className={s.stack}>
            <Button
              block
              icon={<FolderOpen size={20} aria-hidden="true" />}
              onClick={run(pickRoot)}
            >
              {t('folderSync.pickRoot')}
            </Button>
            {onHome ? (
              <Button variant="ghost" block onClick={dismiss}>
                {t('folderSync.later')}
              </Button>
            ) : (
              add
            )}
          </div>
        </>
      )}
    </section>
  );
}
