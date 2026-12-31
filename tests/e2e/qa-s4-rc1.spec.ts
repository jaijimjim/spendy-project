/**
 * QA — Sprint 4 release candidate: everything of the sprint in one batch, from Review to totals, CSV
 * and backup, plus the open bugs found on the way. Synthetic text only.
 */
import { expect, test, type Page } from '@playwright/test';
import { confirmName, makePng, openCardForm, seed, setup, showSlip, tx } from './helpers';

const slip = (date: string, payee: string, amount: string) =>
  `โอนเงินสำเร็จ\n${date} 14:35 น.\nไปยัง\n${payee}\n${amount}`;
const FAKE: Record<string, string> = {
  'top.png':
    'เติมเงินสำเร็จ\nนาย ทดสอบ หนึ่ง\nXXX-X-XX111-1\nเติมเงิน G-Wallet\n(G-WALLET)\nจำนวนเงิน 100.00 บาท\nวันที่ทำรายการ 05 พ.ย. 2569 - 12:41',
  'pay.png':
    'จ่ายเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nG-Wallet ID: **** *xxxxxx 0000\nไปยัง GrabFood\nจำนวน: 40.00 บาท',
  'dup.png': slip('13 พ.ย. 69', 'ร้าน ทดสอบ', 'จำนวน: 245.00 บาท'),
  'date.png': slip('ว05พ.ย. 69', 'GrabFood', 'จำนวน: 99.00 บาท'),
  'amount.png': slip('12 พ.ย. 69', 'GrabFood', '99.00'),
  'clean.png': slip('11 พ.ย. 69', 'GrabFood', 'จำนวน: 50.00 บาท'),
};

async function open(page: Page, names: string[], old: unknown[] = []) {
  await setup(page, { fakeOcr: FAKE });
  await seed(page, old);
  await page.goto('./#/add');
  await page
    .getByTestId('file-input')
    .setInputFiles(
      names.map((name, i) => ({ name, mimeType: 'image/png', buffer: makePng(200 + i, 24) })),
    );
  await page.getByRole('button', { name: new RegExp(`ตรวจรายการ \\(${names.length}`) }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(names.length);
}
const saved = (page: Page) =>
  page.evaluate(() =>
    (
      JSON.parse(localStorage.getItem('omx.v1') ?? '{"transactions":[]}') as {
        transactions: { amountSatang: number; date: string }[];
      }
    ).transactions
      .map((t) => `${t.date} ${t.amountSatang}`)
      .sort(),
  );
async function exported(page: Page, csv: boolean) {
  await page.getByRole('button', { name: /ส่งออกข้อมูล/ }).click();
  if (csv) await page.getByLabel(/CSV/).check();
  const [d] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'ดาวน์โหลด' }).click(),
  ]);
  const chunks = await (await d.createReadStream()).toArray();
  return Buffer.concat(chunks as Buffer[]).toString('utf8');
}

test('mixed batch: top-up and duplicate stay out; edited date and amount reach totals, CSV and backup', async ({
  page,
}) => {
  const old = tx({ amountSatang: 24500, time: '14:35', payee: 'ร้าน ทดสอบ' });
  await open(page, Object.keys(FAKE), [old]);
  const card = (n: number) => page.getByTestId('review-card').nth(n - 1);
  const confirm = (n: number) => page.getByRole('button', { name: confirmName(n) }).click();

  await showSlip(page, 2);
  await expect(card(3).getByTestId('verify-amount')).toContainText('ซ้ำ');
  await page.getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 3' }).click();

  await showSlip(page, 3);
  await expect(card(4).getByTestId('verify-amount')).toContainText('ไม่แน่ใจวันที่');
  await openCardForm(card(4));
  await card(4).locator('input[type=date]').fill('2026-11-10');
  await expect(card(4).getByTestId('verify-amount')).not.toContainText('ไม่แน่ใจวันที่');
  await confirm(4);

  await showSlip(page, 4);
  await expect(card(5).getByTestId('verify-amount')).toContainText('ไม่แน่ใจยอดนี้');
  await openCardForm(card(5));
  await card(5).getByLabel('จำนวนเงิน (บาท)').fill('180.25');
  await confirm(5);
  for (const n of [2, 6]) {
    await showSlip(page, n - 1);
    await confirm(n);
  }
  await expect(page.getByTestId('confirm-status')).toHaveText('ยืนยันแล้ว 4 · ข้าม 2 · ยังไม่ตรวจ 0');
  await showSlip(page, 'summary');
  await page.getByTestId('save-confirmed').click();

  const want = [
    '2026-11-10 9900',
    '2026-11-11 5000',
    '2026-11-12 18025',
    '2026-11-13 24500',
    '2026-11-13 4000',
  ];
  await expect.poll(() => saved(page)).toEqual(want);

  page.on('dialog', (d) => void d.accept().catch(() => undefined));
  await page.goto('./#/');
  await page.reload();
  await expect(page.getByTestId('total-expense')).toContainText('614.25');
  await page.goto('./#/settings');
  const csv = await exported(page, true);
  expect(csv.trim().split('\n')).toHaveLength(want.length + 1);
  expect(csv).toContain('180.25');
  await page.reload();
  const backup = await exported(page, false);

  // restore on an empty device
  await page.evaluate(() =>
    localStorage.setItem('omx.v1', '{"version":1,"transactions":[],"settings":{"language":"th"}}'),
  );
  await page.reload();
  await page.getByRole('button', { name: /นำเข้า/ }).click();
  const dlg = page.getByRole('dialog');
  await dlg.locator('input[type=file]').setInputFiles({
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(backup),
  });
  await dlg.getByRole('button', { name: 'นำเข้า', exact: true }).click();
  await expect.poll(() => saved(page)).toEqual(want);
});

/** `test.fail` = open bug. When it is fixed the test goes red: remove the `test.fail` line. */
test('BUG-059: the date can be changed at 320px with 200% text', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone layout');
  test.fail();
  await page.setViewportSize({ width: 320, height: 640 });
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.fontSize = '200%';
    });
  });
  await open(page, ['date.png']);
  const card = page.getByTestId('review-card');
  await openCardForm(card);
  const box = await card.locator('input[type=date]').evaluate((e) => e.clientWidth);
  expect(box).toBeGreaterThanOrEqual(44);
});

test('BUG-060: the "check date" tag goes away once the date is changed', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'phone layout');
  test.fail();
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, ['date.png']);
  const card = page.getByTestId('review-card');
  await expect(page.getByTestId('review-warning-tag')).toHaveText('ตรวจวันที่');
  await openCardForm(card);
  await card.locator('input[type=date]').fill('2026-11-10');
  await expect(card.getByTestId('verify-amount')).not.toContainText('ไม่แน่ใจวันที่');
  await expect(page.getByTestId('review-warning-tag')).toHaveCount(0, { timeout: 2000 });
});
