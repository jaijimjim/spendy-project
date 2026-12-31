/**
 * BUG-038 / BUG-047 — the Review card at large text and on narrow screens. Synthetic slips and fake
 * OCR text only.
 */
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { seed, setup, tx } from './helpers';

const image = (id: string) =>
  fileURLToPath(new URL(`../fixtures/slips/images/${id}.png`, import.meta.url));

async function open(page: Page, lang: 'th' | 'en', width: number, text: string) {
  await page.setViewportSize({ width, height: 640 });
  await setup(page, { fakeOcr: { 'b01-transfer-th-person.png': text } }, lang);
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.fontSize = '200%';
    });
  });
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(image('b01-transfer-th-person'));
  await page.getByRole('button', { name: lang === 'th' ? /ตรวจรายการ \(1/ : /Review \(1/ }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(1);
  await page.evaluate(() => document.fonts.ready);
}

for (const width of [320, 390])
  for (const lang of ['th', 'en'] as const)
    test(`BUG-038 — ${width} ${lang} 200%: category, date and time are not cut off`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, 'phone layout');
      await open(
        page,
        lang,
        width,
        'โอนเงินสำเร็จ\n13 พ.ย. 69 14:35 น.\nไปยัง\nร้านอาหารทดสอบ\nจำนวน: 245.00 บาท',
      );
      const cut = await page
        .locator('[class*=metaLine]:not([data-testid=review-payee-line])')
        .evaluateAll((els) => els.map((e) => e.scrollWidth - e.clientWidth));
      expect(cut.length).toBeGreaterThanOrEqual(2);
      for (const over of cut) expect(over).toBeLessThanOrEqual(0);
    });

const slip = (amount: string, payee: string) =>
  `โอนเงินสำเร็จ\n13 พ.ย. 69 14:35 น.\nไปยัง\n${payee}\nจำนวน: ${amount}`;
const CASES = {
  duplicate: { text: slip('245.00 บาท', 'ร้าน ทดสอบ'), th: 'อาจซ้ำ', en: 'Possible duplicate' },
  // a date misread by OCR (BUG-041) makes the slip one to check
  unsure: {
    text: slip('99.00 บาท', 'GrabFood').replace('13 พ.ย.', 'ว05ธค.'),
    // only the date is in doubt, so the tag says that (BUG-054)
    th: 'ตรวจวันที่',
    en: 'Check date',
  },
  clean: { text: slip('99.00 บาท', 'GrabFood'), th: null, en: null },
} as const;

async function openCase(
  page: Page,
  lang: 'th' | 'en',
  [width, height, scale]: readonly [number, number, number],
  text: string,
) {
  await page.setViewportSize({ width, height });
  await setup(page, { fakeOcr: { 'b01-transfer-th-person.png': text } }, lang);
  await seed(page, [tx({ amountSatang: 24500, time: '14:35', payee: 'ร้าน ทดสอบ' })], lang);
  await page.addInitScript((pct) => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.fontSize = `${pct}%`;
    });
  }, scale);
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(image('b01-transfer-th-person'));
  await page.getByRole('button', { name: lang === 'th' ? /ตรวจรายการ \(1/ : /Review \(1/ }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(1);
  await page.evaluate(() => document.fonts.ready);
}

const SIZES = [
  [320, 640, 100],
  [320, 640, 200],
  [412, 915, 200],
] as const;

for (const size of SIZES)
  for (const lang of ['th', 'en'] as const)
    for (const [name, c] of Object.entries(CASES))
      test(`BUG-047 — ${size.join('/')} ${lang} ${name} slip`, async ({ page, isMobile }) => {
        test.skip(!isMobile, 'phone layout');
        await openCase(page, lang, size, c.text);
        const tag = page.getByTestId('review-warning-tag');
        const confirm = page.getByTestId('step-confirm');
        const word = c[lang];
        if (word === null) {
          await expect(tag).toHaveCount(0);
          await expect(confirm).not.toHaveAttribute('aria-describedby');
          return;
        }
        // AC1: seen as the slip opens, without scrolling
        await expect(tag).toHaveText(word);
        await expect(tag).toBeInViewport({ ratio: 1 });
        expect(await page.evaluate(() => window.scrollY)).toBe(0);
        // AC2: both ends of the full warning can be scrolled into view and are not covered
        const full = page.locator('[id$="-verify-text"]');
        for (const edge of ['start', 'end'] as const)
          expect(
            await full.evaluate((e, block) => {
              e.scrollIntoView({ block });
              const r = e.getBoundingClientRect();
              const y = block === 'start' ? r.top + 4 : r.bottom - 4;
              return e.contains(document.elementFromPoint(r.left + r.width / 2, y));
            }, edge),
            `${edge} of the warning`,
          ).toBe(true);
        await page.evaluate(() => window.scrollTo(0, 0));
        // AC4: the confirm button is described by the warning
        await expect(confirm).toHaveAccessibleDescription((await full.innerText()).trim());
        await confirm.click();
        await expect(tag).toHaveCount(0);
      });

test('BUG-047 — 360/100% keeps the old look (no tag shown)', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone layout');
  await openCase(page, 'th', [360, 740, 100], CASES.duplicate.text);
  await expect(page.getByTestId('review-warning-tag')).toBeHidden();
});
