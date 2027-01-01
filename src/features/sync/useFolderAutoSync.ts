/**
 * Pulls new slips when the app opens and whenever the tab becomes visible again — no tap needed
 * (AC2b, AC2d). `hold` = the user is checking slips, filling a form or splitting a bill: wait until
 * they leave that page, then pull (also the next batch once a full queue has been checked).
 */
import { useEffect, useRef } from 'react';
import { useFolderSyncStore } from '../../store/folderSyncStore';

export function useFolderAutoSync(hold: boolean): void {
  const holding = useRef(hold);
  const waiting = useRef(false);
  holding.current = hold;

  useEffect(() => {
    let cancelled = false;
    const pull = (trigger: 'open' | 'visible') => {
      if (holding.current) waiting.current = true;
      else void useFolderSyncStore.getState().sync(trigger);
    };
    void useFolderSyncStore
      .getState()
      .init()
      .then(() => {
        if (!cancelled) pull('open');
      });
    const onVisible = () => {
      if (document.visibilityState === 'visible') pull('visible');
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    if (hold) return;
    const { last, sync } = useFolderSyncStore.getState();
    if (!waiting.current && !last?.remaining) return;
    waiting.current = false;
    void sync('visible');
  }, [hold]);
}
