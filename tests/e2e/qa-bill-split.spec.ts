/**
 * QA, OMX-079/080/082: every PO case (C01–C10) typed in key by key as a user would, then the same
 * amounts checked on each screen: items, who ate what, payer, summary, shared text, bill list.
 * Made-up data only (docs/agile/briefs/bill-split-cases.json).
 */
import { readFileSync } from 'node:fs';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { setup } from './helpers';

interface Item {
  name: string;
  unitPriceSatang: number;
  qty: number;
  shares: Record<string, number>;
  discountSatang?: number;
  discountBp?: number;
}
interface Input {
  people: string[];
  paidBy: string;
  items: Item[];
  personalDiscountsSatang?: Record<string, number>;
  billDiscounts?: ({ satang: number } | { percentBp: number })[];
  serviceChargeBp?: number;
  serviceChargeBase?: string;
  vatMode?: 'excluded' | 'included' | 'none';
  roundingSatang?: number;
  printedTotalSatang?: number;
}
interface Expected {
  totalSatang: number;
  shares: Record<string, { totalSatang: number }>;
}
interface Case {
  id: string;
  input: Input;
  expected: Expected;
}

const file = JSON.parse(readFileSync('docs/agile/briefs/bill-split-cases.json', 'utf8')) as {
  cases: (Case & { bills?: Input[]; expected: Expected & { bills?: Expected[] } })[];
};
const cases: Case[] = file.cases
  .flatMap((c) =>
    c.bills
      ? c.bills.map((input, i) => ({
          id: `${c.id}.${i + 1}`,
          input,
          expected: c.expected.bills![i]!,
        }))
      : [c],
  )
  .filter((c) => c.expected.shares);

const ME = 'ฉัน';
const typed = (satang: number) => String(satang / 100);
const shown = (satang: number) =>
  (satang < 0 ? '−' : '') +
  (Math.abs(satang) / 100).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const main = (page: Page) => page.locator('main');
const dialog = (page: Page) => page.getByRole('dialog');
const button = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const press = (target: Locator, touch: boolean) => (touch ? target.tap() : target.click());

async function type(page: Page, label: string, text: string, touch: boolean) {
  await press(main(page).getByLabel(label, { exact: true }), touch);
  await page.keyboard.type(text);
}

/** Everyone on the bill, in the order of the case; "me" is there from the start. */
async function choosePeople(page: Page, people: string[], touch: boolean) {
  for (const name of people.filter((p) => p !== ME)) {
    const known = dialog(page).getByRole('button', { name, exact: true });
    if (await known.count()) await press(known, touch);
    else {
      await press(dialog(page).getByLabel('เพิ่มชื่อใหม่'), touch);
      await page.keyboard.type(name);
      await page.keyboard.press('Enter');
    }
    await expect(known).toHaveAttribute('aria-pressed', 'true');
  }
  if (!people.includes(ME))
    await press(dialog(page).getByRole('button', { name: ME, exact: true }), touch);
  await press(dialog(page).getByRole('button', { name: 'เสร็จ' }), touch);
}

async function addDiscount(
  page: Page,
  touch: boolean,
  scope: string,
  target: string | null,
  value: { satang: number } | { percentBp: number },
) {
  await press(button(page, 'เพิ่มส่วนลด'), touch);
  await press(dialog(page).getByRole('button', { name: scope }), touch);
  if (target) await press(dialog(page).getByRole('button', { name: target, exact: true }), touch);
  if ('percentBp' in value)
    await press(dialog(page).getByRole('button', { name: 'เปอร์เซ็นต์' }), touch);
  await press(dialog(page).getByRole('textbox'), touch);
  await page.keyboard.type(typed('satang' in value ? value.satang : value.percentBp));
  await press(dialog(page).getByRole('button', { name: 'เพิ่มส่วนลด' }), touch);
  await expect(dialog(page)).toBeHidden();
}

