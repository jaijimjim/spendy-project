/**
 * QA, last round before release: ways close to BUG-068 to 071 that the fixes were not tested with.
 * Made-up data only.
 */
import { expect, test, type Page } from '@playwright/test';
import { seed, setup } from './helpers';

const AT = '2026-11-10T03:00:00.000Z';
/** ปลา 400.00 as 1:1:2, ชา 60.00 for เอ alone; I paid and เอ has given 160.00 back. */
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
    { id: 'i', name: 'ปลา', unitPriceSatang: 40000, qty: 1, shares: { me: 1, a: 1, b: 2 } },
    { id: 'j', name: 'ชา', unitPriceSatang: 6000, qty: 1, shares: { a: 1 } },
  ],
  charges: { vatMode: 'none' },
  settled: { a: { satang: 16000, at: AT } },
  createdAt: AT,
  updatedAt: AT,
  ...over,
});
type Saved = ReturnType<typeof bill>;

const main = (page: Page) => page.locator('main');
const dialog = (page: Page) => page.getByRole('dialog');
const button = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const inSheet = (page: Page, name: string) =>
  dialog(page).last().getByRole('button', { name, exact: true });
const field = (page: Page, name: string) => main(page).getByLabel(name, { exact: true });
const undo = (page: Page) => page.getByTestId('toast').getByRole('button', { name: 'เลิกทำ' });
const row = (page: Page, index: number) =>
  page.getByTestId('bill-item').nth(index).getByRole('button').first();
const dish = (page: Page, index = 0) =>
  page.getByTestId('bill-dish').nth(index).getByRole('button').first();
const brush = (page: Page, name: RegExp) =>
  page.getByRole('group', { name: 'กำลังแจกให้' }).getByRole('button', { name }).click();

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
const shares = async (page: Page, index = 0) => (await saved(page)).items[index]!.shares;

async function hub(page: Page, toGet: string, toPay = '0.00', unfinished = false) {
  await page.goto('./#/bills');
  await expect(page.getByTestId('bills-to-get')).toHaveText(toGet);
  await expect(page.getByTestId('bills-to-pay')).toHaveText(toPay);
  await expect(page.getByTestId('bills-unfinished')).toHaveCount(unfinished ? 1 : 0);
}
/** Writes to storage fail from now on, as on a full phone. */
const fill = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { realSet?: typeof Storage.prototype.setItem };
    w.realSet = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      throw new DOMException('full', 'QuotaExceededError');
    };
  });
const free = (page: Page) =>
  page.evaluate(() => {
    Storage.prototype.setItem = (
      window as unknown as { realSet: typeof Storage.prototype.setItem }
    ).realSet;
  });

test.beforeEach(({ page }) => setup(page));

test('068: the eater leaves and comes back before undo; the coupon of a third person stays', async ({
  page,
}) => {
  await open(page, '?step=items', [
    bill({
      items: [
        { id: 'i', name: 'ปลา', unitPriceSatang: 40000, qty: 1, shares: { me: 1, b: 1 } },
        { id: 'j', name: 'ชา', unitPriceSatang: 6000, qty: 1, shares: { a: 3, b: 1 } },
      ],
      charges: { vatMode: 'none', personalDiscountsSatang: { b: 1000 } },
      settled: {},
    }),
  ]);
  const before = await saved(page);
  await row(page, 1).click();
  await button(page, 'ลบรายการ').click();
  await page.getByTestId('toast').hover();
  await button(page, 'เพิ่มส่วนลด').press('Enter');
  await inSheet(page, 'ของคนเดียว').press('Enter');
  await inSheet(page, 'คน').press('Enter');
  await inSheet(page, 'เอ').press('Enter');
  await expect.poll(async () => (await saved(page)).people.length).toBe(2);
  await inSheet(page, 'เอ').press('Enter');
  await expect.poll(async () => (await saved(page)).people.length).toBe(3);
  await page.keyboard.press('Escape');
  await undo(page).click();
  await expect.poll(async () => (await saved(page)).items).toEqual(before.items);
  expect((await saved(page)).charges).toEqual(before.charges);
});

