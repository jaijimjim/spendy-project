/**
 * QA of BUG-076 (Neville), round 2: several tabs on one set of data. Nothing may be saved twice,
 * lost or overwritten. The tests with the version on the web need its build: QA_OLD_DIST=<dist>.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { makePng, setup, showSlip, tx } from './helpers';
import { sampleBill } from '../../src/domain/bill/__fixtures__/storedBill';

const OLD = process.env.QA_OLD_DIST;
const texts = Object.fromEntries(
  [1, 2, 3, 4, 5, 6].map((n) => [
    `s${n}`,
    `K+ โอนเงินสำเร็จ\n13 พ.ย. 69 1${n}:35 น.\nไปยัง\nร้านทดสอบ ${n}\nจำนวนเงิน\n${n}00.00 บาท\nเลขที่รายการ: 01231${n}456789ABC0${n}\n`,
  ]),
);

async function open(page: Page, path = './#/add', old = false) {
  await setup(page, { fakeOcr: texts });
  page.on('dialog', (d) => void d.accept().catch(() => undefined));
  if (old)
    await page.route('**/spendy-project/**', (route) => {
      const name = new URL(route.request().url()).pathname.replace('/spendy-project/', '');
      const file = join(OLD!, name || 'index.html');
      return existsSync(file) ? route.fulfill({ path: file }) : route.abort();
    });
  await page.goto(path);
}
async function tabs(page: Page, n: number, path?: string) {
  const all = [page];
  while (all.length < n) all.push(await page.context().newPage());
  for (const p of all) await open(p, path);
  return all;
}
const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
type Tx = { id: string; amountSatang: number; note?: string; slip?: { imageHash?: string } };
const saved = (page: Page) =>
  page.evaluate(
    () =>
      (
        JSON.parse(localStorage.getItem('omx.v1') ?? '{"transactions":[]}') as {
          transactions: Tx[];
        }
      ).transactions,
  );
const amounts = async (page: Page) =>
  (await saved(page)).map((t) => t.amountSatang / 100).sort((a, b) => a - b);
const put = (page: Page, transactions: unknown[]) =>
  page.evaluate(
    (t) =>
      localStorage.setItem(
        'omx.v1',
        JSON.stringify({ version: 1, transactions: t, settings: { language: 'th' } }),
      ),
    transactions,
  );
/** Upload slips and confirm all of them, without saving. */
async function confirmAll(page: Page, slips: number[]) {
  await page
    .getByTestId('file-input')
    .setInputFiles(
      slips.map((n) => ({ name: `s${n}.png`, mimeType: 'image/png', buffer: makePng(n, 16) })),
    );
  await button(page, new RegExp(`ตรวจรายการ \\(${slips.length}`)).click();
  for (let i = 1; i <= slips.length; i++) {
    await showSlip(page, i - 1);
    await button(page, new RegExp(`^ยอดตรง.*( รายการ ${i})?$`))
      .filter({ visible: true })
      .nth((await page.getByTestId('review-strip').isVisible()) ? 0 : i - 1)
      .click();
  }
  if (slips.length > 1) await showSlip(page, 'summary');
  await expect(page.getByTestId('save-confirmed')).toBeEnabled();
}
const tapSave = (p: Page) =>
  p.getByTestId('save-confirmed').evaluate((b) => (b as HTMLElement).click());
async function fillForm(page: Page, amount: string) {
  await page.locator('#tx-amount').fill(amount);
  await page.getByRole('button', { name: 'หมวดหมู่', exact: true }).click();
  await page.getByRole('radio', { name: /อาหารและเครื่องดื่ม/ }).click();
}
const submit = (p: Page) =>
  button(p, /^บันทึก(การแก้ไข)?$/)
    .first()
    .evaluate((b) => (b as HTMLElement).click());

