/**
 * QA, second round on BUG-063 to 067: other ways an amount owed or a paid mark could go wrong or
 * disappear without a word. Made-up data only.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { seed, setup } from './helpers';

const AT = '2026-11-10T03:00:00.000Z';
/** ปลา 300.00 for all three, ชา 60.00 for เอ alone; I paid and เอ has given 160.00 back. */
const bill = (over: Record<string, unknown> = {}) => ({
  id: 'x',
  groupId: null,
  name: 'บิลสมมติ',
  date: '2026-11-10',
  status: 'confirmed',
  people: [
    { id: 'me', name: '' },
    { id: 'a', name: 'เอ' },
    { id: 'b', name: 'บี' },
  ],
  paidBy: 'me',
  items: [
    { id: 'i', name: 'ปลา', unitPriceSatang: 30000, qty: 1, shares: { me: 1, a: 1, b: 1 } },
    { id: 'j', name: 'ชา', unitPriceSatang: 6000, qty: 1, shares: { a: 1 } },
  ],
  charges: { vatMode: 'none' },
  settled: { a: { satang: 16000, at: AT } },
  createdAt: AT,
  updatedAt: AT,
  ...over,
});
type Saved = ReturnType<typeof bill> & { settled: Record<string, { satang: number }> };

const LONG = 'เพื่อนชื่อยาวมากมาย';
const main = (page: Page) => page.locator('main');
const dialog = (page: Page) => page.getByRole('dialog');
const button = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const field = (page: Page, name: string) => main(page).getByLabel(name, { exact: true });
const undo = (page: Page) => page.getByTestId('toast').getByRole('button', { name: 'เลิกทำ' });
const openItem = (page: Page, index: number) =>
  page.getByTestId('bill-item').nth(index).getByRole('button').first().click();

async function open(page: Page, path: string, bills: unknown[] = [bill()]) {
  await page.goto('./#/');
  await page.evaluate(
    (value) => localStorage.setItem('spendy.bills.v1', value),
    JSON.stringify({ version: 1, bills }),
  );
  await page.goto(`./#/bills/x${path}`);
  await page.reload();
}
const saved = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('spendy.bills.v1')!).bills[0],
  ) as Promise<Saved>;

/** The list must show these amounts, or say that a bill is not counted. */
async function hub(page: Page, toGet: string, toPay = '0.00', unfinished = false) {
  await page.goto('./#/bills');
  await expect(page.getByTestId('bills-to-get')).toHaveText(toGet);
  await expect(page.getByTestId('bills-to-pay')).toHaveText(toPay);
  await expect(page.getByTestId('bills-unfinished')).toHaveCount(unfinished ? 1 : 0);
}

test.beforeEach(({ page }) => setup(page));

test('BUG-068: undo of a deleted item after its only eater has left the bill is still saved', async ({
  page,
}) => {
  await open(page, '?step=items', [
    bill({
      items: [
        { id: 'i', name: 'ปลา', unitPriceSatang: 30000, qty: 1, shares: { me: 1, b: 1 } },
        { id: 'j', name: 'ชา', unitPriceSatang: 6000, qty: 1, shares: { a: 1 } },
      ],
      settled: {},
    }),
  ]);
  await openItem(page, 1);
  await button(page, 'ลบรายการ').click();
  await page.getByTestId('toast').hover(); // keeps the message on screen
  await button(page, 'เพิ่มส่วนลด').focus();
  await page.keyboard.press('Enter');
  await dialog(page).getByRole('button', { name: 'ของคนเดียว' }).press('Enter');
  await dialog(page).getByRole('button', { name: 'คน', exact: true }).press('Enter');
  await dialog(page).getByRole('button', { name: 'เอ', exact: true }).press('Enter');
  await page.keyboard.press('Escape');
  await undo(page).click();
  await expect(page.getByTestId('bill-item')).toHaveCount(2);
  await field(page, 'ชื่อร้านหรือชื่อบิล').fill('ชื่อใหม่');
  await page.waitForTimeout(300);
  expect((await saved(page)).name).toBe('ชื่อใหม่');
  expect((await saved(page)).items).toHaveLength(2);
});