test('068: undo of a dish whose only eater left: the bill is unfinished until someone takes it', async ({
  page,
}) => {
  await open(page, '?step=items', [
    bill({
      items: [
        { id: 'i', name: 'ปลา', unitPriceSatang: 40000, qty: 1, shares: { me: 1, b: 1 } },
        { id: 'j', name: 'ชา', unitPriceSatang: 6000, qty: 1, shares: { a: 1 } },
      ],
      settled: {},
    }),
  ]);
  await row(page, 1).click();
  await button(page, 'ลบรายการ').click();
  await page.getByTestId('toast').hover();
  await button(page, 'เพิ่มส่วนลด').press('Enter');
  await inSheet(page, 'ของคนเดียว').press('Enter');
  await inSheet(page, 'คน').press('Enter');
  await inSheet(page, 'เอ').press('Enter');
  await page.keyboard.press('Escape');
  await undo(page).click();
  await hub(page, '0.00', '0.00', true);
  await page.getByTestId('bills-unfinished').click();
  await brush(page, /บี/);
  await dish(page, 1).click();
  await hub(page, '260.00');
});

test('068: two tabs: payer removed with undo after the other tab chose a new payer', async ({
  page,
  context,
}) => {
  await open(page, '?step=assign', [
    bill({ paidBy: 'a', settled: { me: { satang: 10000, at: AT } } }),
  ]);
  await button(page, 'คน').click();
  await inSheet(page, 'เอ').click();
  await inSheet(page, 'เอาออก').click();
  await page.getByTestId('toast').hover();
  const other = await context.newPage();
  await setup(other);
  await other.goto('./#/bills/x?step=payer');
  await main(other).getByRole('button', { name: 'บี', exact: true }).click();
  // The tea is without an eater, so the hub must say so until undo gives it back.
  await dialog(other).getByRole('button', { name: 'เปลี่ยนและล้างเครื่องหมาย' }).click();
  await undo(page).click();
  await expect.poll(async () => (await saved(page)).people.length).toBe(3);
  const now = await saved(page);
  expect(now.paidBy).toBe('b');
  expect(now.settled).toEqual({});
  await hub(page, '0.00', '100.00');
});

test('068: a full device tells it at every kind of change, and nothing is lost when it is free again', async ({
  page,
}) => {
  await open(page, '?step=assign');
  await fill(page);
  await brush(page, /บี/);
  await dish(page, 1).click();
  await expect(page.getByTestId('toast')).toContainText('บันทึกไม่ได้');
  await button(page, 'คน').click();
  await inSheet(page, 'เอ').click();
  await inSheet(page, 'เอาออก').click();
  await expect(page.getByTestId('toast')).toContainText('บันทึกไม่ได้');
  expect((await saved(page)).people).toHaveLength(3);
  await free(page);
  await brush(page, /ฉัน/);
  await dish(page, 1).click();
  await expect.poll(async () => (await saved(page)).people.length).toBe(2);
  expect(await shares(page, 0)).toEqual({ me: 1, b: 2 });
  expect(await shares(page, 1)).toEqual({ me: 1, b: 1 });
});

test('068: a payment mark on a full device is told and does not show as paid', async ({ page }) => {
  await open(page, '/summary');
  await fill(page);
  await main(page)
    .getByRole('button', { name: /ได้รับเงินแล้ว/ })
    .first()
    .click();
  await expect(page.getByTestId('toast')).toContainText('บันทึกไม่ได้');
  await expect(page.getByTestId('to-get')).toHaveText('200.00');
});