test('three tabs save overlapping batches at once: each slip once, none lost', async ({ page }) => {
  test.slow();
  const [a, b, c] = (await tabs(page, 3)) as [Page, Page, Page];
  await confirmAll(a, [1, 2, 3]);
  await confirmAll(b, [2, 3, 4]);
  await confirmAll(c, [3, 1, 5]);
  await Promise.all([a, b, c].map(tapSave));
  await expect.poll(() => amounts(page)).toEqual([100, 200, 300, 400, 500]);
  await page.waitForTimeout(500);
  expect(await amounts(page)).toEqual([100, 200, 300, 400, 500]);
});

test('without Web Locks: one after the other is never saved twice', async ({ page }) => {
  await page
    .context()
    .addInitScript(() =>
      Object.defineProperty(Navigator.prototype, 'locks', { get: () => undefined }),
    );
  const [a, b] = (await tabs(page, 2)) as [Page, Page];
  expect(await a.evaluate(() => navigator.locks === undefined)).toBe(true);
  await confirmAll(a, [1, 2]);
  await confirmAll(b, [2, 3]);
  await tapSave(a);
  await expect.poll(() => amounts(page)).toEqual([100, 200]);
  await expect(
    b
      .getByText(/บันทึกไว้แล้ว/)
      .filter({ visible: true })
      .first(),
  ).toBeVisible();
  if (await b.getByTestId('save-confirmed').isEnabled()) await tapSave(b);
  await expect.poll(() => amounts(page)).toEqual([100, 200, 300]);
});

test('edit, delete and import in another tab while slips are checked here', async ({ page }) => {
  await open(page, './#/settings');
  const old = [tx({ id: 'x1', amountSatang: 1100 }), tx({ id: 'x2', amountSatang: 2200 })];
  await put(page, old);
  await page.reload();
  const two = await page.context().newPage();
  await open(two);
  await confirmAll(two, [1]);
  // edit x1, delete x2, import one more
  await page.goto('./#/transactions/x1');
  await page.locator('#tx-amount').fill('33');
  await submit(page);
  await expect.poll(() => amounts(page)).toEqual([22, 33]);
  await page.goto('./#/transactions/x2');
  await button(page, /^ลบรายการ/)
    .first()
    .click();
  await page.getByRole('dialog').getByRole('button', { name: /^ลบ/ }).click();
  await expect.poll(() => amounts(page)).toEqual([33]);
  await page.goto('./#/settings');
  await importFile(page, [tx({ id: 'i1', amountSatang: 4400 })], 'merge');
  await expect.poll(() => amounts(page)).toEqual([33, 44]);
  await tapSave(two);
  await expect.poll(() => amounts(page)).toEqual([33, 44, 100]);
});

async function importFile(page: Page, transactions: unknown[], mode: 'merge' | 'replace') {
  await button(page, /^นำเข้าข้อมูลสำรอง/).click();
  const chooser = page.waitForEvent('filechooser');
  await button(page, 'เลือกไฟล์ JSON').click();
  await (
    await chooser
  ).setFiles({
    name: 'b.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({
        app: 'spendy-money',
        schemaVersion: 1,
        exportedAt: '2026-11-13T00:00:00.000Z',
        transactions,
      }),
    ),
  });
  if (mode === 'replace') await page.locator('input[value=replace]').check({ force: true });
  await button(page, 'นำเข้า').last().click();
  if (mode === 'replace') await page.getByRole('dialog').getByRole('button').last().click();
}

test('import that holds the slip being checked, and replace: no second copy', async ({ page }) => {
  await open(page);
  await confirmAll(page, [1, 2]);
  await tapSave(page);
  await expect.poll(() => amounts(page)).toEqual([100, 200]);
  const backup = await saved(page);
  await put(page, []);
  await page.reload();
  const two = await page.context().newPage();
  await open(two);
  await confirmAll(two, [1, 3]);
  await page.goto('./#/settings');
  await importFile(page, backup, 'replace');
  await expect.poll(() => amounts(page)).toEqual([100, 200]);
  if (await two.getByTestId('save-confirmed').isEnabled()) await tapSave(two);
  await expect.poll(() => amounts(page)).toEqual([100, 200, 300]);
});

