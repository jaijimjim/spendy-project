/**
 * OMX-066b — "ดึงสลิป". The OS folder picker cannot be driven by Playwright, so
 * `showDirectoryPicker` returns a real FileSystemDirectoryHandle from the origin-private file
 * system (OPFS) laid out like the phone's `Pictures`. Real handles go through IndexedDB exactly like
 * picked folders, but OPFS is always `granted`: the permission answers are faked on the prototype.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { makePng, SAMPLE, seed, setup, showSlip, type Hooks } from './helpers';

const png = (n: number) => [...makePng(n, 16)];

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

/** The next folder the "picker" returns: 'Pictures', 'Pictures/K PLUS', or null = closed. */
const nextPick = (page: Page, path: string | null) =>
  page.evaluate((p) => sessionStorage.setItem('pick', p ?? ''), path);
/** What the browser says about access: the state now, and the answer to its prompt. */
const permission = (page: Page, now: string, answer = 'granted') =>
  page.evaluate(
    ([now, answer]) => {
      localStorage.setItem('perm', now!);
      localStorage.setItem('answer', answer!);
    },
    [now, answer],
  );

async function start(page: Page, hooks: Hooks = {}, lang: 'th' | 'en' = 'th') {
  await setup(page, hooks, lang);
  await page.addInitScript(() => {
    (window as unknown as { showDirectoryPicker: unknown }).showDirectoryPicker = async () => {
      const path = sessionStorage.getItem('pick') ?? 'Pictures';
      if (!path) throw new DOMException('closed', 'AbortError');
      let dir = await navigator.storage.getDirectory();
      for (const part of path.split('/')) dir = await dir.getDirectoryHandle(part);
      return dir;
    };
    const proto = FileSystemDirectoryHandle.prototype as unknown as Record<string, unknown>;
    proto.queryPermission = async () => localStorage.getItem('perm') ?? 'granted';
    proto.requestPermission = async () => {
      localStorage.setItem('asked', String(Number(localStorage.getItem('asked') ?? 0) + 1));
      const answer = localStorage.getItem('answer') ?? 'granted';
      localStorage.setItem('perm', answer);
      return answer;
    };
  });
  await page.goto('./#/');
}
const reopen = async (page: Page) => {
  page.removeAllListeners('dialog');
  page.on('dialog', (d) => void d.accept().catch(() => undefined));
  await page.goto('./#/');
  await page.reload();
};
const bar = (page: Page) => page.getByTestId('sync-bar');
const count = (page: Page) =>
  page.evaluate(
    () =>
      (JSON.parse(localStorage.getItem('omx.v1') ?? '{}') as { transactions?: unknown[] })
        .transactions?.length ?? 0,
  );
const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
/** Set up with one folder picked from the Home card. */
async function setUpFolder(page: Page, folder: string) {
  await nextPick(page, `Pictures/${folder}`);
  await button(page, 'เลือกโฟลเดอร์ Pictures').click();
  await button(page, /^เริ่ม/).click();
}

