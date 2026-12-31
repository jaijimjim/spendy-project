import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useBillStore } from '../../store/billStore';

/** Saved bills, loaded on first use. */
export function useBills() {
  const { ready, init } = useBillStore.getState();
  if (!ready) init();
  return useBillStore((st) => st.bills);
}

/**
 * Focus the page title when the step changes. These pages load on demand, so the shell's own title
 * focus (`useRouteFocus`) may have landed on the loading title: take over when focus was lost.
 */
export function useTitleFocus(step = '') {
  const { key } = useLocation();
  const shown = useRef<string | null>(null);
  useEffect(() => {
    const first = shown.current === null;
    if (shown.current === step) return;
    shown.current = step;
    if (first && (key === 'default' || document.activeElement !== document.body)) return;
    document.querySelector<HTMLElement>('main [data-page-title]')?.focus();
    window.scrollTo({ top: 0 });
  }, [step, key]);
}

/**
 * While a sheet is open the device's back button closes it instead of leaving the page (BUG-066):
 * the open sheet is one extra history entry for the same address.
 */
export function useBackCloses(open: boolean, close: () => void) {
  const latest = useRef(close);
  useEffect(() => {
    latest.current = close;
  });
  useEffect(() => {
    if (!open) return;
    let entry: string | null = null;
    const onPop = () => {
      entry = null;
      latest.current();
    };
    // After the current event, so an effect that is run twice (StrictMode) adds one entry.
    const timer = window.setTimeout(() => {
      window.history.pushState(window.history.state, '');
      entry = window.location.href;
      window.addEventListener('popstate', onPop);
    });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('popstate', onPop);
      // Closed on the page: take the extra entry away, unless the page itself has changed.
      if (entry === window.location.href) window.history.back();
    };
  }, [open]);
}
