/**
 * BUG-059 / BUG-060 — a date in doubt can be reached and fixed at any text size, and the warnings
 * follow. Synthetic text only.
 */
import { expect, test, type Page } from '@playwright/test';
import { makePng, openCardForm, setup, showSlip } from './helpers';

const slip = (date: string, amountLine: string) =>
  `โอนเงินสำเร็จ\n${date} 14:35 น.\nไปยัง\nร้านทดสอบ\n${amountLine}`;
const TEXT = {
  date: slip('ว05พ.ย. 69', 'จำนวน: 99.00 บาท'),
  both: slip('ว05พ.ย. 69', '99.00'),
  amount: slip('12 พ.ย. 69', '99.00'),
  clean: slip('11 พ.ย. 69', 'จำนวน: 50.00 บาท'),
};
const LABEL = {
  th: { date: /^แก้วันที่/, amount: /^แก้ยอด/, review: /ตรวจรายการ \(1/ },
  en: { date: /^Edit date/, amount: /^Edit amount/, review: /Review \(1/ },
};
type Lang = keyof typeof LABEL;

async function open(page: Page, kind: keyof typeof TEXT, lang: Lang = 'th', scale = 100) {
  await setup(page, { fakeOcr: { 's.png': TEXT[kind] } }, lang);
  await page.addInitScript((pct) => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.fontSize = `${pct}%`;
    });
  }, scale);
  await page.goto('./#/add');
  await page
    .getByTestId('file-input')
    .setInputFiles({ name: 's.png', mimeType: 'image/png', buffer: makePng(31, 24) });
  await page.getByRole('button', { name: LABEL[lang].review }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(1);
  await showSlip(page, 0);
  return page.getByTestId('review-card');
}

for (const lang of ['th', 'en'] as const)
  for (const [kind, date, amount] of [
    ['date', 1, 0],
    ['both', 1, 1],
    ['amount', 0, 1],
    ['clean', 0, 1],
  ] as const)
    test(`BUG-059 — ${lang} ${kind}: buttons in the warning box`, async ({ page }) => {
      const box = (await open(page, kind, lang)).getByTestId('verify-amount');
      await expect(box.getByRole('button', { name: LABEL[lang].date })).toHaveCount(date);
      await expect(box.getByRole('button', { name: LABEL[lang].amount })).toHaveCount(amount);
    });

for (const [width, height, scale] of [
  [320, 640, 100],
  [320, 640, 150],
  [320, 640, 200],
  [360, 740, 200],
  [412, 915, 200],
  [1280, 900, 200],
] as const)
  for (const lang of ['th', 'en'] as const)
    test(`BUG-059 — ${width}/${scale}% ${lang}: "edit date" leads to a usable field`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile !== width < 1024, 'one layout per project');
      await page.setViewportSize({ width, height });
      const card = await open(page, 'date', lang, scale);
      const button = card.getByRole('button', { name: LABEL[lang].date });
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await button.click();
      const input = card.locator('input[type=date]');
      await expect(input).toBeFocused();
      const got = await input.evaluate((e) => {
        const r = e.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return {
          width: e.clientWidth,
          field: e.parentElement!.getBoundingClientRect().height,
          uncovered: hit === e,
          over: document.documentElement.scrollWidth - window.innerWidth,
          spill: Math.max(
            ...Array.from(e.parentElement!.children, (c) => c).map(
              (c) =>
                c.getBoundingClientRect().right - e.parentElement!.getBoundingClientRect().right,
            ),
          ),
        };
      });
      expect(got.width).toBeGreaterThanOrEqual(44);
      expect(got.field).toBeGreaterThanOrEqual(44);
      expect(got.uncovered).toBe(true);
      expect(got.over).toBeLessThanOrEqual(0);
      expect(got.spill).toBeLessThanOrEqual(0);
    });

for (const kind of ['date', 'both'] as const)
  test(`BUG-060 — ${kind}: after the date is changed the date warnings are gone`, async ({
    page,
    isMobile,
  }) => {
    if (isMobile) await page.setViewportSize({ width: 320, height: 640 });
    const card = await open(page, kind);
    const box = card.getByTestId('verify-amount');
    await box.getByRole('button', { name: LABEL.th.date }).click();
    await card.locator('input[type=date]').fill('2026-11-10');
    await expect(box).not.toContainText('วันที่');
    await expect(box.getByRole('button', { name: LABEL.th.date })).toHaveCount(0);
    await expect(box.getByRole('button', { name: LABEL.th.amount })).toHaveCount(1);
    if (!isMobile) return;
    const tag = page.getByTestId('review-warning-tag');
    if (kind === 'date') await expect(tag).toHaveCount(0);
    else await expect(tag).toHaveText('ไม่แน่ใจ');
    // the change is remembered when Review is left and opened again
    await page.goto('./#/add');
    await page.goto('./#/add/review');
    await showSlip(page, 0);
    await openCardForm(page.getByTestId('review-card'));
    await expect(box).not.toContainText('วันที่');
  });