async function enterItems(page: Page, input: Input, touch: boolean) {
  await page.goto('./#/bills/new');
  for (const [i, item] of input.items.entries()) {
    if (i) await press(button(page, 'เพิ่มรายการ'), touch);
    await type(page, 'ชื่อรายการ', item.name, touch);
    if (item.qty !== 1) await type(page, 'จำนวน', String(item.qty), touch);
    await type(page, 'ราคาต่อหน่วย (บาท)', typed(item.unitPriceSatang), touch);
  }
  for (const item of input.items) {
    if (item.discountSatang)
      await addDiscount(page, touch, 'บางรายการ', item.name, { satang: item.discountSatang });
    if (item.discountBp)
      await addDiscount(page, touch, 'บางรายการ', item.name, { percentBp: item.discountBp });
  }
  const coupons = Object.entries(input.personalDiscountsSatang ?? {});
  if (coupons.length) {
    await press(button(page, 'เพิ่มส่วนลด'), touch);
    await press(dialog(page).getByRole('button', { name: 'ของคนเดียว' }), touch);
    await press(dialog(page).getByRole('button', { name: 'คน', exact: true }), touch);
    await choosePeople(page, input.people, touch);
    for (const [name, satang] of coupons)
      await addDiscount(page, touch, 'ของคนเดียว', name, { satang });
  }
  for (const d of input.billDiscounts ?? []) await addDiscount(page, touch, 'ทั้งบิล', null, d);
  if (input.serviceChargeBp) {
    await press(main(page).getByRole('switch', { name: 'ค่าบริการ' }), touch);
    if (input.serviceChargeBp !== 1000)
      await type(page, 'อัตรา %', typed(input.serviceChargeBp), touch);
    if (input.serviceChargeBase === 'beforeDiscount')
      await press(button(page, 'คิดก่อนส่วนลด'), touch);
  }
  const vat = { excluded: 'บวกเพิ่ม', included: 'รวมในราคาแล้ว', none: 'ไม่มี' };
  await press(button(page, vat[input.vatMode ?? 'excluded']), touch);
  if (input.roundingSatang)
    await type(
      page,
      'เศษที่ร้านปัด (+/−)',
      (input.roundingSatang < 0 ? '-' : '') + typed(Math.abs(input.roundingSatang)),
      touch,
    );
  if (input.printedTotalSatang)
    await type(page, 'ยอดสุทธิในบิล', typed(input.printedTotalSatang), touch);
}

async function giveOut(page: Page, input: Input, touch: boolean) {
  await press(button(page, 'ไปแจกรายการ'), touch);
  if (!input.personalDiscountsSatang) await choosePeople(page, input.people, touch);
  const tray = page.getByRole('group', { name: 'กำลังแจกให้' }).getByRole('button');
  const dishes = page.getByTestId('bill-dish');
  for (const [i, person] of input.people.entries()) {
    await press(tray.nth(i + 1), touch);
    for (const [k, item] of input.items.entries())
      if (item.shares[person]) await press(dishes.nth(k).getByRole('button').first(), touch);
  }
  for (const item of input.items) {
    if (Object.values(item.shares).every((w) => w === 1)) continue;
    await press(button(page, `แบ่งสัดส่วน ${item.name}`), touch);
    for (const [name, weight] of Object.entries(item.shares))
      for (let w = 1; w < weight; w++)
        await press(
          dialog(page).getByRole('button', { name: `เพิ่มส่วนของ ${name}`, exact: true }),
          touch,
        );
    await press(dialog(page).getByRole('button', { name: 'เสร็จ' }), touch);
  }
}

