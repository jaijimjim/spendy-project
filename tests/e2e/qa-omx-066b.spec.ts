/**
 * QA of OMX-066b (Neville): what folder-sync.spec.ts does not cover.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { makePng, setup, showSlip, type Hooks } from './helpers';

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

const back = (page: Page) =>
  page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
const shown = (page: Page, name: RegExp) => button(page, name).filter({ visible: true }).first();
/** A second tab of the app, with the same folders and storage. */
async function secondTab(page: Page) {
  const two = await page.context().newPage();
  await start(two);
  return two;
}
/** Confirms the only slip in Review and saves it. */
async function saveOne(page: Page) {
  await button(page, 'ตรวจยอด').click();
  await shown(page, /^(ยอดตรง|บันทึกซ้ำ)/).click();
  await page.getByTestId('save-confirmed').click();
}

test('BUG-076: a slip saved in one tab is not offered as new in another', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1) });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
  const two = await secondTab(page);
  await expect(bar(two)).toHaveAttribute('data-kind', 'found'); // read before the first tab saves
  await saveOne(page);
  await expect.poll(() => count(page)).toBe(1);
  await back(two);
  // gone from the second tab, or at least marked as a duplicate there
  if (await bar(two).isVisible()) {
    await button(two, 'ตรวจยอด').click();
    await expect(two.getByTestId('verify-amount')).toContainText('ซ้ำ', { timeout: 3000 });
  }
});

test('BUG-076: both tabs save the same slip at the same moment: one transaction', async ({
  page,
}) => {
  await start(page);
  await page.goto('./#/add');
  const two = await secondTab(page);
  await two.goto('./#/add');
  for (const p of [page, two]) {
    await p
      .getByTestId('file-input')
      .setInputFiles({ name: 'slip-food.png', mimeType: 'image/png', buffer: makePng(1, 16) });
    await button(p, /ตรวจรายการ \(1/).click();
    await shown(p, /^ยอดตรง/).click();
    await expect(p.getByTestId('save-confirmed')).toBeEnabled();
  }
  const save = (p: Page) =>
    p.getByTestId('save-confirmed').evaluate((b) => (b as HTMLElement).click());
  const told = (p: Page) =>
    expect(
      p
        .getByText(/บันทึกแล้ว 1 รายการ|บันทึกไว้แล้ว/)
        .filter({ visible: true })
        .first(),
    ).toBeVisible();
  await Promise.all([save(page), save(two), told(page), told(two)]);
  expect(await count(page)).toBe(1);
});

test('BUG-076: editing a transaction keeps what another tab changed in it', async ({ page }) => {
  await start(page);
  await page.goto('./#/transactions/new');
  await page.locator('#tx-amount').fill('100');
  await page.getByRole('button', { name: 'หมวดหมู่', exact: true }).click();
  await page.getByRole('radio', { name: /อาหารและเครื่องดื่ม/ }).click();
  await button(page, /^บันทึก$/).click();
  await expect.poll(() => count(page)).toBe(1);
  const tx = () =>
    page.evaluate(
      () =>
        (
          JSON.parse(localStorage.getItem('omx.v1')!) as {
            transactions: { id: string; amountSatang: number; note?: string }[];
          }
        ).transactions[0]!,
    );
  const two = await secondTab(page);
  const path = `./#/transactions/${(await tx()).id}`;
  await page.goto(path);
  await two.goto(path);
  await page.locator('#tx-amount').fill('250');
  await two.locator('#tx-note').fill('จากอีกแท็บ');
  await button(two, /^บันทึก/).click();
  await expect.poll(async () => (await tx()).note).toBe('จากอีกแท็บ');
  await button(page, /^บันทึก/).click();
  await expect.poll(async () => (await tx()).amountSatang).toBe(25000);
  expect((await tx()).note).toBe('จากอีกแท็บ');
});

test('BUG-077: the model load shows that it is loading, on Home too', async ({ page }) => {
  await page.context().route('**/tesseract/**', (route) =>
    // two small files arrive, the rest is still on its way
    /worker|tha/.test(route.request().url()) ? route.continue() : undefined,
  );
  await start(page, { ocr: 'real' });
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1) });
  await setUpFolder(page, 'K PLUS');
  for (const path of ['./#/', './#/settings', './#/sync']) {
    await page.goto(path);
    await expect(bar(page)).toContainText(/กำลังโหลดตัวอ่าน \d+%/, { timeout: 3000 });
    const progress = bar(page).getByRole('progressbar', { name: 'กำลังโหลดตัวอ่าน' });
    expect(Number(await progress.getAttribute('aria-valuenow'))).toBeGreaterThan(0);
  }
});

