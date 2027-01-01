/**
 * Home: one quiet line under the title, and a bar near the thumb only when there is something to do
 * (design omx-066-sync, 3–5 and 7). The bar is also used in the folder page (`inline`).
 */
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, CircleCheck, History, LoaderCircle, RefreshCw } from 'lucide-react';
import { ActionFooter } from '../../components/ActionFooter';
import { Button } from '../../components/Button';
import { ProgressBar } from '../../components/Feedback';
import { useFolderSyncStore } from '../../store/folderSyncStore';
import { useQueueStore } from '../../store/queueStore';
import { useUiStore } from '../../store/uiStore';
import { PickImagesButton } from './SetupCard';
import { syncBar, type SyncBar as Bar } from './view';
import { useSyncTime } from './useSyncText';
import s from './sync.module.css';

export function useSyncBar(): Bar | null {
  const phase = useFolderSyncStore((st) => st.phase);
  const last = useFolderSyncStore((st) => st.last);
  const requests = useFolderSyncStore((st) => st.requests);
  const showSkipped = useFolderSyncStore((st) => st.showSkipped);
  const config = useFolderSyncStore((st) => st.config);
  const items = useQueueStore((st) => st.items);
  return config
    ? syncBar({ phase, last, requests, showSkipped, paused: !!config.paused }, items)
    : null;
}

function BarBody({ bar }: { bar: Bar }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const announce = useUiStore((st) => st.announce);
  const { sync, seenSkipped } = useFolderSyncStore.getState();

  const slips = bar.kind === 'reading' || bar.kind === 'found' ? bar : null;
  const good = slips ? slips.total - slips.failed : 0;
  const title = slips
    ? good
      ? t(slips.rest ? 'folderSync.waiting' : 'folderSync.found', { count: good })
      : t('folderSync.failed', { count: slips.failed })
    : t(bar.kind === 'grant' ? 'folderSync.grantTitle' : 'folderSync.deniedTitle');
  const loading = bar.kind === 'reading' ? bar.loading : null;
  const reading =
    bar.kind !== 'reading'
      ? null
      : loading === null
        ? t('folderSync.reading', { index: bar.index, total: bar.total })
        : loading > 0 && loading < 100
          ? t('folderSync.loadingPercent', { percent: loading })
          : t('folderSync.loading');
  const body = slips
    ? slips.rest
      ? slips.counting
        ? t('folderSync.restCounting')
        : t('folderSync.rest', { count: slips.rest })
      : (reading ??
        (good
          ? slips.folders
              .map((f) => t('folderSync.fromFolder', { name: f.name, count: f.count }))
              .join(', ')
          : t('folderSync.failedBody')))
    : t(
        {
          grant: 'folderSync.grantBody',
          denied: 'folderSync.deniedBody',
          deniedAgain: 'folderSync.deniedAgainBody',
          error: 'folderSync.errorBody',
        }[bar.kind as 'grant' | 'denied' | 'deniedAgain' | 'error'],
      );
  // Once per state, not for every slip that is read.
  useEffect(() => announce(title), [announce, title]);

  const review = (to: string, label: string) => (
    <Button
      block
      onClick={() => {
        seenSkipped();
        navigate(to);
      }}
    >
      {label}
      <ChevronRight size={20} aria-hidden="true" />
    </Button>
  );
  return (
    <div className={s.bar} data-testid="sync-bar" data-kind={bar.kind}>
      <div>
        <h2 className={s.barTitle}>{title}</h2>
        <p className={s.muted}>{body}</p>
        {slips && slips.rest > 0 && reading && <p className={s.muted}>{reading}</p>}
        {slips && !reading && good > 0 && slips.failed > 0 && (
          <p className={s.muted}>
            {t('folderSync.failed', { count: slips.failed })}{' '}
            <Link to="/add">{t('folderSync.see')}</Link>
          </p>
        )}
      </div>
      {slips ? (
        <>
          {reading && (
            <ProgressBar
              value={loading ?? slips.percent}
              indeterminate={loading === 0 || loading === 100}
              label={t(loading === null ? 'folderSync.readingLabel' : 'folderSync.loadingLabel')}
            />
          )}
          {slips.ready > 0 && (!reading || slips.rest > 0)
            ? review('/add/review', t('folderSync.review'))
            : !reading && review('/add', t('folderSync.seeFailed'))}
        </>
      ) : bar.kind === 'grant' ? (
        <Button
          block
          icon={<RefreshCw size={20} aria-hidden="true" />}
          onClick={() => void sync('tap')}
        >
          {t('folderSync.syncNow')}
        </Button>
      ) : (
        <div className={s.two}>
          <PickImagesButton variant="secondary" />
          {bar.kind === 'deniedAgain' ? (
            <Button block onClick={() => navigate('/sync')}>
              {t('folderSync.rechoose')}
            </Button>
          ) : (
            <Button block onClick={() => void sync('tap')}>
              {t('folderSync.tryAgain')}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export function SyncBar({ inline = false }: { inline?: boolean }) {
  const bar = useSyncBar();
  if (!bar) return null;
  const body = <BarBody bar={bar} />;
  return inline ? body : <ActionFooter className={s.dock}>{body}</ActionFooter>;
}

/** Room at the end of Home so the last card can scroll out from under the bar. */
export const SyncBarSpace = () => <div className={s.space} aria-hidden="true" />;

/** The status that needs nothing from the user. Always there once set up, so it is announced. */
export function SyncLine() {
  const { t } = useTranslation();
  const time = useSyncTime();
  const { phase, config, last, lastRound } = useFolderSyncStore();
  const skipped = useQueueStore(
    (st) => st.items.filter((i) => i.syncKey && i.decision === 'skipped').length,
  );
  const bar = useSyncBar();
  if (!config || config.paused) return null;
  const bad = (last?.folders ?? []).filter((f) => f.status !== 'ok').map((f) => f.name);
  const at = lastRound ? time(lastRound.at) : null;
  const Icon = phase === 'scanning' ? LoaderCircle : last ? CircleCheck : History;
  const nothing = phase === 'idle' && last && !last.queued && !bar && !skipped && !bad.length;
  return (
    <div className={s.line} data-testid="sync-line">
      <p role="status" className={s.lineText}>
        {(phase === 'scanning' || at) && (
          <Icon
            size={16}
            aria-hidden="true"
            className={phase === 'scanning' ? s.spin : undefined}
          />
        )}
        {phase === 'scanning'
          ? t('folderSync.scanning')
          : at && t(nothing ? 'folderSync.nothingNew' : 'folderSync.lastChecked', { time: at })}
      </p>
      {phase === 'idle' && bad.length > 0 && (
        <p className={s.lineText}>
          {t('folderSync.folderProblem', { names: bad.join(', ') })}
          <Link to="/sync">{t('folderSync.seeFolders')}</Link>
        </p>
      )}
      {!bar && skipped > 0 && (
        <p className={s.lineText}>
          {t('folderSync.skippedNow', { count: skipped })}
          <Link to="/add/review">{t('folderSync.seeSkipped')}</Link>
        </p>
      )}
    </div>
  );
}
