/**
 * Visual capture of key screens at 375px (DPR 1) for design review against design/mockups.png.
 * Not an assertion suite — run with `npx playwright test --project=screens`.
 */
import { test } from '@playwright/test';
import { confirmName, makePng, seed, setup, showSlip, SAMPLE } from './helpers';

const out = (name: string) => `test-results/screens/${name}.png`;

test('capture key screens', async ({ page }) => {
  await setup(page);
  await seed(page, SAMPLE);
  await page.goto('./#/');
  await page.getByTestId('balance').waitFor();
  await page.screenshot({ path: out('1-dashboard'), fullPage: true });

  await page.getByRole('button', { name: 'เพิ่ม', exact: true }).click();
  await page.getByRole('dialog').waitFor();
  await page.waitForTimeout(400);
  await page.screenshot({ path: out('2-add-sheet') });
  await page.keyboard.press('Escape');

  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles([
    { name: 'slip-bill.png', mimeType: 'image/png', buffer: makePng(1, 40) },
    { name: 'slip-food.png', mimeType: 'image/png', buffer: makePng(2, 40) },
    { name: 'slip-noamount.png', mimeType: 'image/png', buffer: makePng(3, 40) },
    { name: 'corrupt-slip.png', mimeType: 'image/png', buffer: makePng(4, 40) },
    { name: 'notes.gif', mimeType: 'image/gif', buffer: Buffer.from('GIF89a') },
  ]);
  await page.getByText('อ่านไม่สำเร็จ', { exact: true }).waitFor();
  await page.waitForTimeout(300);
  await page.screenshot({ path: out('3-add-queue'), fullPage: true });

  await page.getByRole('button', { name: /ตรวจรายการ/ }).click();
  await page.getByTestId('review-card').first().waitFor();
  await page.screenshot({ path: out('4-review'), fullPage: true });

  await page.goto('./#/transactions');
  await page.getByRole('button', { name: /ตัวกรอง/ }).waitFor();
  await page.screenshot({ path: out('5-transactions'), fullPage: true });

  await page.goto('./#/transactions/new');
  await page.getByLabel('จำนวนเงิน (บาท)').fill('120');
  await page.screenshot({ path: out('6-manual-form'), fullPage: true });

  await page.goto('./#/settings');
  await page.waitForTimeout(200);
  await page.screenshot({ path: out('7-settings'), fullPage: true });
});

test('capture dark EN dashboard', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await setup(page, {}, 'en');
  await seed(
    page,
    SAMPLE.map((t) =>
      t.date.startsWith('2026-10') && t.type === 'expense' ? { ...t, amountSatang: 6000000 } : t,
    ),
    'en',
  );
  await page.goto('./#/');
  await page.getByRole('button', { name: 'Previous month' }).click();
  await page.getByTestId('balance').waitFor();
  await page.screenshot({ path: out('8-dashboard-dark-en'), fullPage: true });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.screenshot({ path: out('9-dashboard-desktop'), fullPage: true });
});

// OMX-060a: amount-confirmation box at 390px, light + dark (synthetic OCR text, FB-017 pattern).
for (const scheme of ['light', 'dark'] as const)
  test(`capture review confirm 390 ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 390, height: 844 });
    const slip = (amount: string, payee: string) =>
      `โอนเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nไปยัง\n${payee}\n${amount}`;
    await setup(page, {
      fakeOcr: {
        'c-a.png': slip('จำนวน: 13.00 บาท', 'GrabFood'),
        'c-b.png': slip('จำนวน: 1.00 บาท', 'นาย ทดสอบ หนึ่ง'),
        'c-c.png': slip('จำนวน:', 'นาง ทดสอบ สาม'),
      },
    });
    await page.goto('./#/add');
    await page.getByTestId('file-input').setInputFiles(
      ['c-a.png', 'c-b.png', 'c-c.png'].map((name, i) => ({
        name,
        mimeType: 'image/png',
        buffer: makePng(60 + i, 40),
      })),
    );
    await page.getByRole('button', { name: /ตรวจรายการ \(3/ }).click();
    await page.getByTestId('review-card').first().waitFor();
    await showSlip(page, 1);
    await page.getByRole('button', { name: confirmName(2) }).click();
    await showSlip(page, 2);
    await page.getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 3' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: out(`10-review-confirm-390-${scheme}`) });
    await page.screenshot({ path: out(`11-review-confirm-390-${scheme}-full`), fullPage: true });
  });
