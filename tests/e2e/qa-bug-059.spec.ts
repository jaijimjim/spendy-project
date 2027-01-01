/**
 * QA — BUG-059 / BUG-060: a date in doubt is fixed by touch and by keyboard at every phone width,
 * text size, language and theme, and the new date is what gets saved. Synthetic text only.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { confirmName, makePng, seed, setup, showSlip, tx } from './helpers';

const slip = (date: string, amount: string) =>
  `โอนเงินสำเร็จ\n${date} 14:35 น.\nไปยัง\nร้านทดสอบ\n${amount}`;
const TEXT = {
  date: slip('ว05พ.ย. 69', 'จำนวน: 99.00 บาท'),
  both: slip('ว05พ.ย. 69', '99.00'),
};
const L = {
  th: { date: /^แก้วันที่/, amount: /^แก้ยอด/, review: /ตรวจรายการ \(1/, word: 'วันที่' },
  en: { date: /^Edit date/, amount: /^Edit amount/, review: /Review \(1/, word: 'date' },
};
type Lang = keyof typeof L;
interface Options {
  lang?: Lang;
  scale?: number;
  theme?: 'light' | 'dark';
}

async function open(page: Page, kind: keyof typeof TEXT, o: Options = {}) {
  const { lang = 'th', scale = 100, theme = 'light' } = o;
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
  await setup(page, { fakeOcr: { 's.png': TEXT[kind] } }, lang);
  // one old expense in each month, so a wrong month shows in the totals
  const old = [
    tx({ amountSatang: 1000, date: '2026-11-02' }),
    tx({ amountSatang: 2000, date: '2026-10-02' }),
  ];
  await seed(page, old, lang);
  await page.addInitScript((pct) => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.fontSize = `${pct}%`;
    });
  }, scale);
  await page.goto('./#/add');
  await page
    .getByTestId('file-input')
    .setInputFiles({ name: 's.png', mimeType: 'image/png', buffer: makePng(31, 24) });
  await page.getByRole('button', { name: L[lang].review }).click();
  await showSlip(page, 0);
  return page.getByTestId('review-card');
}
const slipDates = (page: Page) =>
  page.evaluate(() =>
    (
      JSON.parse(localStorage.getItem('omx.v1')!) as {
        transactions: { amountSatang: number; date: string; source: string }[];
      }
    ).transactions
      .filter((t) => t.source === 'slip')
      .map((t) => `${t.date} ${t.amountSatang}`),
  );

for (const [width, height] of [
  [320, 640],
  [360, 740],
  [412, 915],
] as const)
  for (const scale of [100, 200])
    for (const lang of ['th', 'en'] as const)
      for (const theme of ['light', 'dark'] as const)
        for (const by of ['touch', 'keyboard'] as const)
          test(`date fixed by ${by} and saved — ${width}/${scale}% ${lang} ${theme}`, async ({
            page,
            isMobile,
          }) => {
            test.skip(!isMobile, 'phone layout');
            await page.setViewportSize({ width, height });
            const card = await open(page, 'date', { lang, scale, theme });
            const box = card.getByTestId('verify-amount');
            const button = box.getByRole('button', { name: L[lang].date });
            const input = card.locator('input[type=date]');
            await expect(page.getByTestId('review-warning-tag')).toHaveCount(1);

            if (by === 'touch') {
              await button.tap();
              await expect(input).toBeFocused();
              await input.tap(); // Playwright fails here if anything covers the field
            } else {
              for (let i = 0; i < 40; i++) {
                if (await button.evaluate((e) => e === document.activeElement)) break;
                await page.keyboard.press('Tab');
              }
              await expect(button).toBeFocused();
              await page.keyboard.press('Enter');
            }
            await expect(input).toBeFocused();
            expect(await input.evaluate((e) => e.clientWidth)).toBeGreaterThanOrEqual(44);
            await expect(input).toBeInViewport({ ratio: 0.9 });
            const axe = await new AxeBuilder({ page })
              .include('[data-testid=review-card]')
              .analyze();
            expect(axe.violations.map((v) => v.id)).toEqual([]);

            // step the month down: 5 Nov → 5 Oct, whatever the order of the date parts
            if (by === 'keyboard') {
              await page.keyboard.press('ArrowRight');
              await page.keyboard.press('ArrowDown');
            } else await input.fill('2026-10-05');
            await expect(input).not.toHaveValue('2026-11-05');
            const date = await input.inputValue();

            await expect(box).not.toContainText(L[lang].word);
            await expect(page.getByTestId('review-warning-tag')).toHaveCount(0);
            await page.getByRole('button', { name: confirmName(1, lang) }).click();
            await showSlip(page, 'summary');
            await page.getByTestId('save-confirmed').click();
            await expect.poll(() => slipDates(page)).toEqual([`${date} 9900`]);
          });

test('a date moved to another month reaches the list, both month totals and CSV', async ({
  page,
}) => {
  const card = await open(page, 'date');
  await card.getByRole('button', { name: L.th.date }).click();
  await card.locator('input[type=date]').fill('2026-10-05');
  await page.getByRole('button', { name: confirmName(1) }).click();
  await showSlip(page, 'summary');
  await page.getByTestId('save-confirmed').click();
  await expect.poll(() => slipDates(page)).toEqual(['2026-10-05 9900']);

  page.on('dialog', (d) => void d.accept().catch(() => undefined));
  await page.goto('./#/');
  await page.reload();
  await expect(page.getByTestId('total-expense')).toContainText('10.00');
  await page.getByRole('button', { name: 'เดือนก่อนหน้า' }).click();
  await expect(page.getByTestId('total-expense')).toContainText('119.00');
  await page.goto('./#/transactions');
  await expect(page.getByText('ร้านทดสอบ').first()).toBeVisible();

  await page.goto('./#/settings');
  await page.getByRole('button', { name: /ส่งออกข้อมูล/ }).click();
  await page.getByLabel(/CSV/).check();
  const [d] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'ดาวน์โหลด' }).click(),
  ]);
  const csv = Buffer.concat((await (await d.createReadStream()).toArray()) as Buffer[]).toString(
    'utf8',
  );
  const row = csv.split('\n').find((r) => r.includes('ร้านทดสอบ'));
  expect(row).toContain('2026-10-05');
  expect(row).toContain('99.00');
});

test('both in doubt: the amount warning survives a date change, also back to the read date', async ({
  page,
  isMobile,
}) => {
  const card = await open(page, 'both');
  const box = card.getByTestId('verify-amount');
  const input = card.locator('input[type=date]');
  await box.getByRole('button', { name: L.th.date }).click();
  const read = await input.inputValue();
  for (const value of ['2026-11-10', read]) {
    await input.fill(value);
    await expect(box).toContainText('ไม่แน่ใจยอด');
    await expect(box).not.toContainText('วันที่');
    await expect(box.getByRole('button', { name: L.th.amount })).toHaveCount(1);
    await expect(card.locator('[id$="-amount"][aria-describedby]')).toHaveCount(1);
    if (isMobile) await expect(page.getByTestId('review-warning-tag')).toHaveText('ไม่แน่ใจ');
  }
  await page.getByRole('button', { name: confirmName(1) }).click();
  await showSlip(page, 'summary');
  await page.getByTestId('save-confirmed').click();
  await expect.poll(() => slipDates(page)).toEqual([`${read} 9900`]);
});

test('an emptied date is an error, not a silent save', async ({ page }) => {
  const card = await open(page, 'date');
  await card.getByRole('button', { name: L.th.date }).click();
  const input = card.locator('input[type=date]');
  await input.fill('');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await input.fill('2026-11-10');
  await expect(input).not.toHaveAttribute('aria-invalid', 'true');
});