for (const [name, text] of [
  ['ราคาต่อหน่วย (บาท)', '500.555'],
  ['จำนวน', '1000'],
] as const)
  for (const how of ['row', 'add', 'enter'] as const) {
    if (how === 'enter' && name === 'จำนวน') continue;
    test(`BUG-072: "${text}" typed, then the row closes by ${how}: the number is not dropped without a word`, async ({
      page,
    }) => {
      await open(page, '?step=items');
      await row(page, 0).click();
      await field(page, name).click();
      await page.keyboard.type(text);
      await expect(field(page, name)).toHaveAttribute('aria-invalid', 'true');
      if (how === 'row') await row(page, 1).click();
      else if (how === 'add') await button(page, 'เพิ่มรายการ').click();
      else await page.keyboard.press('Enter');
      await page.waitForTimeout(300);
      // The row stays open with what was typed and its error.
      await expect(field(page, name)).toHaveValue(text);
      await expect(field(page, name)).toHaveAttribute('aria-invalid', 'true');
      await expect(field(page, name)).toBeFocused();
      await page.goto('./#/bills');
      await expect(page.getByTestId('bills-unfinished')).toHaveCount(1);
    });
  }

test('069: a rounding left in error, then the device back button', async ({ page }) => {
  await open(page, '/summary');
  await button(page, 'แก้บิล').click();
  await field(page, 'เศษที่ร้านปัด (+/−)').click();
  await page.keyboard.type('1.234');
  await page.goBack();
  await expect(main(page)).toContainText('ยังสรุปบิลนี้ไม่ได้');
  await hub(page, '0.00', '0.00', true);
});

test('069: a service rate left in error', async ({ page }) => {
  await open(page, '?step=items', [bill({ charges: { vatMode: 'none', serviceChargeBp: 1000 } })]);
  await field(page, 'อัตรา %').click();
  await page.keyboard.type('150');
  await expect(field(page, 'อัตรา %')).toHaveAttribute('aria-invalid', 'true');
  await hub(page, '0.00', '0.00', true);
  expect((await saved(page)).charges).toHaveProperty('serviceChargeBp', 1000);
});

test('069: a reload with a field in error keeps the warning', async ({ page }) => {
  await open(page, '?step=items');
  await row(page, 0).click();
  await field(page, 'จำนวน').click();
  await page.keyboard.type('1000');
  await expect.poll(async () => (await saved(page)).status).toBe('draft');
  await page.reload();
  await hub(page, '0.00', '0.00', true);
});

test('070: person by person off and on, "everyone" in between, keeps 1:1:2', async ({ page }) => {
  await open(page, '?step=assign');
  const start = await shares(page);
  for (const who of [/ฉัน/, /เอ/, /บี/]) {
    await brush(page, who);
    await dish(page).click();
  }
  await expect.poll(() => shares(page)).toEqual({});
  await brush(page, /ทุกคน/);
  await dish(page).click();
  await expect.poll(() => shares(page)).toEqual(start);
  await brush(page, /บี/);
  await dish(page).click();
  await brush(page, /ทุกคน/);
  await dish(page).click();
  await expect.poll(() => shares(page)).toEqual(start);
  await hub(page, '200.00');
});

test('070: portions changed in the sheet after a tap are the ones that come back', async ({
  page,
}) => {
  await open(page, '?step=assign');
  await brush(page, /บี/);
  await dish(page).click();
  await button(page, 'แบ่งสัดส่วน ปลา').click();
  for (let i = 0; i < 3; i++) await inSheet(page, 'เพิ่มส่วนของ บี').click();
  await inSheet(page, 'เสร็จ').click();
  await expect.poll(() => shares(page)).toEqual({ me: 1, a: 1, b: 3 });
  await dish(page).click();
  await dish(page).click();
  await expect.poll(() => shares(page)).toEqual({ me: 1, a: 1, b: 3 });
});

