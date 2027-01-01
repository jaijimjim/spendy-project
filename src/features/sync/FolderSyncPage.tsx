/**
 * Folders to get slips from (#/sync; design omx-066-sync, 2 and 7). First time: pick Pictures or
 * single folders, then "เริ่มดึง". Later the same list changes the set-up. Only ticked folders are
 * opened — the others are names (AC1c), so no count is shown for them (AC1e).
 */
import { useEffect, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, FolderOpen, FolderPlus, LockKeyhole, Trash2 } from 'lucide-react';
import { PageHeader } from '../../app/PageHeader';
import { ActionFooter } from '../../components/ActionFooter';
import { Button, IconButton } from '../../components/Button';
import { ConfirmDialog } from '../../components/Modal';
import {
  folderSyncSupported,
  isNewFolder,
  syncedFolderNames,
  useFolderSyncStore,
  type FolderDraft,
} from '../../store/folderSyncStore';
import {
  CHECK_DATE_FOLDERS,
  DEFAULT_SLIP_FOLDERS,
  folderKey,
  isBankFolder,
  isCheckDateFolder,
  isLockedFolder,
} from '../../services/folderSync/sync';
import { useUiStore } from '../../store/uiStore';
import { PickImagesButton, SetupCard } from './SetupCard';
import { SyncBar } from './SyncBar';
import { SyncDiagnostics } from './Diagnostics';
import ui from '../../components/ui.module.css';
import s from './sync.module.css';

const RANGES = [7, 30, 90];

const newImages = (d: FolderDraft, name: string): number => {
  const c = d.counts[name];
  if (typeof c !== 'object' || !c.times) return 0;
  const from = Date.now() - d.days * 86_400_000;
  return c.times.filter((at) => at >= from).length;
};

export function UnsupportedCard() {
  const { t } = useTranslation();
  return (
    <section className={`${ui.card} ${s.stack}`} data-testid="sync-unsupported">
      <h2 className={s.section}>{t('folderSync.unsupportedTitle')}</h2>
      <p className={ui.muted}>{t('folderSync.unsupportedBody')}</p>
      <p className={s.muted}>{t('folderSync.unsupportedMove')}</p>
    </section>
  );
}

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className={ui.card}>
      <h2 className={s.section}>{title}</h2>
      {hint && <p className={s.muted}>{hint}</p>}
      {children}
    </section>
  );
}

function FolderRow({ d, name }: { d: FolderDraft; name: string }) {
  const { t } = useTranslation();
  const toggle = useFolderSyncStore((st) => st.toggle);
  const on = d.selected.includes(name);
  const c = d.counts[name];
  const id = `sync-note-${folderKey(name)}`;
  return (
    <li>
      <label className={s.folder}>
        <input
          type="checkbox"
          checked={on}
          aria-label={name}
          aria-describedby={id}
          onChange={() => toggle(name)}
        />
        <span className={s.folderName}>{name}</span>
        <span id={id} className={s.folderNote}>
          {isCheckDateFolder(name) && (
            <span className={s.checkDate}>{t('folderSync.checkDate')}</span>
          )}
          {!on ? (
            <span>{t('folderSync.notOpened')}</span>
          ) : c === 'counting' ? (
            <span>{t('folderSync.counting')}</span>
          ) : c === 'error' ? (
            <span>{t('folderSync.countError')}</span>
          ) : c?.times ? (
            <span>
              <b className="omx-amount">{newImages(d, name)}</b>{' '}
              {t('folderSync.countOf', { total: c.total })}
            </span>
          ) : c ? (
            <span>{t('folderSync.countTotal', { total: c.total })}</span>
          ) : null}
        </span>
      </label>
    </li>
  );
}

const LockedRow = ({ name }: { name: string }) => {
  const { t } = useTranslation();
  return (
    <li className={s.folder}>
      <LockKeyhole size={20} className={s.lock} aria-hidden="true" />
      <span className={s.folderName}>{name}</span>
      <span className={`${ui.badge} ${ui.badgeNeutral}`}>{t('folderSync.locked')}</span>
    </li>
  );
};