test('BUG-068: two tabs: undo of a deleted item after its eater left in the other tab', async ({
  page,
  context,
}) => {
  await open(page, '?step=items');
  await openItem(page, 1);
  await button(page, 'ลบรายการ').click();
  await page.getByTestId('toast').hover();
  const other = await context.newPage();
  await other.goto('./#/bills/x?step=assign');
  await button(other, 'คน').click();
  await dialog(other).getByRole('button', { name: 'เอ', exact: true }).click();
  await other
    .getByRole('dialog')
    .last()
    .getByRole('button', { name: 'เอาออก', exact: true })
    .click();
  await undo(page).click();
  await expect(page.getByTestId('bill-item')).toHaveCount(2);
  await openItem(page, 0);
  await field(page, 'ราคาต่อหน่วย (บาท)').fill('500');
  await page.waitForTimeout(300);
  expect((await saved(page)).items[0]!.unitPriceSatang).toBe(50000);
});

test('BUG-068: two tabs: a coupon for someone who left in the other tab', async ({
  page,
  context,
}) => {
  await open(page, '?step=items');
  await button(page, 'เพิ่มส่วนลด').click();
  await dialog(page).getByRole('button', { name: 'ของคนเดียว' }).click();
  await dialog(page).getByRole('button', { name: 'เอ', exact: true }).click();
  const other = await context.newPage();
  await other.goto('./#/bills/x?step=assign');
  await button(other, 'คน').click();
  await dialog(other).getByRole('button', { name: 'เอ', exact: true }).click();
  await other
    .getByRole('dialog')
    .last()
    .getByRole('button', { name: 'เอาออก', exact: true })
    .click();
  await dialog(page).getByRole('textbox').fill('10');
  await dialog(page).getByRole('button', { name: 'เพิ่มส่วนลด' }).click();
  await page.keyboard.press('Escape');
  await field(page, 'ชื่อร้านหรือชื่อบิล').fill('ชื่อใหม่');
  await page.waitForTimeout(300);
  expect((await saved(page)).name).toBe('ชื่อใหม่');
});

test('price, quantity and discount changes reach the list at once', async ({ page }) => {
  await open(page, '?step=items');
  await openItem(page, 0);
  await field(page, 'จำนวน').fill('2');
  await hub(page, '300.00'); // เอ 260 − 160, บี 200
});

/** Leave with a field in error: the list must not count the bill as if nothing was wrong. */
async function leaveWithError(page: Page, name: string, text: string) {
  await field(page, name).click();
  await page.keyboard.type(text);
  await expect(field(page, name)).toHaveAttribute('aria-invalid', 'true');
  await page.goto('./#/bills');
  await expect(page.getByTestId('bills-unfinished')).toHaveCount(1, { timeout: 2000 });
}

test('BUG-069: an unusable rounding is not dropped without a word', async ({ page }) => {
  await open(page, '?step=items', [bill({ charges: { vatMode: 'none', roundingSatang: 3000 } })]);
  await hub(page, '121.66'); // เอ 173.33 − 160, บี 108.33
  await page.goto('./#/bills/x?step=items');
  await leaveWithError(page, 'เศษที่ร้านปัด (+/−)', '30.555');
  expect((await saved(page)).charges).toHaveProperty('roundingSatang', 3000);
  // The list leads to the items; finishing the bill counts it again, with the old number.
  await page.getByTestId('bills-unfinished').click();
  await expect(field(page, 'เศษที่ร้านปัด (+/−)')).toHaveValue('30.00');
  await button(page, 'ไปแจกรายการ').click();
  await button(page, 'ต่อไป เลือกคนจ่าย').click();
  await button(page, 'ไปหน้าสรุป').click();
  await expect(page.getByTestId('summary-person')).toHaveCount(3);
  await hub(page, '121.66');
});

test('BUG-069: an unusable printed total is not dropped without a word', async ({ page }) => {
  await open(page, '?step=items', [
    bill({ charges: { vatMode: 'none', printedTotalSatang: 36000 } }),
  ]);
  await leaveWithError(page, 'ยอดสุทธิในบิล', '400.555');
});

