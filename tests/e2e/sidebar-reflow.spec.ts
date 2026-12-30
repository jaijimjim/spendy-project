/**
 * BUG-035 (TC-242, WCAG 1.4.4) — desktop sidebar at 1280×900 with text at 100/150/200%, TH + EN.
 * Labels are never clipped by their own control, and every control plus the privacy line can be
 * reached by keyboard and by scrolling. Text size is emulated with a root font-size, as in
 * reflow.spec.ts. Runs in the `desktop` project only (the sidebar is hidden below 1024px).
 */
import { expect, test, type Locator } from '@playwright/test';
import { setup } from './helpers';

/**
 * How far the visible label sticks out of its control or of the sidebar, in px. Measures the text
 * itself: scrollHeight also counts the language switch's enlarged hit area, and the screen-reader
 * text is hidden on purpose.
 */
const labelOverflow = (el: Locator) =>
  el.evaluate((e) => {
    const box = e.getBoundingClientRect();
    const aside = e.closest('aside')!;
    const right = Math.min(box.right, aside.getBoundingClientRect().left + aside.clientWidth);
    const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    let out = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement!.closest('.omx-visually-hidden')) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of Array.from(range.getClientRects()))
        out = Math.max(
          out,
          box.top - r.top,
          r.bottom - box.bottom,
          box.left - r.left,
          r.right - right,
        );
    }
    return out;
  });

for (const scale of [100, 150, 200])
  for (const lang of ['th', 'en'] as const)
    test.describe(`BUG-035 — sidebar at ${scale}% text, ${lang}`, () => {
      test.beforeEach(async ({ page, isMobile }) => {
        test.skip(isMobile, 'desktop sidebar only');
        await setup(page, {}, lang);
        await page.goto('./#/');
        await page.evaluate((pct) => {
          document.documentElement.style.fontSize = `${pct}%`;
        }, scale);
        await page.evaluate(() => document.fonts.ready);
      });

      test('no label is clipped', async ({ page }) => {
        const controls = page.locator('aside').locator('button, a');
        await expect(controls).toHaveCount(7); // add + 4 links + TH/EN
        for (const el of await controls.all())
          // 2px: a line's text box is a little taller than its line-height
          expect.soft(await labelOverflow(el), await el.innerText()).toBeLessThanOrEqual(2);
        const add = await controls.first().evaluate((e) => ({
          height: e.scrollHeight - e.clientHeight,
          width: e.scrollWidth - e.clientWidth,
        }));
        expect(add, 'add button content fits its box').toEqual({ height: 0, width: 0 });
      });

      test('every control is reachable by keyboard and scrolling', async ({ page }) => {
        const aside = page.locator('aside');
        const controls = await aside.locator('button, a').all();
        await controls[0]!.focus();
        for (const [i, el] of controls.entries()) {
          if (i > 0) await page.keyboard.press('Tab');
          await expect(el).toBeFocused();
          await expect(el).toBeInViewport({ ratio: 0.99 });
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await aside.hover({ position: { x: 20, y: 400 } });
        await page.mouse.wheel(0, 3000);
        await expect(aside.locator('p').last()).toBeInViewport({ ratio: 0.99 });
      });
    });