test('set up once from Home; later opens pull new slips by themselves', async ({
  page,
  baseURL,
}) => {
  const origin = new URL(baseURL!).origin;
  const foreign: string[] = [];
  page.on('request', (r) => {
    const u = r.url();
    if (!u.startsWith(origin) && !u.startsWith('blob:') && !u.startsWith('data:')) foreign.push(u);
  });
  await start(page);
  await writeOpfs(page, {
    'K PLUS/slip-food.png': png(1),
    'MAKE by KBank/slip-salary.png': png(2),
    'LINE/slip-bill.png': png(3),
    'PaoTang/slip-noamount.png': png(6),
    'Krungsri/slip-transfer.png': png(4),
  });
  await expect(page.getByText(/ทดลอง|วินิจฉัย|ซิงก์|Chrome/)).toHaveCount(0);
  await button(page, 'เลือกโฟลเดอร์ Pictures').click();
  await expect(page.getByRole('heading', { name: 'เลือกโฟลเดอร์สลิป' })).toBeVisible();
  const box = (name: string) => page.getByRole('checkbox', { name, exact: true });
  await expect(box('K PLUS')).toBeChecked();
  await expect(box('MAKE by KBank')).toBeChecked();
  await expect(box('LINE')).not.toBeChecked();
  await expect(box('Krungsri')).not.toBeChecked(); // open, but the user decides
  await expect(box('Krungsri')).toHaveAccessibleDescription(/ตรวจวันที่เองทุกใบ/);
  await expect(box('PaoTang')).toHaveCount(0); // locked
  await expect(page.locator('main p').filter({ hasText: 'ทดสอบ' })).not.toContainText('Krungsri');
  await expect(page.getByText(/Krungsri ยังอยู่/)).toHaveCount(0);
  await button(page, 'เริ่มดึง 2 รูป').click();

  await expect(bar(page)).toContainText('พบสลิปใหม่ 2 ใบ');
  await expect(bar(page)).toContainText('K PLUS 1 ใบ');
  await button(page, 'ตรวจยอด').click();
  await expect(page.getByTestId('review-card')).toHaveCount(2);
  await button(page, /^ยอดตรง/)
    .first()
    .click();
  await showSlip(page, 'summary');
  await page.getByTestId('save-confirmed').click();
  await expect.poll(() => count(page)).toBe(1);

  // A new slip lands in K PLUS; opening the app pulls it with no tap. The unreviewed one is back
  // too, the saved one is not.
  await writeOpfs(page, { 'K PLUS/slip-new.png': png(5) });
  await reopen(page);
  await expect(bar(page)).toContainText('พบสลิปใหม่ 2 ใบ');
  expect(await count(page)).toBe(1); // nothing is saved without the user

  // "Delete all data" also forgets the folders.
  await page.goto('./#/settings');
  await expect(page.getByRole('switch')).toBeChecked();
  await button(page, 'ลบข้อมูลทั้งหมด').click();
  await button(page, 'ลบทั้งหมด').click();
  await expect(page.getByTestId('sync-setup')).toBeVisible();
  await reopen(page);
  await expect(page.getByTestId('sync-setup')).toBeVisible();
  await expect(bar(page)).toHaveCount(0);
  expect(foreign).toEqual([]);
});

test('way in from Settings and the Add sheet, also after "ไว้ทีหลัง"', async ({ page }) => {
  await start(page);
  await button(page, 'ไว้ทีหลัง').click();
  await expect(page.getByTestId('sync-setup')).toHaveCount(0);
  await reopen(page);
  await expect(
    page.getByTestId('balance').or(page.getByText('เริ่มบันทึกจากสลิปแรกของคุณ')),
  ).toBeVisible();
  await expect(page.getByTestId('sync-setup')).toHaveCount(0);
  await button(page, /^เพิ่ม/).first().click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /ตั้งค่าดึงสลิป/ })
    .click();
  await expect(page).toHaveURL(/#\/sync$/);
  await expect(button(page, 'เลือกโฟลเดอร์ Pictures')).toBeVisible();
  await page.goto('./#/settings');
  await button(page, /ตั้งค่าดึงสลิป/).click();
  await expect(page).toHaveURL(/#\/sync$/);
  // looking around asks for nothing and stores nothing
  const traces = await page.evaluate(async () => ({
    dbs: (await indexedDB.databases()).map((d) => d.name),
    flag: localStorage.getItem('spendy.folder-sync'),
  }));
  expect(traces).toEqual({ dbs: [], flag: null });
});

test('a bank folder picked from the Pictures button is used as it is', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1), 'Krungsri/slip-bill.png': png(2) });
  await nextPick(page, 'Pictures/K PLUS');
  await button(page, 'เลือกโฟลเดอร์ Pictures').click();
  await expect(page.getByRole('checkbox', { name: 'K PLUS' })).toBeChecked();
  await expect(page.getByText(/ไม่พบโฟลเดอร์/)).toHaveCount(0);
  // one by one: Krungsri too, with its date note
  await nextPick(page, 'Pictures/Krungsri');
  await button(page, 'เพิ่มโฟลเดอร์').click();
  await expect(page.getByRole('checkbox', { name: 'Krungsri' })).toBeChecked();
  await expect(page.getByText('ตรวจวันที่เองทุกใบ')).toBeVisible();
  await button(page, 'เริ่มดึง 2 รูป').click();
  await expect(bar(page)).toContainText('Krungsri 1 ใบ');
});