test('BUG-069: an unusable quantity does not leave its first digits behind', async ({ page }) => {
  await open(page, '?step=items');
  await openItem(page, 0);
  await leaveWithError(page, 'จำนวน', '1000');
  expect((await saved(page)).items[0]!.qty).toBe(1);
});

test('BUG-069: a field put right counts the bill again, a cleared quantity keeps the old one', async ({
  page,
}) => {
  await open(page, '?step=items');
  await openItem(page, 0);
  await field(page, 'จำนวน').click();
  await page.keyboard.type('1000');
  await expect.poll(async () => (await saved(page)).status).toBe('draft');
  await page.keyboard.press('Backspace');
  await expect.poll(async () => (await saved(page)).status).toBe('confirmed');
  expect((await saved(page)).items[0]!.qty).toBe(100);
  await field(page, 'จำนวน').fill('');
  await field(page, 'จำนวน').blur();
  await expect(field(page, 'จำนวน')).toHaveValue('1');
  await hub(page, '100.00');
});

for (const brush of ['บี', 'ทุกคน'])
  test(`BUG-070: tapping a dish twice keeps its portions (${brush})`, async ({ page }) => {
    const shares = { me: 1, a: 1, b: 2 };
    await open(page, '?step=assign', [
      bill({
        items: [{ id: 'i', name: 'ปลา', unitPriceSatang: 40000, qty: 1, shares }],
        settled: {},
      }),
    ]);
    const tray = page.getByRole('group', { name: 'กำลังแจกให้' });
    await tray.getByRole('button', { name: new RegExp(brush) }).click();
    const dish = page.getByTestId('bill-dish').first().getByRole('button').first();
    await dish.click();
    await dish.click();
    await page.waitForTimeout(300);
    // Kept, or a message says what changed.
    if (!(await page.getByTestId('toast').count()))
      expect((await saved(page)).items[0]!.shares).toEqual(shares);
  });

test('BUG-070: portions are kept from step to step, and "split equally" can be undone', async ({
  page,
}) => {
  const shares = { me: 1, a: 1, b: 2 };
  await open(page, '?step=assign', [
    bill({
      items: [{ id: 'i', name: 'ปลา', unitPriceSatang: 40000, qty: 1, shares }],
      settled: {},
    }),
  ]);
  const brush = () =>
    page.getByRole('group', { name: 'กำลังแจกให้' }).getByRole('button', { name: /บี/ }).click();
  const dish = page.getByTestId('bill-dish').first().getByRole('button').first();
  await brush();
  await dish.click();
  await button(page, 'ย้อนกลับ').click();
  await button(page, 'ไปแจกรายการ').click();
  await brush();
  await dish.click();
  await expect.poll(async () => (await saved(page)).items[0]!.shares).toEqual(shares);
  await button(page, 'หารเท่ากันทุกคน').click();
  await expect.poll(async () => (await saved(page)).items[0]!.shares.b).toBe(1);
  await undo(page).click();
  await expect.poll(async () => (await saved(page)).items[0]!.shares).toEqual(shares);
});

test('the payer leaves, comes back with undo, and the marks are there', async ({ page }) => {
  await open(page, '?step=assign', [
    bill({ paidBy: 'a', settled: { me: { satang: 10000, at: AT } } }),
  ]);
  const before = await saved(page);
  await button(page, 'คน').click();
  await dialog(page).getByRole('button', { name: 'เอ', exact: true }).click();
  const ask = dialog(page).last();
  await expect(ask).toContainText('คนจ่ายบิล');
  await ask.getByRole('button', { name: 'เอาออก', exact: true }).click();
  await undo(page).click();
  await expect.poll(async () => ({ ...(await saved(page)), updatedAt: AT })).toEqual(before);
  // Without undo: not counted, and said so.
  await button(page, 'คน').click();
  await dialog(page).getByRole('button', { name: 'เอ', exact: true }).click();
  await dialog(page).last().getByRole('button', { name: 'เอาออก', exact: true }).click();
  await hub(page, '0.00', '0.00', true);
});

