import { useCallback, useEffect, useRef, type ReactNode } from 'react';

const VAR = '--omx-action-footer-h';
/** BUG-033: height a desktop `sticky` footer covers at the bottom — only for scroll-padding. */
const STICKY_VAR = '--omx-sticky-footer-h';
/** BUG-030: a fixed (or sticky) footer may cover at most this share of the screen. */
export const MAX_FIXED_SHARE = 0.3;

/**
 * Action bar at the bottom of a page (Add, Review, transaction form).
 *
 * On mobile the page CSS makes it `position: fixed`. While fixed it publishes the height it
 * covers as `--omx-action-footer-h` on <html>: the toast region sits above it (OMX-061 AC4), the
 * page reserves that much padding and `scroll-padding-bottom` keeps keyboard focus above it.
 *
 * On desktop the page CSS makes it `position: sticky` inside the column (`data-omx-footer="inline"`).
 * It is in the flow, so nothing is reserved, but while it sticks to the bottom it covers the
 * content scrolling under it (BUG-033, WCAG 2.4.11) — so it publishes that height as
 * `--omx-sticky-footer-h`, used only by `scroll-padding-bottom`.
 *
 * BUG-030 (WCAG 2.4.11 / 1.4.10): with large text or on a short screen the footer can cover half
 * the screen or more. When it would cover more than {@link MAX_FIXED_SHARE} of the viewport it is
 * marked `data-omx-footer="static"` and flows as a normal block after the content instead. The
 * check measures real heights (not a media query), so it follows the user's text size whatever
 * sets it. It is stable: a static footer is at least as tall as the pinned one, so it only goes
 * back to fixed/sticky once it would fit.
 *
 * Whatever covers the bottom, a focused control under it is scrolled up to the scroll-padding
 * edge on `focusin` (browsers do not scroll a control that is geometrically inside the viewport).
 */
export function ActionFooter({ className, children }: { className?: string; children: ReactNode }) {
  const cleanup = useRef<(() => void) | null>(null);

  const ref = useCallback((el: HTMLDivElement | null) => {
    cleanup.current?.();
    cleanup.current = null;
    if (!el) return;
    const root = document.documentElement;
    const clear = () => {
      root.style.removeProperty(VAR);
      root.style.removeProperty(STICKY_VAR);
    };
    const update = () => {
      if (el.dataset.omxFooter === 'static') delete el.dataset.omxFooter; // measure the CSS position
      const cs = getComputedStyle(el);
      const pinned = cs.position === 'fixed' || cs.position === 'sticky';
      if (!pinned) {
        el.dataset.omxFooter = 'inline';
        return clear();
      }
      const h = el.getBoundingClientRect().height;
      if (h > window.innerHeight * MAX_FIXED_SHARE) {
        el.dataset.omxFooter = 'static';
        return clear();
      }
      if (cs.position === 'sticky') {
        el.dataset.omxFooter = 'inline';
        root.style.removeProperty(VAR);
        const bottom = parseFloat(cs.bottom) || 0;
        root.style.setProperty(STICKY_VAR, `${Math.ceil(h + Math.max(0, bottom))}px`);
        return;
      }
      el.dataset.omxFooter = 'fixed';
      root.style.removeProperty(STICKY_VAR);
      const covered = Math.max(0, window.innerHeight - el.getBoundingClientRect().top);
      root.style.setProperty(VAR, `${Math.ceil(covered)}px`);
    };
    // BUG-030/033: browsers do not scroll a focused control that is still inside the viewport,
    // even when it sits (partly or wholly) under the fixed or stuck-sticky footer — nudge it up to
    // the scroll-padding edge.
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target;
      if (el.dataset.omxFooter === 'static' || !(target instanceof HTMLElement)) return;
      if (el.contains(target)) return;
      const position = getComputedStyle(el).position;
      if (position !== 'fixed' && position !== 'sticky') return;
      const r = target.getBoundingClientRect();
      const f = el.getBoundingClientRect();
      if (r.bottom > f.top && r.top < f.bottom) target.scrollIntoView?.({ block: 'nearest' });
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
      clear();
    };
  }, []);

  useEffect(() => () => cleanup.current?.(), []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