for (const [what, date] of [
  ['not found', ''],
  ['in doubt', 'ว07ธค.2569 10:11:12'],
  ['clean', '12 พ.ย. 2569 10:11:12'], // always checked: the folder is open on that condition
] as const)
  test(`a pulled Krungsri slip with the date ${what} asks for the date (BUG-041)`, async ({
    page,
  }) => {
    const text = `krungsri\nโอนเงินสำเร็จ\n${date}\nKSA00000000000000\nไปยัง ร้านทดสอบ\nจำนวนเงิน 120.00 THB`;
    await start(page, { fakeOcr: { 'k.png': text } });
    await writeOpfs(page, { 'Krungsri/k.png': png(1) });
    await setUpFolder(page, 'Krungsri');
    await button(page, 'ตรวจยอด').click();
    const box = page.getByTestId('verify-amount');
    await expect(box).toContainText('วันที่');
    await expect(box).toHaveAccessibleName(/วันที่/);
    await expect(button(page, /^แก้วันที่/)).toBeVisible();
  });

test('PaoTang alone is locked; the text names only PaoTang', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'PaoTang/slip-food.png': png(1), 'K PLUS/slip-bill.png': png(2) });
  await nextPick(page, 'Pictures/PaoTang');
  await button(page, 'เลือกโฟลเดอร์ Pictures').click();
  await expect(page.getByText(/เฉพาะ PaoTang/)).toBeVisible();
  await nextPick(page, 'Pictures/K PLUS');
  await button(page, 'เพิ่มโฟลเดอร์').click();
  await button(page, 'เริ่มดึง 1 รูป').click();
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
});

test('closing the picker: says so, and every way on is there', async ({ page }) => {
  await start(page);
  await nextPick(page, null);
  await button(page, 'เลือกโฟลเดอร์ Pictures').click();
  const card = page.getByTestId('sync-setup');
  await expect(card).toContainText('ยังไม่ได้เชื่อมโฟลเดอร์');
  for (const name of ['เลือก Pictures อีกครั้ง', 'เพิ่มโฟลเดอร์', 'เลือกรูปเอง'])
    await expect(card.getByRole('button', { name })).toBeVisible();
});

test('full queue: says how many are left, and the next batch follows the check', async ({
  page,
}) => {
  test.slow();
  await start(page);
  await writeOpfs(
    page,
    Object.fromEntries(Array.from({ length: 23 }, (_, i) => [`K PLUS/slip-${i}.png`, png(i + 1)])),
  );
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('มีสลิปรอตรวจ 20 ใบ');
  await expect(bar(page)).toContainText('เหลืออีก 3 ใบในโฟลเดอร์ ตรวจชุดนี้ก่อนแล้วดึงต่อ');
  await expect(page.getByText(/คิวเต็ม/)).toHaveCount(0);
  await button(page, 'ตรวจยอด').click();
  await expect(page.getByTestId('review-card').first()).toBeAttached();
  await expect.poll(() => page.getByTestId('review-card').count(), { timeout: 30_000 }).toBe(20);
  // coming back to the tab does not touch the slips being checked
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.getByTestId('review-card')).toHaveCount(20);
  await button(page, /^ข้ามไว้ก่อน — รายการ 1$/).click();
  await page.goto('./#/');
  await expect(bar(page)).toContainText('มีสลิปรอตรวจ');
  await expect(bar(page)).toContainText('เหลืออีก 2 ใบ'); // the skipped one made room
});

