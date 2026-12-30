/** OMX-066a spike: scan on app open and whenever the tab becomes visible again — no tap needed. */
import { useEffect } from 'react';
import { useFolderSyncStore } from '../../store/folderSyncStore';

export function useFolderAutoSync(): void {
  useEffect(() => {
    const { init, sync } = useFolderSyncStore.getState();
    let cancelled = false;
    void init().then(() => {
      if (!cancelled) void sync('open');
    });
    const onVisible = () => {
      if (document.visibilityState === 'visible')
        void useFolderSyncStore.getState().sync('visible');
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);
}
