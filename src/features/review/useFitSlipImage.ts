import { useLayoutEffect, type RefObject } from 'react';

/** Below this the slip is too small to read, so the image keeps the CSS height and the page scrolls. */
export const MIN_IMAGE_PX = 150;
const GAP_PX = 8;

interface Room {
  /** Bottom edge of the space the footer leaves free, from the top of the page. */
  limit: number;
  imageTop: number;
  /** From the bottom of the image to the bottom of the whole amount box / of the amount itself. */
  boxBelow: number;
  amountBelow: number;
}

/**
 * Tallest slip image that still leaves the amount to verify above the footer: with the whole box
 * (buttons included) if the image stays readable, else with the amount alone, else `null` (large
 * text — no room for both; "ยอดตรง" carries the amount then).
 */
export function fitImageHeight({ limit, imageTop, boxBelow, amountBelow }: Room): number | null {
  for (const below of [boxBelow, amountBelow]) {
    const height = Math.floor(limit - GAP_PX - imageTop - below);
    if (height >= MIN_IMAGE_PX) return height;
  }
  return null;
}

/**
 * BUG-036: on a phone the slip image pushed the amount under the fixed footer, so "ยอดตรง" could be
 * tapped without seeing the number. Measures the real layout (strip, warning and footer wrap
 * differently per language, width and text size) and caps the image height to what is left.
 */
export function useFitSlipImage(
  image: RefObject<HTMLElement | null>,
  box: RefObject<HTMLElement | null>,
  amount: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useLayoutEffect(() => {
    const img = image.current;
    if (!enabled || !img || !box.current || !amount.current) return;
    const fit = () => {
      if (!box.current || !amount.current) return;
      const footer = document.querySelector<HTMLElement>('[data-omx-footer]');
      const covered =
        footer && getComputedStyle(footer).position === 'fixed'
          ? footer.getBoundingClientRect().height
          : 0;
      const r = img.getBoundingClientRect();
      const height = fitImageHeight({
        limit: window.innerHeight - covered,
        imageTop: r.top + window.scrollY,
        boxBelow: box.current.getBoundingClientRect().bottom - r.bottom,
        amountBelow: amount.current.getBoundingClientRect().bottom - r.bottom,
      });
      const value = height === null ? '' : `${height}px`;
      if (img.style.getPropertyValue('--fit-h') === value) return;
      if (value) img.style.setProperty('--fit-h', value);
      else img.style.removeProperty('--fit-h');
    };
    fit();
    const ro = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(fit);
    const footer = document.querySelector('[data-omx-footer]');
    for (const el of [box.current, footer, document.getElementById('main')])
      if (el) ro?.observe(el);
    window.addEventListener('resize', fit);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [image, box, amount, enabled]);
}