test('a skipped slip and a top-up stay away after reopening, until asked back', async ({
  page,
}) => {
  await start(page, {
    fakeOcr: {
      'top.png':
        'เติมเงินสำเร็จ\nนาย ทดสอบ หนึ่ง\nเติมเงิน G-Wallet\n(G-WALLET)\nจำนวนเงิน 100.00 บาท\nวันที่ทำรายการ 05 พ.ย. 2569 - 12:41',
    },
  });
  await writeOpfs(page, {
    'K PLUS/top.png': png(1),
    'K PLUS/slip-food.png': png(2),
    'K PLUS/slip-bill.png': png(3),
  });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('พบสลิปใหม่ 2 ใบ');
  await button(page, 'ตรวจยอด').click();
  await expect(page.getByTestId('review-card')).toHaveCount(3);
  await page
    .getByRole('button', { name: /^ข้ามไว้ก่อน/ })
    .first()
    .click();
  await reopen(page);
  await expect(page.getByTestId('sync-line')).toContainText('ดึงล่าสุด');
  await page.goto('./#/settings');
  await expect(page.getByTestId('sync-settings')).toContainText(/มี [12] ใบที่คุณข้าม/);
  const skipped = Number(
    /มี (\d) ใบ/.exec((await page.getByTestId('sync-settings').textContent()) ?? '')![1],
  );
  await reopen(page);
  await expect(bar(page)).toContainText(`พบสลิปใหม่ ${3 - skipped} ใบ`);
  await page.goto('./#/settings');
  await button(page, /ดึงใบที่เคยข้ามอีกครั้ง/).click();
  await expect(bar(page)).toContainText('พบสลิปใหม่ 3 ใบ');
});

test('switch off stops reading, on again pulls; folders are kept', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1) });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
  await page.goto('./#/settings');
  await page.getByRole('switch').click();
  await expect(page.getByRole('switch')).not.toBeChecked();
  await reopen(page);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await page.waitForTimeout(500);
  await expect(bar(page)).toHaveCount(0);
  await page.goto('./#/settings');
  await expect(page.getByTestId('sync-settings')).toContainText('K PLUS');
  await page.getByRole('switch').click();
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
});

test('prompt: one tap; refused: try again, then choose the folder again', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1) });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
  await permission(page, 'prompt', 'denied');
  await reopen(page);
  await expect(bar(page)).toContainText('เบราว์เซอร์ให้ยืนยันสิทธิ์อีกครั้ง');
  expect(await page.evaluate(() => localStorage.getItem('asked'))).toBeNull(); // never by itself
  await button(page, 'ดึงสลิปใหม่').click();
  await expect(bar(page)).toContainText('ยังดึงสลิปไม่ได้');
  await button(page, 'ลองอีกครั้ง').click();
  await expect(button(page, 'เลือกโฟลเดอร์ใหม่')).toBeVisible();
  await permission(page, 'prompt', 'granted');
  await reopen(page);
  await button(page, 'ดึงสลิปใหม่').click();
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
});