function FolderList({ d }: { d: FolderDraft }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const config = useFolderSyncStore((st) => st.config);
  const showToast = useUiStore((st) => st.showToast);
  const { pickRoot, addFolder, allowRoot, setDays, save } = useFolderSyncStore.getState();

  const bank = d.names.filter((n) => isBankFolder(n) && !isLockedFolder(n));
  const other = d.names.filter((n) => !isBankFolder(n));
  const locked = [...new Set([...d.names.filter(isLockedFolder), ...d.locked])];
  const known = [...d.names, ...d.folders.map((f) => f.name)].map(folderKey);
  const suggest = [...DEFAULT_SLIP_FOLDERS, ...CHECK_DATE_FOLDERS].filter(
    (n) => !known.includes(folderKey(n)),
  );
  const isNew = d.selected.some(isNewFolder);
  const counting = d.selected.some((n) => d.counts[n] === 'counting');
  const images = d.selected.reduce((n, f) => n + newImages(d, f), 0);
  const none = !d.selected.length;
  const before = syncedFolderNames(config);
  const dirty =
    !!config &&
    (before.length !== d.selected.length || before.some((n) => !d.selected.includes(n)));

  const add = async () => {
    const names = new Set(syncedFolderNames(useFolderSyncStore.getState().config));
    if (!(await addFolder())) return;
    const now = useFolderSyncStore.getState().config;
    const added = syncedFolderNames(now).find((n) => !names.has(n));
    if (now && added)
      showToast({ message: t('folderSync.added', { name: added }), variant: 'success' });
  };
  const addButton = (
    <Button
      variant="secondary"
      block
      icon={<FolderPlus size={20} aria-hidden="true" />}
      onClick={() => void add()}
    >
      {t('folderSync.addFolder')}
    </Button>
  );

  return (
    <>
      {d.needsAccess && (
        <section className={`${ui.card} ${s.stack}`}>
          <p>{t('folderSync.needsAccess')}</p>
          <Button block onClick={() => void allowRoot()}>
            {t('folderSync.allow')}
          </Button>
          {d.root && (
            <Button variant="ghost" block onClick={() => void pickRoot()}>
              {t('folderSync.pickAgain')}
            </Button>
          )}
        </section>
      )}
      {d.root && (
        <Section
          title={t('folderSync.fromTitle')}
          hint={t(config ? 'folderSync.fromHintSaved' : 'folderSync.fromHint')}
        >
          {d.names.length === 0 && (
            <p className={s.empty}>{t('folderSync.noSubfolders', { name: d.root.name })}</p>
          )}
          <ul className={s.list}>
            {bank.map((n) => (
              <FolderRow key={n} d={d} name={n} />
            ))}
          </ul>
        </Section>
      )}
      {(!d.root || d.folders.length > 0) && (
        <Section
          title={t('folderSync.addedTitle')}
          hint={t(
            d.folders.length
              ? d.root
                ? 'folderSync.fromHintSaved'
                : 'folderSync.addedHint'
              : 'folderSync.addedEmpty',
          )}
        >
          <ul className={s.list}>
            {d.folders.map((f) => (
              <FolderRow key={f.name} d={d} name={f.name} />
            ))}
          </ul>
          {!d.root && addButton}
        </Section>
      )}
      {!d.root && suggest.length > 0 && (
        <Section title={t('folderSync.suggestTitle')} hint={t('folderSync.suggestHint')}>
          <ul className={s.list}>
            {suggest.map((n) => (
              <li key={n} className={s.folder}>
                <FolderOpen size={20} className={s.lock} aria-hidden="true" />
                <span className={s.folderName}>{n}</span>
                {isCheckDateFolder(n) && (
                  <span className={s.checkDate}>{t('folderSync.checkDate')}</span>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}
      {isNew && !d.needsAccess && (
        <Section title={t('folderSync.rangeTitle')} hint={t('folderSync.rangeHint')}>
          <div className={s.range} role="group" aria-label={t('folderSync.rangeTitle')}>
            {RANGES.map((n) => (
              <button key={n} type="button" aria-pressed={d.days === n} onClick={() => setDays(n)}>
                {t('folderSync.days', { count: n })}
              </button>
            ))}
          </div>
        </Section>
      )}
      {locked.length > 0 && (
        <Section title={t('folderSync.lockedTitle')} hint={t('folderSync.lockedHint')}>
          <ul className={s.list}>
            {locked.map((n) => (
              <LockedRow key={n} name={n} />
            ))}
          </ul>
        </Section>
      )}
      {other.length > 0 && (
        <Section
          title={t('folderSync.otherTitle', { name: d.root?.name })}
          hint={t('folderSync.otherHint')}
        >
          <ul className={s.list}>
            {other.map((n) => (
              <FolderRow key={n} d={d} name={n} />
            ))}
          </ul>
        </Section>
      )}
      {d.root && addButton}
      {!d.root && (
        <Button
          variant="ghost"
          block
          icon={<FolderOpen size={20} aria-hidden="true" />}
          onClick={() => void pickRoot()}
        >
          {t('folderSync.pickRoot')}
        </Button>
      )}
      <ActionFooter className={s.footer}>
        <div className={s.stack}>
          <p className={s.muted} role="status">
            {t(
              none
                ? 'folderSync.footPick'
                : dirty
                  ? 'folderSync.footUnsaved'
                  : counting
                    ? 'folderSync.counting'
                    : images > 20
                      ? 'folderSync.footBatch'
                      : 'folderSync.footNew',
            )}
          </p>
          <Button
            block
            disabled={none}
            onClick={() => {
              void save(); // in the tap: the browser may ask for access again
              navigate('/');
            }}
          >
            {config
              ? t('folderSync.save')
              : images && !counting
                ? t('folderSync.start', { count: images })
                : t('folderSync.startPlain')}
          </Button>
        </div>
      </ActionFooter>
    </>
  );
}

export function FolderSyncPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const phase = useFolderSyncStore((st) => st.phase);
  const config = useFolderSyncStore((st) => st.config);
  const draft = useFolderSyncStore((st) => st.draft);
  const pickFailed = useFolderSyncStore((st) => st.pickFailed);
  const showToast = useUiStore((st) => st.showToast);
  const { edit, reset, dismiss } = useFolderSyncStore.getState();
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    if (config && !draft) void edit();
  }, [config, draft, edit]);

  return (
    <>
      <PageHeader
        title={t(draft ? 'folderSync.chooseTitle' : 'folderSync.title')}
        lead={
          <IconButton
            label={t('common.back')}
            onClick={() => (location.key === 'default' ? navigate('/settings') : navigate(-1))}
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </IconButton>
        }
      />
      <div className={s.page}>
        {!folderSyncSupported() ? (
          <>
            <UnsupportedCard />
            <PickImagesButton variant="secondary" />
          </>
        ) : draft ? (
          <>
            {pickFailed && (
              <p className={s.perm} role="status">
                {t('folderSync.failBody')}
              </p>
            )}
            {config && <SyncBar inline />}
            <FolderList d={draft} />
          </>
        ) : phase !== 'loading' && !config ? (
          <SetupCard />
        ) : null}
        {config && (
          <Button
            variant="dangerGhost"
            block
            icon={<Trash2 size={20} aria-hidden="true" />}
            onClick={() => setConfirm(true)}
          >
            {t('folderSync.forget')}
          </Button>
        )}
        <SyncDiagnostics />
      </div>
      <ConfirmDialog
        open={confirm}
        destructive
        title={t('folderSync.forgetTitle')}
        body={t('folderSync.forgetBody')}
        confirmLabel={t('folderSync.forget')}
        cancelLabel={t('common.cancel')}
        onConfirm={() => {
          setConfirm(false);
          void reset();
          dismiss(); // the user said no: Home does not ask again
          showToast({ message: t('folderSync.forgotten'), variant: 'success' });
          navigate('/settings');
        }}
        onCancel={() => setConfirm(false)}
      />
    </>
  );
}
