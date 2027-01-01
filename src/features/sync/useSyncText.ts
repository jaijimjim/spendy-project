import { useTranslation } from 'react-i18next';
import { useFormat } from '../../i18n/format';

const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** "19:42 น." today, "เมื่อวาน 21:10 น.", else with the date. Real time, like the files' own. */
export function useSyncTime(): (at: number) => string {
  const { t } = useTranslation();
  const f = useFormat();
  return (at) => {
    const d = new Date(at);
    const now = new Date();
    const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    if (ymd(d) === ymd(now)) return t('folderSync.timeToday', { time });
    const before = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (ymd(d) === ymd(before)) return t('folderSync.timeYesterday', { time });
    return t('folderSync.timeDate', { date: f.date(ymd(d)), time });
  };
}