test('a set-up saved by the trial page keeps working, at the old link too', async ({ page }) => {
  await start(page);
  await writeOpfs(page, {
    'K PLUS/slip-food.png': png(1),
    'Krungsri/slip-bill.png': png(2),
    'PaoTang/slip-salary.png': png(3),
  });
  // exactly what OMX-066a stored
  await page.evaluate(async () => {
    const pics = await (await navigator.storage.getDirectory()).getDirectoryHandle('Pictures');
    const dir = (n: string) => pics.getDirectoryHandle(n);
    const config = { mode: 'folders', folders: [await dir('K PLUS'), await dir('Krungsri')] };
    await new Promise<void>((resolve) => {
      const req = indexedDB.open('spendy-folder-sync', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => {
        const tx = req.result.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(config, 'config');
        tx.objectStore('kv').put({ since: {}, done: [], hashes: [] }, 'state');
        tx.oncomplete = () => {
          req.result.close();
          resolve();
        };
      };
    });
    localStorage.setItem('spendy.folder-sync', '1');
  });
  await reopen(page);
  await expect(bar(page)).toContainText('K PLUS 1 ใบ');
  await expect(bar(page)).toContainText('Krungsri 1 ใบ');
  await page.goto('./#/sync');
  await expect(page.getByRole('checkbox', { name: 'K PLUS' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Krungsri' })).toBeChecked();
  await expect(page.getByText(/ทดสอบ(?!เครื่อง)/)).toHaveCount(0);
  await expect(page.getByTestId('sync-diag')).toBeHidden(); // folded away
  await page.getByText('ข้อมูลสำหรับทดสอบเครื่อง').click();
  await expect(page.getByTestId('sync-diag')).toContainText('granted');
  await expect(page.getByTestId('sync-diag')).not.toContainText(/slip-|K PLUS|Krungsri/);
});

test('coming back to the tab pulls at once on Home, and only after leaving a form or a bill', async ({
  page,
}) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1) });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
  const back = () => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await writeOpfs(page, { 'K PLUS/slip-bill.png': png(2) });
  await back();
  await expect(bar(page)).toContainText('พบสลิปใหม่ 2 ใบ');

  for (const [i, route] of ['transactions/new', 'bills/new'].entries()) {
    await page.goto(`./#/${route}`);
    const field = page.locator('main input:visible').first();
    await field.fill('123');
    const typed = await field.inputValue();
    await writeOpfs(page, { [`K PLUS/slip-more-${i}.png`]: png(10 + i) });
    await back();
    await page.waitForTimeout(300);
    await expect(field).toHaveValue(typed);
    await expect(bar(page)).toHaveCount(0);
    page.on('dialog', (d) => void d.accept().catch(() => undefined));
    await page.goto('./#/');
    const leave = page.getByRole('dialog').getByRole('button').last();
    if (await leave.isVisible().catch(() => false)) await leave.click();
    await expect(bar(page)).toContainText(`พบสลิปใหม่ ${3 + i} ใบ`);
  }
});

test('a browser without folder access: no way in, a reason on Add, upload still there', async ({
  page,
}) => {
  await setup(page);
  await page.addInitScript(() => {
    delete (window as unknown as { showDirectoryPicker?: unknown }).showDirectoryPicker;
    delete (Window.prototype as unknown as { showDirectoryPicker?: unknown }).showDirectoryPicker;
  });
  await page.goto('./#/');
  await expect(page.getByText('เริ่มบันทึกจากสลิปแรกของคุณ')).toBeVisible();
  await expect(page.getByTestId('sync-setup')).toHaveCount(0);
  await page.goto('./#/settings');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByTestId('sync-settings')).toHaveCount(0);
  await page.goto('./#/add');
  await expect(page.getByTestId('sync-unsupported')).toContainText('เบราว์เซอร์นี้ดึงสลิปเองไม่ได้');
  await expect(button(page, 'เลือกรูปสลิป')).toBeVisible();
  await page.goto('./#/sync'); // the old link still opens
  await expect(page.getByTestId('sync-unsupported')).toBeVisible();
});

