/**
 * QA — BUG-044: what the Dev spec does not cover. Dashboard, list, CSV and backup totals, changing
 * one's mind, editing a skipped top-up, a batch of top-ups only, old records, folder sync.
 * Synthetic text only.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { confirmName, makePng, openCardForm, seed, setup, showSlip, tx } from './helpers';

const topUp = (amount: string, time: string) =>
  `เติมเงินสำเร็จ\nนาย ทดสอบ หนึ่ง\nXXX-X-XX111-1\nเติมเงิน G-Wallet\n(G-WALLET)\nจำนวนเงิน ${amount} บาท\nวันที่ทำรายการ 05 พ.ย. 2569 - ${time}`;
const FAKE: Record<string, string> = {
  'top1.png': topUp('100.00', '12:41'),
  'top2.png': topUp('300.00', '13:10'),
  'pay.png':
    'จ่ายเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nG-Wallet ID: **** *xxxxxx 0000\nไปยัง GrabFood\nจำนวน: 40.00 บาท',
  'lottery.png':
    'ซื้อสลากสำเร็จ\n12 พ.ย. 69 09:00 น.\nG-Wallet ID: **** *xxxxxx 0000\nสลากดิจิทัล\nจำนวน: 80.00 บาท',
  'person.png':
    'โอนเงินสำเร็จ\n11 พ.ย. 69 10:00 น.\nไปยัง นาย ทดสอบ สอง\nจำนวน: 50.00 บาท\nบันทึกช่วยจำ: เติมเงิน G-Wallet',
};
const COUNT = (n: number) => `นับเป็นรายจ่าย — รายการ ${n}`;
const REASON = 'เติม G-Wallet ไม่นับเป็นรายจ่าย จะนับตอนจ่ายผ่าน PaoTang';

async function open(page: Page, names: string[], old: unknown[] = []) {
  await setup(page, { fakeOcr: FAKE });
  await seed(page, old);
  await page.goto('./#/add');
  await page
    .getByTestId('file-input')
    .setInputFiles(
      names.map((name, i) => ({ name, mimeType: 'image/png', buffer: makePng(120 + i, 24) })),
    );
  await page.getByRole('button', { name: new RegExp(`ตรวจรายการ \\(${names.length}`) }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(names.length);
}
const amounts = (page: Page) =>
  page.evaluate(() =>
    (
      JSON.parse(localStorage.getItem('omx.v1') ?? '{"transactions":[]}') as {
        transactions: { amountSatang: number }[];
      }
    ).transactions
      .map((t) => t.amountSatang)
      .sort((a, b) => a - b),
  );
const status = (page: Page) => page.getByTestId('confirm-status');
async function save(page: Page) {
  await showSlip(page, 'summary');
  await page.getByTestId('save-confirmed').click();
}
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

for (const counted of [false, true])
  test(`totals, list, CSV and backup ${counted ? 'include a top-up the user counted' : 'leave the top-up out'} (AC3/AC4)`, async ({
    page,
  }) => {
    await open(page, ['top1.png', 'pay.png', 'lottery.png', 'person.png']);
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 1 · ยังไม่ตรวจ 3');
    if (counted) {
      await showSlip(page, 0);
      await page.getByRole('button', { name: COUNT(1), exact: true }).click();
      await page.getByRole('button', { name: confirmName(1) }).click();
    }
    for (const n of [2, 3, 4]) {
      await showSlip(page, n - 1);
      await page.getByRole('button', { name: confirmName(n) }).click();
    }
    await save(page);
    const want = counted ? [4000, 5000, 8000, 10000] : [4000, 5000, 8000];
    await expect.poll(() => amounts(page)).toEqual(want);

    // Fresh start: what is stored is what the screens show.
    page.on('dialog', (d) => void d.accept().catch(() => undefined));
    await page.goto('./#/');
    await page.reload();
    await expect(page.getByTestId('total-expense')).toContainText(counted ? '270.00' : '170.00');
    await page.goto('./#/transactions');
    await expect(page.getByTestId('tx-row')).toHaveCount(want.length);
    await page.goto('./#/settings');
    const csv = await exported(page, true);
    expect(csv.trim().split('\n')).toHaveLength(want.length + 1);
    expect(csv.includes('100.00')).toBe(counted);
    await page.reload();
    const json = JSON.parse(await exported(page, false)) as {
      transactions: { amountSatang: number; categoryId: string }[];
    };
    expect(json.transactions.map((t) => t.amountSatang).sort((a, b) => a - b)).toEqual(want);
    if (counted)
      expect(json.transactions.find((t) => t.amountSatang === 10000)?.categoryId).toBe('other');
  });

test('only top-ups: nothing can be saved until one is counted (AC2/AC4)', async ({ page }) => {
  await open(page, ['top1.png', 'top2.png']);
  await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 2 · ยังไม่ตรวจ 0');
  await showSlip(page, 'summary');
  await expect(page.getByTestId('save-confirmed')).toBeDisabled();
  await showSlip(page, 1);
  await page.getByRole('button', { name: COUNT(2), exact: true }).click();
  await page.getByRole('button', { name: confirmName(2) }).click();
  await save(page);
  await expect.poll(() => amounts(page)).toEqual([30000]);
  await expect(page.getByTestId('review-card')).toHaveCount(1);
});

test('counted, then skipped again: reason is back and it is not saved (AC4)', async ({ page }) => {
  await open(page, ['top1.png', 'pay.png']);
  await showSlip(page, 0);
  const card = page.getByTestId('review-card').first();
  await page.getByRole('button', { name: COUNT(1), exact: true }).click();
  await expect(card.getByTestId('verify-amount')).not.toContainText(REASON);
  await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 2');
  await page.getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 1' }).click();
  await showSlip(page, 0);
  await expect(card.getByTestId('verify-amount')).toContainText(REASON);
  await showSlip(page, 1);
  await page.getByRole('button', { name: confirmName(2) }).click();
  await save(page);
  await expect.poll(() => amounts(page)).toEqual([4000]);
});

test('editing a skipped top-up keeps it skipped; counting it saves the new amount (AC2)', async ({
  page,
}) => {
  await open(page, ['top1.png', 'pay.png']);
  await showSlip(page, 0);
  const card = page.getByTestId('review-card').first();
  await openCardForm(card);
  const amount = card.getByLabel('จำนวนเงิน (บาท)');
  await amount.fill('120');
  await amount.blur();
  await expect(card.getByTestId('verify-amount')).toContainText(REASON);
  await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 1 · ยังไม่ตรวจ 1');
  await page.getByRole('button', { name: COUNT(1), exact: true }).click();
  await page.getByRole('button', { name: confirmName(1) }).click();
  await save(page);
  await expect.poll(() => amounts(page)).toEqual([12000]);
});

test('an old top-up in an imported backup is kept as it is (AC6)', async ({ page }) => {
  const old = tx({ id: 'old-top', payee: 'เติมเงิน G-Wallet', amountSatang: 7000 });
  await setup(page);
  await page.goto('./#/settings');
  await page.getByRole('button', { name: /นำเข้า/ }).click();
  const dlg = page.getByRole('dialog');
  await dlg.locator('input[type=file]').setInputFiles({
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({
        app: 'omnitrix-money',
        schemaVersion: 1,
        exportedAt: '2026-11-13T03:00:00.000Z',
        transactions: [old],
      }),
    ),
  });
  await dlg.getByRole('button', { name: 'นำเข้า', exact: true }).click();
  await expect.poll(() => amounts(page)).toEqual([7000]);
  await page.goto('./#/');
  await page.reload();
  await expect(page.getByTestId('total-expense')).toContainText('70.00');
  const kept = await page.evaluate(
    () =>
      (JSON.parse(localStorage.getItem('omx.v1')!) as { transactions: unknown[] }).transactions[0],
  );
  expect(kept).toEqual(old);
});

test('folder sync: a skipped top-up in the queue is not pulled twice, nor after reopening (AC7)', async ({
  page,
}) => {
  await setup(page, { fakeOcr: FAKE });
  await page.addInitScript(() => {
    (window as unknown as { showDirectoryPicker: unknown }).showDirectoryPicker = async () =>
      (await navigator.storage.getDirectory()).getDirectoryHandle('Pictures', { create: true });
  });
  await page.goto('./#/');
  await page.evaluate(
    async (bytes) => {
      const root = await navigator.storage.getDirectory();
      const pics = await root.getDirectoryHandle('Pictures', { create: true });
      const dir = await pics.getDirectoryHandle('K PLUS', { create: true });
      const w = await (await dir.getFileHandle('top1.png', { create: true })).createWritable();
      await w.write(new Uint8Array(bytes));
      await w.close();
    },
    [...makePng(140, 24)],
  );
  await page.goto('./#/sync');
  await page.getByRole('button', { name: 'เลือกโฟลเดอร์ Pictures' }).click();
  await page.getByRole('button', { name: 'เริ่มดึง 1 รูป' }).click();
  const line = page.getByTestId('sync-line');
  await expect(line).toContainText('ข้ามไว้ 1 ใบ');
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.getByTestId('sync-bar')).toHaveCount(0); // nothing to check
  await page.goto('./#/add');
  await page.getByRole('button', { name: /ตรวจรายการ \(1/ }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(1);
  await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 1 · ยังไม่ตรวจ 0');
  // the queue is gone after closing the app; the skip is not
  page.on('dialog', (d) => void d.accept().catch(() => undefined));
  await page.goto('./#/');
  await page.reload();
  await expect(line).toContainText('ไม่มีสลิปใหม่');
  await expect(page.getByTestId('sync-bar')).toHaveCount(0);
});

for (const width of [320, 375, 412])
  for (const scheme of ['light', 'dark'] as const)
    test(`${width}px ${scheme}: card and summary fit and pass axe`, async ({ page, isMobile }) => {
      test.skip(!isMobile, 'mobile layout only');
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width, height: 915 });
      await open(page, ['top1.png', 'pay.png', 'lottery.png']);
      const dir = process.env.SHOTS;
      for (const [step, name] of [
        [0, 'card'],
        ['summary', 'summary'],
      ] as const) {
        await showSlip(page, step);
        await expect(page.getByText(/เติม G-Wallet ไม่นับเป็นรายจ่าย/).first()).toBeVisible();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        ).toBe(true);
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
        if (dir) await page.screenshot({ path: `${dir}/${name}-${width}-${scheme}.png` });
      }
    });

test('BUG-052: a top-up with the amount above the payee is not skipped, but asks for a check', async ({
  page,
}) => {
  const above = {
    'above.png':
      'เติมเงินสำเร็จ\nจำนวนเงิน 100.00 บาท\nนาย ทดสอบ หนึ่ง\nXXX-X-XX111-1\nเติมเงิน G-Wallet\n(G-WALLET)\nวันที่ทำรายการ 05 พ.ย. 2569 - 12:41',
  };
  await setup(page, { fakeOcr: above });
  await page.goto('./#/add');
  await page
    .getByTestId('file-input')
    .setInputFiles([{ name: 'above.png', mimeType: 'image/png', buffer: makePng(150, 24) }]);
  await page.getByRole('button', { name: /ตรวจรายการ \(1/ }).click();
  await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 1');
  await showSlip(page, 0);
  const box = page.getByTestId('review-card').first().getByTestId('verify-amount');
  await expect(box).toContainText('ไม่แน่ใจยอดนี้');
  await expect(box).not.toContainText(REASON); // the warning does not say it is a top-up
  if (process.env.SHOTS)
    await page.screenshot({ path: `${process.env.SHOTS}/bug-052-${test.info().project.name}.png` });
});

test('412px dark EN: top-up card and summary fit and pass axe', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile layout only');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.setViewportSize({ width: 412, height: 915 });
  await setup(page, { fakeOcr: FAKE }, 'en');
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(
    ['top1.png', 'pay.png'].map((name, i) => ({
      name,
      mimeType: 'image/png',
      buffer: makePng(160 + i, 24),
    })),
  );
  await page.getByRole('button', { name: /Review \(2/ }).click();
  for (const step of [0, 'summary'] as const) {
    await showSlip(page, step);
    await expect(page.getByText(/G-Wallet top-up — not an expense/).first()).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    if (process.env.SHOTS)
      await page.screenshot({ path: `${process.env.SHOTS}/en-dark-412-${step}.png` });
  }
});