/** The whole bill from the empty form to the list, checking each screen on the way. */
async function runCase(page: Page, { input, expected }: Case, touch: boolean) {
  const share = (name: string) => expected.shares[name]!.totalSatang;
  const total = shown(expected.totalSatang);
  await enterItems(page, input, touch);
  await expect(page.getByTestId('bill-computed')).toHaveText(total);

  await giveOut(page, input, touch);
  const tray = page.getByRole('group', { name: 'กำลังแจกให้' }).getByRole('button');
  await expect(tray).toHaveCount(input.people.length + 1);
  await expect(tray.first()).toContainText(total);
  for (const [i, name] of input.people.entries())
    await expect(tray.nth(i + 1)).toHaveText(new RegExp(`${name}${shown(share(name))}$`));

  await press(button(page, 'ต่อไป เลือกคนจ่าย'), touch);
  const payers = page.getByRole('group', { name: 'ใครจ่ายบิล' });
  await press(payers.getByRole('button', { name: input.paidBy, exact: true }), touch);
  const mine = input.people.includes(ME) ? share(ME) : 0;
  const toGet = input.paidBy === ME ? expected.totalSatang - mine : 0;
  const toPay = input.paidBy === ME ? 0 : mine;
  await expect(page.getByTestId('bill-my-share')).toHaveText(shown(mine));

  await press(button(page, 'ไปหน้าสรุป'), touch);
  const rows = page.getByTestId('summary-person');
  await expect(rows).toHaveCount(input.people.length);
  await expect(main(page)).toContainText(`รวมทุกคน ${total} เท่ากับบิล`);
  for (const [i, name] of input.people.entries()) {
    const row = rows.nth(i);
    await expect(row.getByRole('button').first()).toContainText(name);
    await expect(row.getByRole('button').first()).toContainText(shown(share(name)));
    // Where the amount comes from: the lines must add up to it.
    await press(row.getByRole('button').first(), touch);
    const lines = (await row.locator('dl > div').allInnerTexts()).map((l) => l.split('\n'));
    const satang = (l: string[]) =>
      Math.round(Number(l.at(-1)!.replace(/,/g, '').replace('−', '-')) * 100);
    const food = lines.findIndex((l) => l[0] === 'ค่าอาหาร');
    const sum = lines.findIndex((l) => l[0] === 'รวม');
    const add = (from: number, to: number) =>
      lines.slice(from, to).reduce((n, l) => n + satang(l), 0);
    expect(add(0, food), `${name}: dishes`).toBe(satang(lines[food]!));
    expect(add(food, sum), `${name}: charges`).toBe(share(name));
    expect(satang(lines[sum]!)).toBe(share(name));
  }

  await press(button(page, 'คัดลอกข้อความ'), touch);
  const text = await page.evaluate(() => (window as unknown as { copied: string }).copied);
  const debts = input.people.filter((p) => p !== input.paidBy && share(p));
  expect(text.split('\n')).toEqual([
    'บิลไม่มีชื่อ',
    `ยอดบิล ${total} บาท ${input.paidBy}จ่ายไปแล้ว`,
    '',
    ...input.people.map((p) => `${p} ${shown(share(p))}`),
    '',
    ...(debts.length
      ? ['โอนคืน', ...debts.map((p) => `${p} → ${input.paidBy} ${shown(share(p))} บาท`)]
      : ['จ่ายคืนครบแล้ว']),
  ]);

  await press(button(page, 'ย้อนกลับ'), touch);
  await expect(page.getByTestId('bills-to-get')).toHaveText(shown(toGet));
  await expect(page.getByTestId('bills-to-pay')).toHaveText(shown(toPay));
  await expect(page.getByTestId('bill-row')).toContainText(total);
}

test.beforeEach(async ({ page }) => {
  await setup(page);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          (window as unknown as { copied: string }).copied = text;
        },
      },
    });
  });
});

for (const c of cases)
  test(`${c.id}: the same amounts on every screen`, async ({ page, hasTouch }) =>
    runCase(page, c, !!hasTouch));

test('C09: 0.50 off the printed total cannot go on', async ({ page, hasTouch }) => {
  await enterItems(page, file.cases.find((c) => c.id === 'C09')!.input, !!hasTouch);
  await expect(main(page).getByText('ต่าง 0.50', { exact: false })).toBeVisible();
  await expect(button(page, 'ไปแจกรายการ')).toHaveAttribute('aria-disabled', 'true');
});

test('C10: a dish nobody took cannot go on', async ({ page, hasTouch }) => {
  const { input } = file.cases.find((c) => c.id === 'C10')!;
  await enterItems(page, input, !!hasTouch);
  await giveOut(page, input, !!hasTouch);
  await expect(main(page).getByText('ยังไม่มีคนรับ 1 รายการ 15.00')).toBeVisible();
  await expect(button(page, 'ต่อไป เลือกคนจ่าย')).toHaveCount(0);
});

/** 300.00 shared by me, เอ and บี; I paid and เอ has given 100.00 back. */
const confirmed = {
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
  items: [{ id: 'i', name: 'ปลา', unitPriceSatang: 30000, qty: 1, shares: { me: 1, a: 1, b: 1 } }],
  charges: { vatMode: 'none' },
  settled: { a: { satang: 10000, at: '2026-11-10T03:00:00.000Z' } },
  createdAt: '2026-11-10T03:00:00.000Z',
  updatedAt: '2026-11-10T03:00:00.000Z',
};
const openBill = async (page: Page, path: string) => {
  await page.goto('./#/');
  await page.evaluate(
    (bill) =>
      localStorage.setItem('spendy.bills.v1', JSON.stringify({ version: 1, bills: [bill] })),
    confirmed,
  );
  await page.goto(`./#/bills/x${path}`);
  await page.reload();
};
const settled = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('spendy.bills.v1')!).bills[0].settled as object,
  );

test('looking through a confirmed bill and going back changes nothing', async ({ page }) => {
  await openBill(page, '/summary');
  await button(page, 'แก้บิล').click();
  await page.getByTestId('bill-item').getByRole('button').first().click();
  await button(page, 'ไปแจกรายการ').click();
  await button(page, 'ย้อนกลับ').click();
  await page.goto('./#/bills');
  await expect(page.getByTestId('bills-to-get')).toHaveText('100.00');
});

