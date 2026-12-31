/**
 * BUG-044 — a G-Wallet top-up starts skipped with a reason and is left out of the totals; the user
 * can still count it as an expense. Synthetic text only.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { confirmName, makePng, seed, setup, showSlip, tx } from './helpers';

const FAKE = {
  'top.png':
    'เติมเงินสำเร็จ\nนาย ทดสอบ หนึ่ง\nXXX-X-XX111-1\nเติมเงิน G-Wallet\n(G-WALLET)\nจำนวนเงิน 100.00 บาท\nวันที่ทำรายการ 05 พ.ย. 2569 - 12:41',
  'pay.png':
    'จ่ายเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nG-Wallet ID: **** *xxxxxx 0000\nไปยัง GrabFood\nจำนวน: 40.00 บาท',
};
const T = {
  th: {
    review: /ตรวจรายการ \(2/,
    reason: 'เติม G-Wallet ไม่นับเป็นรายจ่าย จะนับตอนจ่ายผ่าน PaoTang (อย่าลืมเพิ่มสลิป PaoTang)',
    short: 'เติม G-Wallet ไม่นับเป็นรายจ่าย',
    count: 'นับเป็นรายจ่าย — รายการ 1',
    start: 'ยืนยันแล้ว 0 · ข้าม 1 · ยังไม่ตรวจ 1',
  },
  en: {
    review: /Review \(2/,
    reason:
      'G-Wallet top-up — not an expense. It counts when you pay with PaoTang (remember to add those slips)',
    short: 'G-Wallet top-up — not an expense',
    count: 'Count as expense — item 1',
    start: '0 confirmed · 1 skipped · 1 to check',
  },
};
type Lang = keyof typeof T;

async function open(page: Page, lang: Lang, old: unknown[] = []) {
  await setup(page, { fakeOcr: FAKE }, lang);
  await seed(page, old, lang);
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(
    Object.keys(FAKE).map((name, i) => ({
      name,
      mimeType: 'image/png',
      buffer: makePng(90 + i, 24),
    })),
  );
  await page.getByRole('button', { name: T[lang].review }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(2);
}
const stored = (page: Page) =>
  page.evaluate(
    () =>
      (
        JSON.parse(localStorage.getItem('omx.v1') ?? '{"transactions":[]}') as {
          transactions: Record<string, unknown>[];
        }
      ).transactions,
  );
const amounts = async (page: Page) => (await stored(page)).map((t) => t.amountSatang).sort();

for (const lang of ['th', 'en'] as const) {
  test(`${lang}: the top-up is skipped with its reason; only the payment is saved and counted`, async ({
    page,
  }) => {
    const old = tx({ payee: 'เติมเงิน G-Wallet', amountSatang: 7000, categoryId: 'other' });
    await open(page, lang, [old]);
    await expect(page.getByTestId('confirm-status')).toHaveText(T[lang].start);
    await page.getByRole('button', { name: confirmName(2, lang) }).click();
    await showSlip(page, 0);
    const card = page.getByTestId('review-card').first();
    await expect(card.getByTestId('verify-amount')).toContainText(T[lang].reason);
    await expect(card.getByTestId('verify-amount-value')).toContainText('100.00');
    await showSlip(page, 'summary');
    await page.getByTestId('save-confirmed').click();
    await expect.poll(() => amounts(page)).toEqual([4000, 7000]);
    expect((await stored(page)).find((t) => t.id === old.id)).toEqual(old); // AC6
    await expect(page.getByTestId('review-card')).toHaveCount(1); // the top-up stays in Review
  });

  test(`${lang}: "count as expense" → confirm → saved`, async ({ page }) => {
    await open(page, lang);
    await showSlip(page, 0);
    await page.getByRole('button', { name: T[lang].count, exact: true }).click();
    expect(await amounts(page)).toEqual([]);
    await page.getByRole('button', { name: confirmName(1, lang) }).click();
    await showSlip(page, 'summary');
    await page.getByTestId('save-confirmed').click();
    await expect.poll(() => amounts(page)).toEqual([10000]);
  });

  for (const large of [false, true])
    test(`${lang}: 320px${large ? ', 200% text' : ''} — the reason is readable on the card and in the summary`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, 'mobile layout only');
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, lang);
      if (large) await page.addStyleTag({ content: 'html { font-size: 200% }' });
      const noSideScroll = () =>
        page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
      await showSlip(page, 0);
      const box = page.getByTestId('review-card').first().getByTestId('verify-amount');
      await expect(box.getByText(T[lang].reason)).toBeVisible();
      await expect(box.getByRole('button', { name: T[lang].count, exact: true })).toBeVisible();
      expect(await noSideScroll()).toBe(true);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      if (process.env.SHOTS)
        await page.screenshot({ path: `${process.env.SHOTS}/card-${lang}-${large}.png` });

      await showSlip(page, 'summary');
      const reason = page.getByTestId('review-summary').getByText(T[lang].short);
      await reason.scrollIntoViewIfNeeded();
      await expect(reason).toBeVisible();
      expect(await reason.evaluate((e) => e.scrollWidth <= e.clientWidth + 1)).toBe(true);
      expect(await noSideScroll()).toBe(true);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      if (process.env.SHOTS)
        await page.screenshot({ path: `${process.env.SHOTS}/sum-${lang}-${large}.png` });
    });
}