test('"delete all data" in another tab stays deleted; a slip checked here can still be saved', async ({
  page,
}) => {
  await open(page, './#/settings');
  await put(page, [tx({ id: 'x1' }), tx({ id: 'x2' })]);
  await page.reload();
  const [two, form] = [await page.context().newPage(), await page.context().newPage()];
  await open(two);
  await confirmAll(two, [1]);
  await open(form, './#/transactions/x1');
  await form.locator('#tx-amount').fill('999');
  await button(page, 'ลบข้อมูลทั้งหมด').click();
  await button(page, 'ลบทั้งหมด').click();
  await expect(form.locator('#tx-amount')).toHaveCount(0);
  expect(await saved(page)).toEqual([]);
  await tapSave(two);
  await expect.poll(() => amounts(page)).toEqual([100]);
});

test('storage full: nothing lost, the slips stay and save once there is room', async ({ page }) => {
  const [a, b] = (await tabs(page, 2)) as [Page, Page];
  await put(a, [tx({ id: 'x1', amountSatang: 1100 })]);
  await confirmAll(a, [1, 2]);
  await confirmAll(b, [2, 3]);
  const fill = () =>
    a.evaluate(() => {
      let size = 5_000_000;
      let text = '';
      while (size >= 1) {
        try {
          localStorage.setItem('filler', text + 'x'.repeat(size));
          text += 'x'.repeat(size);
        } catch {
          size = Math.floor(size / 2);
        }
      }
    });
  await fill();
  await b.waitForTimeout(Number(process.env.QA_W ?? 500)); // until the other tab knows that it is full
  await Promise.all([tapSave(a), tapSave(b)]);
  await expect(a.getByText(/บันทึกไม่สำเร็จ/).first()).toBeVisible();
  await expect(b.getByText(/บันทึกไม่สำเร็จ/).first()).toBeVisible();
  expect(await amounts(page)).toEqual([11]);
  await a.evaluate(() => localStorage.removeItem('filler'));
  await tapSave(a);
  await expect.poll(() => amounts(page)).toEqual([11, 100, 200]);
  await page.waitForTimeout(300);
  if (await b.getByTestId('save-confirmed').isEnabled()) await tapSave(b);
  await expect.poll(() => amounts(page)).toEqual([11, 100, 200, 300]);
});

// BUG-090: lost only within about 15 ms of each other, so not every run shows it: run by hand
test.fixme('BUG-090: typed in by hand in three tabs at once: all three are kept', async ({
  page,
}) => {
  const all = await tabs(page, 3, './#/transactions/new');
  for (const [i, p] of all.entries()) await fillForm(p, `${i + 1}0`);
  await Promise.all(all.map(submit));
  await page.waitForTimeout(500);
  expect(await amounts(page)).toEqual([10, 20, 30]);
});

test('bills: changes in two tabs are both kept, a deleted bill stays deleted', async ({ page }) => {
  await open(page, './#/bills');
  await page.evaluate(
    (v) => localStorage.setItem('spendy.bills.v1', v),
    JSON.stringify({ version: 1, bills: [sampleBill(), sampleBill({ id: 'b2', name: 'สอง' })] }),
  );
  await page.reload();
  const two = await page.context().newPage();
  await open(two, './#/bills');
  const openBill = async (p: Page, i: number) => {
    await p.getByTestId('bill-row').nth(i).click();
    await button(p, /แก้บิล/).click();
  };
  const bills = () =>
    page.evaluate(
      () =>
        (
          JSON.parse(localStorage.getItem('spendy.bills.v1')!) as {
            bills: { id: string; name: string; items: { name: string }[] }[];
          }
        ).bills,
    );
  await openBill(page, 0);
  await openBill(two, 0);
  await page.getByLabel('ชื่อร้านหรือชื่อบิล').fill('แท็บหนึ่ง');
  await button(two, /ต้มยำ/).first().click();
  await two.getByLabel('ชื่อรายการ').first().fill('แท็บสอง');
  await expect.poll(async () => (await bills()).some((b) => b.name === 'แท็บหนึ่ง')).toBe(true);
  const id = (await bills()).find((b) => b.name === 'แท็บหนึ่ง')!.id;
  await expect
    .poll(async () => (await bills()).find((b) => b.id === id)?.items.map((i) => i.name))
    .toContain('แท็บสอง');
  expect(await bills()).toHaveLength(2);
  await page.evaluate((id) => {
    const f = JSON.parse(localStorage.getItem('spendy.bills.v1')!) as { bills: { id: string }[] };
    f.bills = f.bills.filter((b) => b.id !== id);
    localStorage.setItem('spendy.bills.v1', JSON.stringify(f));
  }, id);
  await two.waitForTimeout(300);
  await two
    .getByLabel('ชื่อรายการ')
    .first()
    .fill('อีกครั้ง', { timeout: 1000 })
    .catch(() => undefined);
  expect((await bills()).map((b) => b.id)).not.toContain(id);
});