test('BUG-063: typing the same price again keeps the money owed', async ({ page }) => {
  await openBill(page, '?step=items');
  await page.getByTestId('bill-item').getByRole('button').first().click();
  await type(page, 'ราคาต่อหน่วย (บาท)', '300', false);
  await expect(page.getByTestId('bill-computed')).toHaveText('300.00');
  await page.goto('./#/bills');
  await expect(page.getByTestId('bills-to-get')).toHaveText('100.00', { timeout: 2000 });
});

test('BUG-063: another price changes the money owed at once', async ({ page }) => {
  await openBill(page, '?step=items');
  await page.getByTestId('bill-item').getByRole('button').first().click();
  await type(page, 'ราคาต่อหน่วย (บาท)', '330', false);
  await button(page, 'ย้อนกลับ').click();
  // 110.00 each: เอ, who gave 100.00, owes 10.00 more and บี owes it all.
  await expect(page.getByTestId('to-get')).toHaveText('120.00');
  await expect(main(page)).toContainText('ต้องจ่ายเพิ่ม 10.00');
  await button(page, 'ย้อนกลับ').click();
  await expect(page.getByTestId('bills-to-get')).toHaveText('120.00');
  await expect(page.getByTestId('bills-unfinished')).toHaveCount(0);
});

test('BUG-063: an unfinished edit is announced on the list and leads back to it', async ({
  page,
}) => {
  await openBill(page, '?step=items');
  await type(page, 'ยอดสุทธิในบิล', '310', false);
  await button(page, 'ย้อนกลับ').click();
  const notice = page.getByTestId('bills-unfinished');
  await expect(notice).toContainText('มี 1 บิลที่แก้ค้าง ยังไม่นับในยอดนี้');
  await expect(main(page)).not.toContainText('ไม่มีค้าง');
  await expect(page.getByTestId('bills-to-get')).toHaveText('0.00');
  await notice.click();
  await type(page, 'ยอดสุทธิในบิล', '300', false);
  // Confirmed again without going through every step, and still on the page being edited.
  await expect(main(page).getByText('ตรงกับยอดในบิล')).toBeVisible();
  await expect(main(page).getByLabel('ยอดสุทธิในบิล')).toBeFocused();
  await page.goto('./#/bills');
  await expect(page.getByTestId('bills-to-get')).toHaveText('100.00');
  await expect(notice).toHaveCount(0);
});

test('BUG-063: a draft that was never confirmed gets no warning', async ({ page }) => {
  await page.goto('./#/bills/new');
  await type(page, 'ราคาต่อหน่วย (บาท)', '50', false);
  await button(page, 'ย้อนกลับ').click();
  await expect(page.getByTestId('bill-row')).toContainText('ร่าง');
  await expect(page.getByTestId('bills-unfinished')).toHaveCount(0);
  await expect(main(page)).toContainText('ไม่มีค้าง');
});

test('BUG-064: one tap must not erase what a person has paid back', async ({ page }) => {
  await openBill(page, '?step=assign');
  await button(page, 'คน').click();
  await dialog(page).first().getByRole('button', { name: 'เอ', exact: true }).click();
  await page.waitForTimeout(300);
  expect(await settled(page)).toHaveProperty('a');
});

test('BUG-064: taking a person out says what is lost, and undo brings it all back', async ({
  page,
}) => {
  await openBill(page, '?step=assign');
  // Two portions and a coupon for เอ, on top of the 100.00 already paid back.
  await page.evaluate(() => {
    const file = JSON.parse(localStorage.getItem('spendy.bills.v1')!);
    file.bills[0].items[0].shares.a = 2;
    file.bills[0].charges.personalDiscountsSatang = { a: 2000 };
    localStorage.setItem('spendy.bills.v1', JSON.stringify(file));
  });
  await page.reload();
  const saved = () =>
    page.evaluate(() => {
      const bill = JSON.parse(localStorage.getItem('spendy.bills.v1')!).bills[0];
      return { ...bill, updatedAt: '' } as object;
    });
  const before = await saved();
  const ask = page.getByRole('dialog', { name: 'เอา เอ ออกจากบิลไหม' });
  const tapA = async () => {
    await button(page, 'คน').click();
    await dialog(page).first().getByRole('button', { name: 'เอ', exact: true }).click();
  };
  await tapA();
  for (const text of ['เครื่องหมายจ่ายแล้ว 100.00', 'ส่วนที่กิน 1 รายการ', 'คูปอง 20.00'])
    await expect(ask).toContainText(text);
  await ask.getByRole('button', { name: 'ไม่เอาออก' }).click();
  await expect(ask).toBeHidden();
  expect(await saved()).toEqual(before);
  await dialog(page).getByRole('button', { name: 'เสร็จ' }).click();

  await tapA();
  await ask.getByRole('button', { name: 'เอาออก', exact: true }).click();
  await expect(dialog(page)).toHaveCount(0);
  expect(await settled(page)).toEqual({});
  await page.getByTestId('toast').getByRole('button', { name: 'เลิกทำ' }).click();
  await expect.poll(saved).toEqual(before);
});

