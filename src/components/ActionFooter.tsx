import { useCallback, useEffect, useRef, type ReactNode } from 'react';

const VAR = '--omx-action-footer-h';

/**
 * Fixed action bar at the bottom of a page (Add, Review, transaction form). While it is fixed
 * (mobile), it publishes the height it covers as `--omx-action-footer-h` on <html> so the toast
 * region sits above it and never covers the primary action — even at 200% text (OMX-061 AC4).
 */
export function ActionFooter({ className, children }: { className?: string; children: ReactNode }) {
  const cleanup = useRef<(() => void) | null>(null);

  const ref = useCallback((el: HTMLDivElement | null) => {
    cleanup.current?.();
    cleanup.current = null;
    if (!el) return;
    const root = document.documentElement;
    const update = () => {
      if (getComputedStyle(el).position !== 'fixed') return root.style.removeProperty(VAR);
      const covered = Math.max(0, window.innerHeight - el.getBoundingClientRect().top);
      root.style.setProperty(VAR, `${Math.ceil(covered)}px`);
    };
    update();
    const ro = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
    ro?.observe(el);
    window.addEventListener('resize', update);
    cleanup.current = () => {
      ro?.disconnect();
      window.removeEventListener('resize', update);
      root.style.removeProperty(VAR);
    };
  }, []);

  useEffect(() => () => cleanup.current?.(), []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