test('device back on the question keeps the person', async ({ page }) => {
  await open(page, '?step=assign');
  await button(page, 'คน').click();
  await dialog(page).getByRole('button', { name: 'เอ', exact: true }).click();
  await expect(dialog(page)).toHaveCount(2);
  await page.goBack();
  await expect(dialog(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1, name: 'ใครกินอะไร' })).toBeVisible();
  expect((await saved(page)).settled).toHaveProperty('a');
  await button(page, 'คน').click();
  await expect(dialog(page)).toHaveCount(1);
});

test('refresh in the middle of an unfinished edit keeps the warning', async ({ page }) => {
  await open(page, '?step=items');
  await button(page, 'เพิ่มรายการ').click();
  await field(page, 'ราคาต่อหน่วย (บาท)').fill('90');
  await page.reload();
  await hub(page, '0.00', '0.00', true);
  await page.getByTestId('bills-unfinished').click();
  await expect(page.getByRole('heading', { level: 1, name: 'ใครกินอะไร' })).toBeVisible();
  await page.getByTestId('bill-dish').last().getByRole('button').first().click();
  await hub(page, '100.00'); // the new dish is mine; บี still owes 100
});

test('changing the payer of a paid-back bill asks, and moves the money to the other side', async ({
  page,
}) => {
  await open(page, '?step=payer');
  await main(page).getByRole('button', { name: 'บี', exact: true }).click();
  await expect(dialog(page)).toContainText('เอ');
  await page.keyboard.press('Escape');
  await hub(page, '100.00');
  await page.goto('./#/bills/x?step=payer');
  await main(page).getByRole('button', { name: 'บี', exact: true }).click();
  await dialog(page).getByRole('button', { name: 'เปลี่ยนและล้างเครื่องหมาย' }).click();
  await hub(page, '0.00', '100.00');
});

test('another bill in the address does not mix two bills', async ({ page }) => {
  await open(page, '?step=items', [bill(), bill({ id: 'y', name: 'บิลสอง' })]);
  await page.evaluate(() => (location.hash = '#/bills/y?step=items'));
  await page.waitForTimeout(300);
  await expect(field(page, 'ชื่อร้านหรือชื่อบิล')).toHaveValue('บิลสอง');
});

test('import over a bill that is open in another tab: the editor shows and keeps the import', async ({
  page,
  context,
}) => {
  await open(page, '?step=items');
  const newer = bill({
    name: 'จากไฟล์',
    updatedAt: '2026-11-20T03:00:00.000Z',
    settled: { a: { satang: 16000, at: AT }, b: { satang: 10000, at: AT } },
  });
  const other = await context.newPage();
  await setup(other);
  await other.goto('./#/settings');
  await other.getByRole('button', { name: /^นำเข้าข้อมูลสำรอง/ }).click();
  const chooser = other.waitForEvent('filechooser');
  await other.getByRole('button', { name: 'เลือกไฟล์ JSON' }).click();
  const file = {
    app: 'spendy-money',
    schemaVersion: 2,
    exportedAt: AT,
    transactions: [],
    bills: [newer],
    groups: [],
  };
  await (
    await chooser
  ).setFiles({
    name: 'b.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(file)),
  });
  await other.getByRole('button', { name: 'นำเข้า', exact: true }).click();
  await expect(field(page, 'ชื่อร้านหรือชื่อบิล')).toHaveValue('จากไฟล์');
  await field(page, 'ชื่อร้านหรือชื่อบิล').fill('แก้ต่อ');
  expect(Object.keys((await saved(page)).settled)).toEqual(['a', 'b']);
  await hub(page, '0.00');
});

test('BUG-071: undo stays on screen at 320 px and 200% text', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phone layout');
  await page.setViewportSize({ width: 320, height: 740 });
  await open(page, '?step=assign', [
    bill({ people: bill().people.map((p) => (p.id === 'a' ? { ...p, name: LONG } : p)) }),
  ]);
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  await button(page, 'คน').click();
  await dialog(page).getByRole('button', { name: LONG, exact: true }).click();
  await dialog(page).last().getByRole('button', { name: 'เอาออก', exact: true }).click();
  await expect(undo(page)).toBeVisible();
  const box = (await undo(page).boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(320);
});