test('BUG-064: a person with nothing on the bill leaves without a question', async ({ page }) => {
  await openBill(page, '?step=assign');
  await button(page, 'คน').click();
  await dialog(page).getByLabel('เพิ่มชื่อใหม่').fill('ซี');
  await page.keyboard.press('Enter');
  const name = dialog(page).getByRole('button', { name: 'ซี', exact: true });
  await expect(name).toHaveAttribute('aria-pressed', 'true');
  await name.click();
  await expect(name).toHaveAttribute('aria-pressed', 'false');
  await expect(dialog(page)).toHaveCount(1);
});

test('BUG-065: an open editor keeps a payment marked in another tab', async ({ page, context }) => {
  await openBill(page, '?step=items');
  await expect(page.getByTestId('bill-item')).toBeVisible();
  const other = await context.newPage();
  await other.goto('./#/bills/x/summary');
  await other.getByRole('button', { name: 'ได้รับเงินแล้ว (บี)' }).click();
  expect(await settled(page)).toHaveProperty('b');
  await main(page).getByLabel('ชื่อร้านหรือชื่อบิล').fill('ชื่อใหม่');
  expect(await settled(page)).toHaveProperty('b');
});

test('BUG-065: a bill deleted in another tab does not come back', async ({ page, context }) => {
  await openBill(page, '?step=items');
  await expect(page.getByTestId('bill-item')).toBeVisible();
  const other = await context.newPage();
  await other.goto('./#/bills/x/summary');
  await other.getByRole('button', { name: 'ลบบิล' }).click();
  await other.getByRole('dialog').getByRole('button', { name: 'ลบบิล' }).click();
  await expect(other.getByRole('heading', { name: 'ยังไม่มีบิล' })).toBeVisible();
  await expect(main(page).getByRole('heading', { name: 'ไม่พบบิลนี้' })).toBeVisible();
  const ids = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem('spendy.bills.v1')!).bills.length);
  expect(await ids()).toBe(0);
  // Undo in the other tab brings the bill back here too.
  await other.getByTestId('toast').getByRole('button', { name: 'เลิกทำ' }).click();
  await expect(main(page).getByLabel('ชื่อร้านหรือชื่อบิล')).toHaveValue('บิลสมมติ');
});

test('BUG-066, 067: device back closes the sheet first, focus stays, and every step is reached', async ({
  page,
}) => {
  const title = (name: string) => page.getByRole('heading', { level: 1, name });
  await page.goto('./#/bills');
  await button(page, 'เพิ่มบิลแรก').click();
  await type(page, 'ราคาต่อหน่วย (บาท)', '100', false);
  await button(page, 'ไปแจกรายการ').click();
  await dialog(page).getByLabel('เพิ่มชื่อใหม่').fill('เอ');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(dialog(page)).toHaveCount(0);
  await expect(button(page, 'คน')).toBeFocused();

  await button(page, 'คน').click();
  await expect(dialog(page)).toBeVisible();
  await page.goBack();
  await expect(dialog(page)).toHaveCount(0);
  await expect(title('ใครกินอะไร')).toBeVisible();
  await expect(button(page, 'คน')).toBeFocused();

  await button(page, 'หารเท่ากันทุกคน').click();
  await button(page, 'ต่อไป เลือกคนจ่าย').click();
  await page.getByRole('group', { name: 'ใครจ่ายบิล' }).getByRole('button').first().click();
  await button(page, 'ไปหน้าสรุป').click();
  for (const name of ['ใครจ่ายเท่าไร', 'ใครจ่ายบิล', 'ใครกินอะไร', 'ใส่รายการในบิล', 'หารบิล']) {
    await expect(title(name)).toBeVisible();
    if (name !== 'หารบิล') await page.goBack();
  }
});
