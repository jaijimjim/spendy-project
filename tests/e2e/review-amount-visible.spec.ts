/**
 * BUG-036 (OMX-060b AC2) — on a phone, opening a slip shows the whole slip image and the amount that
 * will be saved above the footer, without scrolling; "ยอดตรง" itself always carries that amount, so
 * at 200% text (where they cannot all fit) nobody confirms a number they have not seen.
 * Synthetic slip images and fake OCR text only.
 */
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { seed, setup, showSlip, tx } from './helpers';

const image = (id: string) =>
  fileURLToPath(new URL(`../fixtures/slips/images/${id}.png`, import.meta.url));
const slip = (amount: string, time: string, payee: string) =>
  `โอนเงินสำเร็จ\n13 พ.ย. 69 ${time} น.\nไปยัง\n${payee}\nจำนวน: ${amount}`;

/** Every state of the amount box: plain, long amount, duplicate, unusual, unreadable. */
const SLIPS = [
  { id: 'b01-transfer-th-person', text: slip('13.00 บาท', '18:20', 'GrabFood'), amount: '13.00' },
  {
    id: 'b02-transfer-th-grabfood-balance',
    text: slip('1,234,567.89 บาท', '12:05', 'นาย ทดสอบ หนึ่ง'),
    amount: '1,234,567.89',
  },
  {
    id: 'b03-transfer-en-grab-ride',
    text: slip('245.00 บาท', '14:35', 'ร้าน ทดสอบ'),
    amount: '245.00',
  },
  { id: 'b04-qr-cafe-amazon', text: slip('1.00 บาท', '12:30', 'นาย ทดสอบ สอง'), amount: '1.00' },
  {
    id: 'b05-bill-electricity',
    text: 'โอนเงินสำเร็จ\n13 พ.ย. 69 09:00 น.\nไปยัง\nนาง ทดสอบ สาม\nจำนวน:',
    amount: null,
  },
];

async function open(page: Page, lang: 'th' | 'en', scale: number) {
  await setup(
    page,
    { fakeOcr: Object.fromEntries(SLIPS.map((s) => [`${s.id}.png`, s.text])) },
    lang,
  );
  await seed(page, [tx({ amountSatang: 24500, time: '14:35', payee: 'ร้าน ทดสอบ' })], lang);
  await page.addInitScript((pct) => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.fontSize = `${pct}%`;
    });
  }, scale);
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(SLIPS.map((s) => image(s.id)));
  await page.getByRole('button', { name: lang === 'th' ? /ตรวจรายการ \(5/ : /Review \(5/ }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(5);
  await page.evaluate(() => document.fonts.ready);
}

/** Where the open slip's image and amount are, against the header and the footer. */
const measure = (page: Page) =>
  page.evaluate(() => {
    const card = document.querySelector('[data-testid=review-card]:not([hidden])')!;
    const footer = document.querySelector<HTMLElement>('[data-omx-footer]')!;
    const img = card.querySelector('img')!.getBoundingClientRect();
    const amount = card.querySelector('[data-testid=verify-amount-value]')!.getBoundingClientRect();
    const fixed = getComputedStyle(footer).position === 'fixed';
    return {
      scrollY: window.scrollY,
      limit: fixed ? footer.getBoundingClientRect().top : window.innerHeight,
      image: { top: img.top, bottom: img.bottom, height: img.height },
      amount: { top: amount.top, bottom: amount.bottom },
    };
  });

for (const [width, height] of [
  [390, 844],
  [320, 640],
] as const)
  for (const lang of ['th', 'en'] as const)
    for (const colorScheme of ['light', 'dark'] as const)
      test(`BUG-036 — ${width}×${height} ${lang} ${colorScheme}: image and amount are above the footer when a slip opens`, async ({
        page,
        isMobile,
      }) => {
        test.skip(!isMobile, 'phone layout');
        await page.emulateMedia({ colorScheme });
        await page.setViewportSize({ width, height });
        await open(page, lang, 100);
        for (const [i, s] of SLIPS.entries()) {
          await showSlip(page, i);
          await expect(page.getByTestId('review-card').nth(i)).toBeVisible();
          await expect
            .poll(
              async () => {
                const m = await measure(page);
                return {
                  scrolled: m.scrollY,
                  imageFits: m.image.top >= 0 && m.image.bottom <= m.limit,
                  amountFits: m.amount.top >= m.image.bottom && m.amount.bottom <= m.limit,
                  imageIsUsable: m.image.height >= 150,
                };
              },
              { message: `slip ${i + 1} (${s.id})`, timeout: 3_000 },
            )
            .toEqual({ scrolled: 0, imageFits: true, amountFits: true, imageIsUsable: true });
        }
      });

for (const [width, height] of [
  [390, 844],
  [320, 640],
] as const)
  for (const lang of ['th', 'en'] as const)
    for (const scale of [100, 200])
      test(`BUG-036 — ${width}×${height} ${lang} text ${scale}%: the confirm button says the amount it saves`, async ({
        page,
        isMobile,
      }) => {
        test.skip(!isMobile, 'phone layout');
        await page.setViewportSize({ width, height });
        await open(page, lang, scale);
        for (const [i, s] of SLIPS.entries()) {
          await showSlip(page, i);
          const confirm = page.getByTestId('step-confirm');
          if (s.amount === null) {
            await expect(confirm).toHaveCount(0);
            continue;
          }
          await expect(confirm).toContainText(s.amount);
          await expect(confirm).toHaveAccessibleName(new RegExp(s.amount.replace(/[.]/g, '\\.')));
          const fit = await confirm.evaluate((e) => e.scrollWidth - e.clientWidth);
          expect(fit, 'amount fits the button').toBeLessThanOrEqual(0);
        }
        // editing still works from the same screen and the box shows the new amount
        await showSlip(page, 0);
        const card = page.getByTestId('review-card').first();
        await card.getByRole('button', { name: /^(แก้ยอด|Edit amount)/ }).click();
        await card.locator('input[id$="-amount"]').fill('65');
        await expect(card.getByTestId('verify-amount-value')).toContainText('65.00');
      });
