import { useSyncExternalStore } from 'react';

/** Same breakpoint as the CSS `@media (min-width: 1024px)` desktop layout. */
export const DESKTOP_QUERY = '(min-width: 1024px)';

function subscribe(query: string, onChange: () => void) {
  const list = typeof window === 'undefined' ? undefined : window.matchMedia?.(query);
  if (!list) return () => {};
  list.addEventListener?.('change', onChange);
  return () => list.removeEventListener?.('change', onChange);
}

/** Live `matchMedia` result; false where matchMedia is unavailable (jsdom, very old browsers). */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (cb) => subscribe(query, cb),
    () => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches,
    () => false,
  );
}

export const useIsDesktop = () => useMediaQuery(DESKTOP_QUERY);
