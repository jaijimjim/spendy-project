/**
 * OMX-066a spike — folder sync in Chrome desktop headless. The OS folder picker cannot be driven
 * by Playwright, so `showDirectoryPicker` returns a real FileSystemDirectoryHandle from the
 * origin-private file system (OPFS) laid out like the phone's `Pictures`. Real handles go through
 * IndexedDB and permission checks exactly like picked folders — but OPFS is always `granted`,
 * so the `prompt` path (one tap) is covered by unit tests and must be proven on the phone.
 */
import { expect, test, type Page } from '@playwright/test';
import { makePng, setup, showSlip } from './helpers';

async function writeOpfs(page: Page, files: Record<string, number[]>) {
  await page.evaluate(async (files) => {
    const root = await navigator.storage.getDirectory();
    const pics = await root.getDirectoryHandle('Pictures', { create: true });
    for (const [path, bytes] of Object.entries(files)) {
      const [folder, name] = path.split('/') as [string, string];
      const dir = await pics.getDirectoryHandle(folder, { create: true });
      const fh = await dir.getFileHandle(name, { create: true });
      const w = await fh.createWritable();
      await w.write(new Uint8Array(bytes));
      await w.close();
    }
  }, files);
}

const png = (seed: number) => [...makePng(seed, 16)];

test('folder sync: set up once, then opening the app pulls new slips by itself (OMX-066a)', async ({
  page,
  baseURL,
}) => {
  const origin = new URL(baseURL!).origin;
  const foreign: string[] = [];
  page.on('request', (r) => {
    const u = r.url();
    if (!u.startsWith(origin) && !u.startsWith('blob:') && !u.startsWith('data:')) foreign.push(u);
  });
  await setup(page);
  await page.addInitScript(() => {
    (window as unknown as { showDirectoryPicker: unknown }).showDirectoryPicker = async () =>
      (await navigator.storage.getDirectory()).getDirectoryHandle('Pictures', { create: true });
  });
  await page.goto('./#/');
  await writeOpfs(page, {
    'K PLUS/slip-food.png': png(1),
    'MAKE by KBank/slip-salary.png': png(2),
    'LINE/slip-bill.png': png(3),
    'PaoTang/slip-noamount.png': png(6),
    'Messenger/slip-transfer.png': png(4),
  });

  // Set up once: pick Pictures → bank folders are pre-ticked, LINE/Messenger are not.
  await page.goto('./#/sync');
  await page.getByRole('button', { name: 'เลือกโฟลเดอร์ Pictures' }).click();
  await expect(page.getByRole('checkbox', { name: 'K PLUS' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'MAKE by KBank' })).toBeChecked();
  const paotang = page.getByRole('checkbox', { name: /PaoTang/ }); // locked: BUG-040/044
  await expect(paotang).toBeDisabled();
  await expect(paotang).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'LINE' })).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Messenger' })).not.toBeChecked();
  await page.getByRole('button', { name: 'บันทึกและดึงสลิป' }).click();
  await expect(page.getByText('พบสลิปใหม่ 2 ใบ')).toBeVisible();
  await expect(page.getByTestId('sync-diag')).toContainText('granted');

  await page.getByRole('link', { name: 'ตรวจยอด' }).click();
  await expect(page.getByText('slip-food.png', { exact: true })).toBeVisible();
  await expect(page.getByText('slip-salary.png', { exact: true })).toBeVisible();
  await expect(page.getByText('slip-bill.png', { exact: true })).toHaveCount(0); // LINE never read
  await expect(page.getByText('slip-noamount.png', { exact: true })).toHaveCount(0); // locked
  await expect(page.getByRole('button', { name: /ตรวจรายการ \(2/ })).toBeVisible();

  // Save one of the two; the other is left unreviewed.
  await page.getByRole('button', { name: /ตรวจรายการ/ }).click();
  await page
    .getByRole('button', { name: /^ยอดตรง/ })
    .first()
    .click();
  await showSlip(page, 'summary');
  await page.getByTestId('save-confirmed').click();
  await page.goto('./#/transactions');

  // A new slip lands in K PLUS; reopening the app pulls it with no tap at all. The unreviewed
  // slip comes back too, the saved one does not.
  await writeOpfs(page, { 'K PLUS/slip-transfer.png': png(5) });
  await page.goto('./#/');
  await page.reload();
  const card = page.getByTestId('sync-card');
  await expect(card).toContainText('พบสลิปใหม่ 2 ใบ');
  await expect(page.getByTestId('sync-diag')).toContainText('สิทธิ์ตอนเปิดแอป granted');
  await expect(page.getByTestId('sync-diag')).toContainText('open');
  await card.getByRole('link', { name: 'ตรวจยอด' }).click();
  await expect(page.getByText('slip-transfer.png', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /ตรวจรายการ \(2/ })).toBeVisible();

  // Nothing is saved without the user confirming the amount in Review: still one transaction.
  const saved = () =>
    page.evaluate(
      () =>
        (JSON.parse(localStorage.getItem('omx.v1') ?? '{}') as { transactions?: unknown[] })
          .transactions?.length ?? 0,
    );
  expect(await saved()).toBe(1);

  // "Delete all data" also forgets the folders.
  await page.goto('./#/settings');
  await page.getByRole('button', { name: 'ลบข้อมูลทั้งหมด' }).click();
  await page.getByRole('button', { name: 'ลบทั้งหมด' }).click();
  await expect(page.getByText('เริ่มบันทึกจากสลิปแรกของคุณ')).toBeVisible();
  await page.reload();
  await expect(page.getByText('เริ่มบันทึกจากสลิปแรกของคุณ')).toBeVisible();
  await expect(page.getByTestId('sync-card')).toHaveCount(0);
  expect(await saved()).toBe(0);
  expect(foreign).toEqual([]);
});

test('without opening #/sync nothing in the app changes (OMX-066a)', async ({ page }) => {
  await setup(page);
  await page.addInitScript(() => {
    const w = window as unknown as { pickerCalls: number; showDirectoryPicker: unknown };
    w.pickerCalls = 0;
    w.showDirectoryPicker = async () => {
      w.pickerCalls++;
      throw new Error('must not be called');
    };
  });
  for (const route of ['', 'transactions', 'add', 'settings']) {
    await page.goto(`./#/${route}`);
    await page.reload(); // app open
    await expect(page.locator('main h1, h1').first()).toBeVisible();
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(page.getByText(/ซิงก์|วินิจฉัย|ดึงสลิป/)).toHaveCount(0);
    await expect(page.locator('a[href*="sync"], [data-testid^="sync"]')).toHaveCount(0);
  }
  const traces = await page.evaluate(async () => ({
    picker: (window as unknown as { pickerCalls: number }).pickerCalls,
    dbs: (await indexedDB.databases()).map((d) => d.name),
    flag: localStorage.getItem('spendy.folder-sync'),
  }));
  expect(traces).toEqual({ picker: 0, dbs: [], flag: null });
});
