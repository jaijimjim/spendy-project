/**
 * BUG-035 (TC-242, WCAG 1.4.4) — desktop sidebar at 1280×900 with text at 100/150/200%, and at
 * 1024/1100 px (narrowest desktop layout) with 150/200%, TH + EN.
 * Labels are never clipped by their own control, and every control plus the privacy line can be
 * reached by keyboard and by scrolling. Text size is emulated with a root font-size, as in
 * reflow.spec.ts. Runs in the `desktop` project only (the sidebar is hidden below 1024px).
 */
import { expect, test, type Locator } from '@playwright/test';
import { SAMPLE, seed, setup } from './helpers';

const CASES = [
  ...[100, 150, 200].map((scale) => ({ width: 1280, scale })),
  ...[1024, 1100].flatMap((width) => [150, 200].map((scale) => ({ width, scale }))),
];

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

for (const { width, scale } of CASES)
  for (const lang of ['th', 'en'] as const)
    test.describe(`BUG-035 — sidebar at ${width}px, ${scale}% text, ${lang}`, () => {
      test.beforeEach(async ({ page, isMobile }) => {
        test.skip(isMobile, 'desktop sidebar only');
        await page.setViewportSize({ width, height: 900 });
        await setup(page, {}, lang);
        await seed(page, SAMPLE, lang);
        await page.goto('./#/');
        await page.evaluate((pct) => {
          document.documentElement.style.fontSize = `${pct}%`;
        }, scale);
        await page.evaluate(() => document.fonts.ready);
      });

      test('no label is clipped', async ({ page }) => {
        const controls = page.locator('aside').locator('button, a');
        await expect(controls).toHaveCount(8); // add + 5 links + TH/EN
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

      test('no page overflows sideways and the content stays wider than the sidebar', async ({
        page,
      }) => {
        for (const path of ['', 'transactions', 'transactions/new', 'bills', 'add', 'settings']) {
          await page.evaluate((h) => (window.location.hash = `#/${h}`), path);
          await expect(page.locator('main [data-page-title]')).toBeVisible();
          const m = await page.evaluate(() => {
            const over = (e: Element) => e.scrollWidth - e.clientWidth;
            const aside = document.querySelector('aside')!;
            const main = document.querySelector('main')!;
            const css = getComputedStyle(main);
            const padding = parseFloat(css.paddingLeft) + parseFloat(css.paddingRight);
            return {
              // body hides overflow-x, so check main as well as the document
              overflow: {
                page: over(document.documentElement),
                aside: over(aside),
                main: over(main),
              },
              content: main.clientWidth - padding,
              sidebar: aside.offsetWidth,
            };
          });
          expect.soft(m.overflow, `#/${path}`).toEqual({ page: 0, aside: 0, main: 0 });
          expect.soft(m.content, `#/${path} content width`).toBeGreaterThan(m.sidebar);
        }
      });

      test('Home amounts are not cut off and menu icons keep their size', async ({ page }) => {
        await expect(page.getByTestId('balance')).toBeVisible();
        for (const id of ['balance', 'total-income', 'total-expense']) {
          const cut = await page.getByTestId(id).evaluate((e) => {
            const range = document.createRange();
            range.selectNodeContents(e);
            return (
              range.getBoundingClientRect().right -
              e.closest('section')!.getBoundingClientRect().right
            );
          });
          expect.soft(cut, id).toBeLessThanOrEqual(0);
        }
        for (const icon of await page.locator('aside nav svg').all())
          expect.soft((await icon.boundingBox())!.width).toBeCloseTo(22, 0);
      });
    });