test('BUG-079: a damaged image can be put away for good', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/corrupt.png': png(1) });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('อ่านไม่ได้ 1 ใบ');
  await expect(bar(page)).not.toContainText('พบสลิปใหม่');
  await button(page, 'ดูใบที่อ่านไม่ได้').click();
  await expect(page.getByText('อ่านไม่สำเร็จ')).toBeVisible();
  await button(page, /^(เอา|ลบ|ข้าม)/)
    .first()
    .click({ timeout: 3000 });
  await expect(page.getByText('อ่านไม่สำเร็จ')).toHaveCount(0);
  await page.waitForTimeout(300);
  await reopen(page);
  await expect(page.getByTestId('sync-line')).toContainText('ไม่มีสลิปใหม่');
  await expect(bar(page)).toHaveCount(0);
});

test('BUG-079: a damaged image typed in by hand does not come back', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/corrupt.png': png(1), 'K PLUS/slip-food.png': png(2) });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
  await expect(bar(page)).toContainText('อ่านไม่ได้ 1 ใบ');
  await bar(page).getByRole('link', { name: 'ดู' }).click();
  await button(page, 'กรอกเอง').click();
  await page.locator('#tx-amount').fill('100');
  await page.getByRole('button', { name: 'หมวดหมู่', exact: true }).click();
  await page.getByRole('radio', { name: /อาหารและเครื่องดื่ม/ }).click();
  await page.getByRole('button', { name: 'บันทึก', exact: true }).click();
  await expect.poll(() => count(page)).toBe(1);
  await page.waitForTimeout(300);
  await reopen(page);
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
  await expect(bar(page)).not.toContainText('อ่านไม่ได้');
});

test('BUG-080: a skip survives another open tab', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1), 'K PLUS/slip-bill.png': png(2) });
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toContainText('พบสลิปใหม่ 2 ใบ');
  const two = await secondTab(page);
  await expect(bar(two)).toContainText('พบสลิปใหม่ 2 ใบ');
  await button(page, 'ตรวจยอด').click();
  await shown(page, /^ข้ามไว้ก่อน/).click();
  await page.waitForTimeout(300);
  await back(two);
  await expect(bar(two)).toContainText('พบสลิปใหม่ 1 ใบ'); // the other tab hears of it too
  await two.close();
  await reopen(page);
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ', { timeout: 3000 });
});