const L = {
  th: { people: 'คน', stay: 'ไม่เอาออก', out: 'เอาออก', undo: 'เลิกทำ' },
  en: { people: 'People', stay: 'Keep', out: 'Take off', undo: 'Undo' },
};
for (const lang of ['th', 'en'] as const)
  for (const theme of ['light', 'dark'] as const)
    for (const width of [320, 412])
      for (const scale of [100, 200])
        test(`question and notice, keyboard only — ${width}/${scale}% ${lang} ${theme}`, async ({
          page,
          isMobile,
        }) => {
          test.skip(!isMobile, 'phone layout');
          await page.setViewportSize({ width, height: 740 });
          await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
          await seed(page, [], lang);
          await page.addInitScript((pct) => {
            document.addEventListener('DOMContentLoaded', () => {
              document.documentElement.style.fontSize = `${pct}%`;
            });
          }, scale);
          const people = bill().people.map((p) => (p.id === 'a' ? { ...p, name: LONG } : p));
          await open(page, '?step=assign', [
            bill({ people, charges: { vatMode: 'none', personalDiscountsSatang: { a: 2000 } } }),
          ]);
          const check = async (what: string) => {
            const { violations } = await new AxeBuilder({ page }).analyze();
            expect(
              violations.map((v) => v.id),
              what,
            ).toEqual([]);
            const shots = process.env.SHOTS;
            if (shots)
              await page.screenshot({
                path: `${shots}/${what}-${width}-${scale}-${lang}-${theme}.png`,
              });
            const cut = await page.evaluate(() => {
              const root =
                Array.from(document.querySelectorAll('dialog[open]')).at(-1) ?? document.body;
              return Array.from(root.querySelectorAll('button, p, h2, span'))
                .filter((e) => !e.closest('[role=group]')) // the tray scrolls
                .map((e) => ({ text: e.textContent, box: e.getBoundingClientRect() }))
                .filter(({ box }) => box.width && (box.left < -1 || box.right > innerWidth + 1))
                .map(({ text }) => text);
            });
            expect(cut, what).toEqual([]);
          };
          const ask = async () => {
            await button(page, L[lang].people).focus();
            await page.keyboard.press('Enter');
            const name = dialog(page).getByRole('button', { name: LONG, exact: true });
            await name.focus();
            await page.keyboard.press('Enter');
            await expect(dialog(page)).toHaveCount(2);
            return name;
          };
          const name = await ask();
          const stay = dialog(page).last().getByRole('button', { name: L[lang].stay, exact: true });
          const out = dialog(page).last().getByRole('button', { name: L[lang].out, exact: true });
          await expect(stay).toBeFocused();
          for (const b of [stay, out])
            expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
          await expect(dialog(page).last()).toContainText('160.00');
          await check('ask');
          await page.keyboard.press('Escape');
          await expect(dialog(page)).toHaveCount(1);
          await expect(name).toBeFocused();
          await page.keyboard.press('Escape');

          await ask();
          await page.waitForTimeout(100); // the question sets its first focus one frame later
          await page.keyboard.press('Tab');
          await expect(out).toBeFocused();
          await page.keyboard.press('Enter');
          await expect(dialog(page)).toHaveCount(0);
          const back = page.getByTestId('toast').getByRole('button', { name: L[lang].undo });
          await back.focus(); // also keeps it on screen
          await check('toast');
          await page.keyboard.press('Enter');
          await expect.poll(async () => Object.keys((await saved(page)).settled)).toEqual(['a']);

          await page.evaluate(() => {
            const file = JSON.parse(localStorage.getItem('spendy.bills.v1')!);
            Object.assign(file.bills[0], { status: 'draft', wasConfirmed: true });
            file.bills[0].items[0].unitPriceSatang = null;
            localStorage.setItem('spendy.bills.v1', JSON.stringify(file));
          });
          await page.goto('./#/bills');
          await page.reload();
          const notice = page.getByTestId('bills-unfinished');
          await expect(notice).toBeVisible();
          expect((await notice.boundingBox())!.height).toBeGreaterThanOrEqual(44);
          await check('notice');
          await notice.focus();
          await page.keyboard.press('Enter');
          await expect(page).toHaveURL(/step=items/);
        });
