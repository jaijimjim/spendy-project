import { useCallback, useEffect, useRef, type ReactNode } from 'react';

const VAR = '--omx-action-footer-h';
/** BUG-030: a fixed footer may cover at most this share of the screen. */
export const MAX_FIXED_SHARE = 0.3;

/**
 * Action bar at the bottom of a page (Add, Review, transaction form).
 *
 * On mobile the page CSS makes it `position: fixed`. While fixed it publishes the height it
 * covers as `--omx-action-footer-h` on <html>: the toast region sits above it (OMX-061 AC4), the
 * page reserves that much padding and `scroll-padding-bottom` keeps keyboard focus above it.
 *
 * BUG-030 (WCAG 2.4.11 / 1.4.10): with large text or on a short screen the footer can cover half
 * the screen or more. When it would cover more than {@link MAX_FIXED_SHARE} of the viewport it is
 * marked `data-omx-footer="static"` and flows as a normal block after the content instead. The
 * check measures real heights (not a media query), so it follows the user's text size whatever
 * sets it. It is stable: a static footer is at least as tall as the fixed one, so it only goes
 * back to fixed once it would fit.
 */
export function ActionFooter({ className, children }: { className?: string; children: ReactNode }) {
  const cleanup = useRef<(() => void) | null>(null);

  const ref = useCallback((el: HTMLDivElement | null) => {
    cleanup.current?.();
    cleanup.current = null;
    if (!el) return;
    const root = document.documentElement;
    const update = () => {
      const wasStatic = el.dataset.omxFooter === 'static';
      if (!wasStatic && getComputedStyle(el).position !== 'fixed') {
        el.dataset.omxFooter = 'inline'; // desktop: sticky inside the column — nothing to reserve
        return root.style.removeProperty(VAR);
      }
      const tooTall = el.getBoundingClientRect().height > window.innerHeight * MAX_FIXED_SHARE;
      el.dataset.omxFooter = tooTall ? 'static' : 'fixed';
      if (tooTall) return root.style.removeProperty(VAR);
      if (wasStatic && getComputedStyle(el).position !== 'fixed') {
        el.dataset.omxFooter = 'inline';
        return root.style.removeProperty(VAR);
      }
      const covered = Math.max(0, window.innerHeight - el.getBoundingClientRect().top);
      root.style.setProperty(VAR, `${Math.ceil(covered)}px`);
    };
    // BUG-030: browsers do not scroll a focused control that is still partly visible, even when
    // its lower part sits under the fixed footer — nudge it up to the scroll-padding edge.
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target;
      if (el.dataset.omxFooter !== 'fixed' || !(target instanceof HTMLElement)) return;
      if (el.contains(target)) return;
      const r = target.getBoundingClientRect();
      if (r.bottom > el.getBoundingClientRect().top) target.scrollIntoView?.({ block: 'nearest' });
    };
    update();
    document.addEventListener('focusin', onFocusIn);
    const ro = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
    ro?.observe(el);
    window.addEventListener('resize', update);
    cleanup.current = () => {
      ro?.disconnect();
      window.removeEventListener('resize', update);
      document.removeEventListener('focusin', onFocusIn);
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