/** 5 slips saved from a manual upload, then a folder with copies of them (`same`) and `fresh` more. */
async function uploadedBefore(page: Page, fresh: number) {
  await start(page);
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(
    Array.from({ length: 5 }, (_, i) => ({
      name: `m${i}.png`,
      mimeType: 'image/png',
      buffer: makePng(i + 1, 16),
    })),
  );
  await button(page, /ตรวจรายการ \(5/).click();
  for (let i = 1; i <= 5; i++) {
    await showSlip(page, i - 1);
    await button(page, new RegExp(`^(ยอดตรง|บันทึกซ้ำ).* รายการ ${i}$`))
      .filter({ visible: true })
      .click();
  }
  await showSlip(page, 'summary');
  await page.getByTestId('save-confirmed').click();
  await expect.poll(() => count(page)).toBe(5);
  await page.goto('./#/');
  const copies = Array.from({ length: 5 }, (_, i) => [`K PLUS/a${i}.png`, png(i + 1)] as const);
  await writeOpfs(page, Object.fromEntries(copies));
  const news = Array.from({ length: fresh }, (_, i) => [`K PLUS/b${i}.png`, png(i + 50)] as const);
  await writeOpfs(page, Object.fromEntries(news));
  await setUpFolder(page, 'K PLUS');
}

test('slips uploaded by hand and saved are not pulled again from the folder', async ({ page }) => {
  await uploadedBefore(page, 1);
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
});

test('BUG-081: "left in the folder" does not count slips already saved', async ({ page }) => {
  await uploadedBefore(page, 22);
  await expect(bar(page)).toContainText('มีสลิปรอตรวจ 20 ใบ');
  await expect(bar(page)).toContainText('เหลืออีก 2 ใบ', { timeout: 3000 });
});

test('full queue: back on the tab the way to Review is still there', async ({ page }) => {
  test.slow();
  await start(page);
  const files = Array.from({ length: 23 }, (_, i) => [`K PLUS/s${i}.png`, png(i + 1)] as const);
  await writeOpfs(page, Object.fromEntries(files));
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toHaveAttribute('data-kind', 'found', { timeout: 30_000 });
  for (let i = 0; i < 3; i++) {
    await back(page);
    await page.waitForTimeout(300);
    await expect(bar(page)).toContainText('เหลืออีก 3 ใบ');
    await expect(button(page, 'ตรวจยอด')).toBeEnabled();
  }
  await page.goto('./#/settings');
  await expect(button(page, 'ตรวจยอด')).toBeVisible();
  await page.goto('./#/sync');
  await button(page, 'ตรวจยอด').click();
  await expect(page.getByTestId('review-card')).toHaveCount(20);
});

test('a "Pictures" set-up from the version on the web: no old slip again, nothing else opened', async ({
  page,
}) => {
  await start(page);
  await writeOpfs(page, {
    'K PLUS/slip-food.png': png(1),
    'K PLUS/slip-old.png': png(2),
    'LINE/x.png': png(3),
    'PaoTang/p.png': png(4),
    'Krungsri/k.png': png(5),
  });
  await page.evaluate(async () => {
    const pics = await (await navigator.storage.getDirectory()).getDirectoryHandle('Pictures');
    const kplus = await pics.getDirectoryHandle('K PLUS');
    const old = await (await kplus.getFileHandle('slip-old.png')).getFile();
    const config = { mode: 'root', root: pics, selected: ['K PLUS'] };
    const state = {
      since: { kplus: Date.now() - 30 * 86_400_000 },
      done: [`kplus|${old.name}|${old.size}|${old.lastModified}`],
      hashes: [],
    };
    await new Promise<void>((resolve) => {
      const req = indexedDB.open('spendy-folder-sync', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => {
        const tx = req.result.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(config, 'config');
        tx.objectStore('kv').put(state, 'state');
        tx.oncomplete = () => {
          req.result.close();
          resolve();
        };
      };
    });
    localStorage.setItem('spendy.folder-sync', '1');
  });
  await page.addInitScript(() => {
    const proto = FileSystemDirectoryHandle.prototype as unknown as { values(): unknown };
    const values = proto.values;
    proto.values = function (this: FileSystemDirectoryHandle) {
      sessionStorage.setItem('opened', `${sessionStorage.getItem('opened') ?? ''}${this.name};`);
      return values.call(this);
    };
  });
  await reopen(page);
  await expect(bar(page)).toContainText('พบสลิปใหม่ 1 ใบ');
  await page.goto('./#/sync');
  await page.getByRole('checkbox', { name: 'Krungsri' }).check();
  await button(page, 'บันทึกและดึงสลิป').click();
  await expect(bar(page)).toContainText('พบสลิปใหม่ 2 ใบ');
  const opened = await page.evaluate(() => sessionStorage.getItem('opened')!.split(';'));
  expect([...new Set(opened)].filter(Boolean).sort()).toEqual(['K PLUS', 'Krungsri', 'Pictures']);
});

test('a saved slip whose transaction was deleted stays away, also as a copy', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1) });
  await setUpFolder(page, 'K PLUS');
  await saveOne(page);
  await expect.poll(() => count(page)).toBe(1);
  await page.evaluate(() => {
    const e = JSON.parse(localStorage.getItem('omx.v1')!) as { transactions: unknown[] };
    localStorage.setItem('omx.v1', JSON.stringify({ ...e, transactions: [] }));
  });
  await writeOpfs(page, { 'K PLUS/copy.png': png(1) });
  await reopen(page);
  await expect(page.getByTestId('sync-line')).toContainText('ไม่มีสลิปใหม่');
  await expect(bar(page)).toHaveCount(0);
});

test('"delete all data" with skipped and waiting slips leaves nothing behind', async ({ page }) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1), 'K PLUS/slip-bill.png': png(2) });
  await setUpFolder(page, 'K PLUS');
  await button(page, 'ตรวจยอด').click();
  await shown(page, /^ข้ามไว้ก่อน/).click();
  await page.goto('./#/settings');
  await button(page, 'ลบข้อมูลทั้งหมด').click();
  await button(page, 'ลบทั้งหมด').click();
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const keys = await new Promise((resolve) => {
          const req = indexedDB.open('spendy-folder-sync', 1);
          req.onsuccess = () => {
            const all = req.result.transaction('kv').objectStore('kv').getAllKeys();
            all.onsuccess = () => {
              req.result.close();
              resolve(all.result);
            };
          };
        });
        return { keys, local: Object.keys(localStorage) };
      }),
    )
    .toEqual({ keys: [], local: [] });
});