for (const lang of ['th', 'en'] as const)
  for (const scheme of ['light', 'dark'] as const)
    test(`reflow, target size and axe: ${lang} ${scheme}`, async ({ page }, info) => {
      test.skip(info.project.name !== 'mobile');
      test.slow();
      await page.emulateMedia({ colorScheme: scheme });
      await start(page, {}, lang);
      await writeOpfs(page, {
        'K PLUS/slip-food.png': png(1),
        'MAKE by KBank/slip-bill.png': png(2),
        'Krungsri/slip-salary.png': png(3),
        'PaoTang/slip-a.png': png(4),
        'MWAonMobile/slip-b.png': png(5),
      });
      const check = async (what: string) => {
        for (const [width, size] of [
          [320, 100],
          [412, 100],
          [320, 200],
          [390, 200],
        ] as const) {
          await page.setViewportSize({ width, height: 800 });
          await page.evaluate((z) => (document.documentElement.style.fontSize = `${z}%`), size);
          await page.waitForTimeout(150);
          const bad = await page.evaluate((width) => {
            // not innerWidth: emulated phones grow it to fit a page that is too wide
            const wide = Math.max(0, document.documentElement.scrollWidth - width);
            const small = Array.from(
              document.querySelectorAll<HTMLElement>(
                '[data-testid^="sync"] button, [data-testid^="sync"] a, main label, main button, summary',
              ),
            )
              .filter((e) => !e.closest('header, [aria-label="ภาษา"], [aria-label="Language"]')) // LangSwitch: padded hit area
              .filter((e) => e.offsetParent && e.getBoundingClientRect().height < 43.5)
              .map((e) => e.textContent);
            return { wide, small };
          }, width);
          expect(bad, `${what} ${width}px ${size}%`).toEqual({ wide: 0, small: [] });
        }
        const axe = await new AxeBuilder({ page }).analyze();
        expect(
          axe.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`),
          what,
        ).toEqual([]);
        await page.evaluate(() => (document.documentElement.style.fontSize = ''));
      };
      await check('home set-up');
      await page.getByTestId('sync-setup').getByRole('button').first().click();
      await page.getByRole('checkbox', { name: 'Krungsri' }).check();
      await check('folders');
      // by keyboard: resizing leaves the emulated phone zoomed, so a tap would miss
      await button(page, /^(เริ่มดึง|Get) 3/).press('Enter');
      await expect(bar(page)).toHaveAttribute('data-kind', 'found');
      await check('found');
      await page.goto('./#/settings');
      await check('settings');
      await permission(page, 'prompt', 'denied');
      await reopen(page);
      await expect(bar(page)).toHaveAttribute('data-kind', 'grant');
      await check('grant');
      await bar(page).getByRole('button').press('Enter');
      await expect(bar(page)).toHaveAttribute('data-kind', 'denied');
      await check('denied');
    });

/** Pictures for the board: SYNC_SHOTS=/dir npx playwright test folder-sync -g screenshots */
test('screenshots', async ({ page }, info) => {
  const dir = process.env.SYNC_SHOTS;
  test.skip(!dir || info.project.name !== 'mobile');
  test.slow();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: 'light' });
  await seed(page, SAMPLE);
  await start(page);
  const shot = async (name: string) => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${dir}/sync-${name}.png` });
  };
  const files: Record<string, number[]> = {
    'LINE/a.png': png(90),
    'Messenger/a.png': png(91),
    'PaoTang/a.png': png(92),
    'Krungsri/slip-x.png': png(93),
    'Krungthai NEXT/slip-y.png': png(94),
  };
  for (let i = 0; i < 24; i++) files[`MAKE by KBank/slip-${i}.png`] = png(i + 1);
  for (let i = 0; i < 9; i++) files[`K PLUS/slip-${i}.png`] = png(i + 30);
  await writeOpfs(page, files);
  await shot('setup');
  await button(page, 'เลือกโฟลเดอร์ Pictures').click();
  await expect(button(page, 'เริ่มดึง 34 รูป')).toBeVisible();
  await shot('folders');
  await page.screenshot({ path: `${dir}/sync-folders-full.png`, fullPage: true });
  await button(page, 'เริ่มดึง 34 รูป').click();
  await expect(bar(page)).toHaveAttribute('data-kind', 'found', { timeout: 60_000 });
  await shot('full');
  await page.goto('./#/settings');
  await shot('settings');
  await permission(page, 'prompt');
  await reopen(page);
  await expect(bar(page)).toHaveAttribute('data-kind', 'grant');
  await shot('permission');
});

test('screenshots: nothing new', async ({ page }, info) => {
  const dir = process.env.SYNC_SHOTS;
  test.skip(!dir || info.project.name !== 'mobile');
  await page.setViewportSize({ width: 390, height: 844 });
  await seed(page, SAMPLE);
  await start(page);
  await writeOpfs(page, { 'K PLUS/note.txt': [1] });
  await setUpFolder(page, 'K PLUS');
  await expect(page.getByTestId('sync-line')).toContainText('ไม่มีสลิปใหม่');
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${dir}/sync-home.png` });
});