test.describe('next to the version on the web', () => {
  test.skip(!OLD, 'QA_OLD_DIST is not set');

  test('old and new tab: entries and edits of both are kept', async ({ page }) => {
    await open(page, './#/transactions/new', true);
    const two = await page.context().newPage();
    await open(two, './#/transactions/new');
    const script = (p: Page) => p.evaluate(() => document.querySelector('script[src]')!.outerHTML);
    expect(await script(page)).not.toBe(await script(two));
    const order = [page, two, page, two];
    for (const [i, p] of order.entries()) {
      await p.goto('./#/transactions/new');
      await fillForm(p, `${i + 1}0`);
      await submit(p);
      await expect.poll(async () => (await saved(page)).length).toBe(i + 1);
    }
    expect(await amounts(page)).toEqual([10, 20, 30, 40]);
    const first = (await saved(page))[0]!.id;
    await two.goto(`./#/transactions/${first}`);
    await two.locator('#tx-amount').fill('15');
    await submit(two);
    await expect.poll(() => amounts(page)).toEqual([15, 20, 30, 40]);
    await page.goto(`./#/transactions/${first}`);
    await page.locator('#tx-note').fill('เก่า');
    await submit(page);
    await expect.poll(async () => (await saved(page))[0]!.note).toBe('เก่า');
    expect(await amounts(page)).toEqual([15, 20, 30, 40]);
  });

  test('old tab saves a slip: the new tab does not save it again', async ({ page }) => {
    await open(page, './#/add', true);
    const two = await page.context().newPage();
    await open(two);
    await confirmAll(page, [1, 2]);
    await confirmAll(two, [2, 3]);
    await tapSave(page);
    await expect.poll(() => amounts(page)).toEqual([100, 200]);
    await expect(
      two
        .getByText(/บันทึกไว้แล้ว/)
        .filter({ visible: true })
        .first(),
    ).toBeVisible();
    if (await two.getByTestId('save-confirmed').isEnabled()) await tapSave(two);
    await expect.poll(() => amounts(page)).toEqual([100, 200, 300]);
  });

  test('data written by the old version opens in full', async ({ page }) => {
    await open(page, './#/add', true);
    await confirmAll(page, [1, 2, 3]);
    await tapSave(page);
    await expect.poll(() => amounts(page)).toEqual([100, 200, 300]);
    await page.evaluate(
      (v) => localStorage.setItem('spendy.bills.v1', v),
      JSON.stringify({ version: 1, bills: [sampleBill()] }),
    );
    const before = await page.evaluate(() => ({ ...localStorage }));
    await page.close();
    const two = await page.context().newPage();
    await open(two, './#/transactions');
    for (const n of [1, 2, 3]) await expect(two.getByText(`ร้านทดสอบ ${n}`).first()).toBeVisible();
    await two.goto('./#/bills');
    await expect(two.getByTestId('bill-row')).toHaveCount(1);
    expect(await two.evaluate(() => ({ ...localStorage }))).toEqual(before);
    await two.goto('./#/add');
    await two.getByTestId('file-input').setInputFiles({
      name: 's1.png',
      mimeType: 'image/png',
      buffer: makePng(1, 16),
    });
    await button(two, /ตรวจรายการ \(1/).click();
    await expect(two.getByTestId('verify-amount').first()).toContainText('ซ้ำ');
  });
});