test('full and reading bar: fits at 320–412 px and 200% text', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile');
  test.slow();
  await start(page);
  const files = Array.from({ length: 23 }, (_, i) => [`K PLUS/s${i}.png`, png(i + 1)] as const);
  await writeOpfs(page, Object.fromEntries(files));
  await setUpFolder(page, 'K PLUS');
  await expect(bar(page)).toHaveAttribute('data-kind', 'found', { timeout: 30_000 });
  for (const lang of ['TH', 'EN'])
    for (const scheme of ['light', 'dark'] as const)
      for (const width of [320, 360, 412])
        for (const size of [100, 200]) {
          await page.emulateMedia({ colorScheme: scheme });
          await page.setViewportSize({ width, height: 800 });
          await page.evaluate(
            ([lang, size]) => {
              document.documentElement.style.fontSize = `${size}%`;
              for (const b of Array.from(document.querySelectorAll<HTMLElement>('header button')))
                if (b.textContent?.startsWith(lang as string)) b.click();
            },
            [lang, size] as const,
          );
          await page.waitForTimeout(100);
          const what = `${lang} ${scheme} ${width}px ${size}%`;
          const box = (await bar(page).getByRole('button').boundingBox())!;
          expect(box.x >= 0 && box.x + box.width <= width && box.y + box.height <= 800, what).toBe(
            true,
          );
          expect(
            await page.evaluate((w) => document.documentElement.scrollWidth - w, width),
            what,
          ).toBeLessThanOrEqual(0);
          const dir = process.env.QA_SHOTS;
          if (dir) await page.screenshot({ path: `${dir}/${what.replace(/\W+/g, '-')}.png` });
        }
  const axe = await new AxeBuilder({ page }).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
});

test('"delete all data" in one tab: the other tab does not bring the folder set-up back', async ({
  page,
}) => {
  await start(page);
  await writeOpfs(page, { 'K PLUS/slip-food.png': png(1), 'K PLUS/slip-bill.png': png(2) });
  await setUpFolder(page, 'K PLUS');
  const two = await secondTab(page);
  await expect(bar(two)).toContainText('พบสลิปใหม่ 2 ใบ');
  await page.goto('./#/settings');
  await button(page, 'ลบข้อมูลทั้งหมด').click();
  await button(page, 'ลบทั้งหมด').click();
  await expect.poll(() => page.evaluate(() => localStorage.length)).toBe(0);
  await back(two);
  await button(two, 'ตรวจยอด').click();
  await shown(two, /^ข้ามไว้ก่อน/).click();
  await two.waitForTimeout(500);
  const keys = await two.evaluate(
    () =>
      new Promise((resolve) => {
        const req = indexedDB.open('spendy-folder-sync', 1);
        req.onsuccess = () => {
          const all = req.result.transaction('kv').objectStore('kv').getAllKeys();
          all.onsuccess = () => {
            req.result.close();
            resolve(all.result);
          };
        };
      }),
  );
  expect(keys).toEqual([]);
  await two.close();
  await reopen(page);
  await expect(bar(page)).toHaveCount(0);
});

test('three tabs: slips skipped in each of them all stay away', async ({ page }) => {
  await start(page);
  await writeOpfs(page, {
    'K PLUS/slip-food.png': png(1),
    'K PLUS/slip-bill.png': png(2),
    'K PLUS/slip-salary.png': png(3),
  });
  await setUpFolder(page, 'K PLUS');
  const all = [page, await secondTab(page), await secondTab(page)];
  for (const [i, p] of all.entries()) {
    await expect(bar(p)).toContainText('พบสลิปใหม่ 3 ใบ');
    await button(p, 'ตรวจยอด').click();
    await showSlip(p, i);
  }
  await Promise.all(
    all.map((p, i) =>
      button(p, /^ข้ามไว้ก่อน/)
        .filter({ visible: true })
        .nth(p.viewportSize()!.width < 1024 ? 0 : i)
        .click(),
    ),
  );
  await page.waitForTimeout(500);
  for (const p of all.slice(1)) await p.close();
  await reopen(page);
  await expect(page.getByTestId('sync-line')).toContainText('ไม่มีสลิปใหม่');
  await expect(bar(page)).toHaveCount(0);
});