test('BUG-073: a person taken off the bill and added again starts with one portion', async ({
  page,
}) => {
  await open(page, '?step=assign', [bill({ settled: {} })]);
  await brush(page, /บี/);
  await dish(page).click();
  await button(page, 'คน').click();
  await inSheet(page, 'บี').click();
  await expect.poll(async () => (await saved(page)).people.length).toBe(2);
  await inSheet(page, 'บี').click();
  await inSheet(page, 'เสร็จ').click();
  await brush(page, /บี/);
  await dish(page).click();
  await expect.poll(async () => (await shares(page)).b).toBe(1);
});

test('070: off, the page is loaded again, on: the portion is 2 again or the screen shows it', async ({
  page,
}) => {
  await open(page, '?step=assign');
  await brush(page, /บี/);
  await dish(page).click();
  await expect.poll(() => shares(page)).toEqual({ me: 1, a: 1 });
  await page.reload();
  await brush(page, /บี/);
  await dish(page).click();
  await expect.poll(async () => (await shares(page)).b).toBeGreaterThan(0);
  await expect(dish(page)).toContainText((await shares(page)).b === 2 ? 'บี 2' : '133.34');
});

for (const lang of ['th', 'en'] as const)
  for (const width of [320, 375])
    test(`071: messages with a long name and "not saved" fit ${width} px at 200% (${lang})`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, 'phone layout');
      await page.setViewportSize({ width, height: 740 });
      await seed(page, [], lang);
      const LONG = 'Wwwwwwwwwwwwwwwwwwww';
      const people = bill().people.map((p) => (p.id === 'a' ? { ...p, name: LONG } : p));
      await open(page, '?step=assign', [bill({ people })]);
      await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      const fits = async (what: string) => {
        const toast = page.getByTestId('toast');
        await expect(toast).toBeVisible();
        const out = await toast.evaluate((el) =>
          [el, ...Array.from(el.querySelectorAll('*'))]
            .map((e) => e.getBoundingClientRect())
            .filter((b) => b.width && (b.left < -1 || b.right > innerWidth + 1 || b.top < -1))
            .map((b) => [b.left, b.right, b.top]),
        );
        const shots = process.env.SHOTS;
        if (shots) await page.screenshot({ path: `${shots}/${what}-${width}-${lang}.png` });
        expect(out, what).toEqual([]);
      };
      await button(page, lang === 'th' ? 'คน' : 'People').click();
      await inSheet(page, LONG).click();
      await inSheet(page, lang === 'th' ? 'เอาออก' : 'Take off').click();
      await fits('removed');
      await page.getByTestId('toast').getByRole('button').first().click();
      await button(page, lang === 'th' ? 'หารเท่ากันทุกคน' : 'Split equally').click();
      await fits('split');
      await fill(page);
      await dish(page, 1).click();
      await expect(page.getByTestId('toast')).toContainText(
        lang === 'th' ? 'บันทึกไม่ได้' : 'Not saved',
      );
      await fits('full');
    });

for (const [width, height, count] of [
  [360, 640, 2],
  [375, 812, 4],
] as const)
  test(`BUG-074: a message does not cover the names and their amounts (${width}x${height})`, async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'phone layout');
    await page.setViewportSize({ width, height });
    const items = Array.from({ length: count }, (_, i) => ({
      id: `i${i}`,
      name: `จาน ${i}`,
      unitPriceSatang: 10000,
      qty: 1,
      shares: { a: 1 },
    }));
    await open(page, '?step=assign', [bill({ items, settled: {} })]);
    await button(page, 'หารเท่ากันทุกคน').click();
    await page.waitForTimeout(700);
    const toast = (await page.getByTestId('toast').boundingBox())!;
    const tray = (await page.getByRole('group', { name: 'กำลังแจกให้' }).boundingBox())!;
    expect(toast.y >= tray.y + tray.height || toast.y + toast.height <= tray.y).toBe(true);
    expect(toast.y).toBeGreaterThanOrEqual(0);
  });
