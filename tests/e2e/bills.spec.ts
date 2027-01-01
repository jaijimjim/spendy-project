/** OMX-079 and OMX-080: enter a bill by hand, share it out, choose who paid. Made-up data only. */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { setup } from './helpers';

const main = (page: Page) => page.locator('main');
const button = (page: Page, name: string) => main(page).getByRole('button', { name, exact: true });
const dialog = (page: Page) => page.getByRole('dialog');
const computed = (page: Page) => page.getByTestId('bill-computed');
const dish = (page: Page, i: number) => page.getByTestId('bill-dish').nth(i);
const tray = (page: Page) => page.getByRole('group', { name: 'กำลังแจกให้' });

/** Types key by key, as a person does (BUG-046). */
async function typeIn(page: Page, label: string, text: string) {
  await main(page).getByLabel(label, { exact: true }).click();
  await page.keyboard.type(text);
}
async function addItems(page: Page, items: [string, string, string][]) {
  for (const [i, [name, qty, price]] of items.entries()) {
    if (i) await button(page, 'เพิ่มรายการ').click();
    await typeIn(page, 'ชื่อรายการ', name);
    if (qty !== '1') await typeIn(page, 'จำนวน', qty);
    await typeIn(page, 'ราคาต่อหน่วย (บาท)', price);
  }
}
async function newBill(page: Page, items: [string, string, string][]) {
  await page.goto('./#/bills/new');
  await expect(page.getByLabel('ชื่อร้านหรือชื่อบิล')).toBeVisible();
  await addItems(page, items);
}
async function addPeople(page: Page, names: string[]) {
  for (const name of names) {
    await dialog(page).getByLabel('เพิ่มชื่อใหม่').fill(name);
    await dialog(page).getByRole('button', { name: 'เพิ่ม', exact: true }).click();
    await expect(dialog(page).getByRole('button', { name, exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  }
  await dialog(page).getByRole('button', { name: 'เสร็จ' }).click();
}
/** One item shared by me, เอ and บี, ready to be given out. */
async function toAssign(page: Page, items: [string, string, string][], names = ['เอ', 'บี']) {
  await newBill(page, items);
  await button(page, 'ไปแจกรายการ').click();
  await addPeople(page, names);
}

test.beforeEach(async ({ page }) => setup(page));

test('five tabs lead to an empty bill list, then to a new bill', async ({ page }) => {
  await page.goto('./#/');
  await page.getByRole('link', { name: 'หารบิล' }).click();
  await expect(page.getByRole('heading', { name: 'ยังไม่มีบิล' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'หารบิล' })).toBeFocused();
  await button(page, 'เพิ่มบิลแรก').click();
  await expect(page.getByRole('heading', { level: 1, name: 'ใส่รายการในบิล' })).toBeVisible();
  // Nothing typed: no empty draft is left behind.
  await button(page, 'ย้อนกลับ').click();
  await expect(page.getByRole('heading', { name: 'ยังไม่มีบิล' })).toBeVisible();
});

test('079 AC2: items, service charge and VAT give 835.67', async ({ page }) => {
  await newBill(page, [
    ['ผัดผัก', '1', '80'],
    ['ต้มยำ', '1', '220'],
    ['ปลาทอด', '1', '350'],
    ['ข้าว', '3', '20'],
  ]);
  await main(page).getByRole('switch', { name: 'ค่าบริการ' }).click();
  await button(page, 'บวกเพิ่ม').click();
  await expect(computed(page)).toHaveText('835.67');
});

test('079 AC1: every kind of discount and charge changes the total', async ({ page }) => {
  await newBill(page, [
    ['ต้มยำ', '1', '200'],
    ['ข้าว', '1', '100'],
  ]);
  const discount = async (scope: string, target: string | null, unit: string | null, v: string) => {
    await button(page, 'เพิ่มส่วนลด').click();
    await dialog(page).getByRole('button', { name: scope }).click();
    if (target) await dialog(page).getByRole('button', { name: target }).click();
    if (unit) await dialog(page).getByRole('button', { name: unit, exact: true }).click();
    await dialog(page).getByRole('textbox').pressSequentially(v);
    await dialog(page).getByRole('button', { name: 'เพิ่มส่วนลด' }).click();
    await expect(dialog(page)).toBeHidden();
  };
  await discount('บางรายการ', 'ต้มยำ', 'เปอร์เซ็นต์', '10'); // 300 - 20 = 280
  await expect(computed(page)).toHaveText('280.00');
  await discount('ของคนเดียว', 'ฉัน', null, '30'); // 250
  await expect(computed(page)).toHaveText('250.00');
  await discount('ทั้งบิล', null, null, '50'); // 200
  await discount('ทั้งบิล', null, 'เปอร์เซ็นต์', '10'); // 180
  await expect(computed(page)).toHaveText('180.00');
  await main(page).getByRole('switch', { name: 'ค่าบริการ' }).click();
  await expect(computed(page)).toHaveText('198.00');
  await button(page, 'คิดก่อนส่วนลด').click(); // 10% of 300
  await expect(computed(page)).toHaveText('210.00');
  await typeIn(page, 'อัตรา %', '5'); // 15
  await expect(computed(page)).toHaveText('195.00');
  await button(page, 'บวกเพิ่ม').click();
  await expect(computed(page)).toHaveText('208.65');
  await button(page, 'รวมในราคาแล้ว').click();
  await expect(computed(page)).toHaveText('195.00');
  // The +/− button: phone number pads have no minus.
  await button(page, 'สลับบวกหรือลบ').click();
  await page.keyboard.type('0.25');
  await expect(computed(page)).toHaveText('194.75');
  await button(page, 'ลบส่วนลดทั้งบิล').click();
  await expect(computed(page)).toHaveText('239.75');
});

test('079 AC3: a difference of 0.50 blocks until it is entered as rounding', async ({ page }) => {
  await newBill(page, [['อาหาร', '1', '550']]);
  await button(page, 'บวกเพิ่ม').click();
  await typeIn(page, 'ยอดสุทธิในบิล', '589');
  await expect(main(page).getByText(/ต่าง 0\.50/)).toBeVisible();
  await expect(button(page, 'ไปแจกรายการ')).toHaveAttribute('aria-disabled', 'true');
  await button(page, 'ใส่เป็นเศษปัด').click();
  await expect(main(page).getByLabel('เศษที่ร้านปัด (+/−)')).toHaveValue('0.50');
  await expect(main(page).getByText('ตรงกับยอดในบิล')).toBeVisible();
  await expect(button(page, 'ไปแจกรายการ')).not.toHaveAttribute('aria-disabled', 'true');
});

test('typing digit by digit keeps every digit, and a bad number blocks (BUG-046)', async ({
  page,
}) => {
  await newBill(page, [['อาหาร', '1', '1234.56']]);
  const price = main(page).getByLabel('ราคาต่อหน่วย (บาท)');
  await expect(price).toHaveValue('1234.56');
  await expect(computed(page)).toHaveText('1,234.56');
  await price.blur();
  await expect(price).toHaveValue('1,234.56');
  // Going back in replaces the number; correcting the end keeps the rest.
  await price.click();
  await page.keyboard.press('End');
  await page.keyboard.press('Backspace');
  await page.keyboard.type('9');
  await expect(price).toHaveValue('1234.59');
  await typeIn(page, 'จำนวน', '12');
  await expect(main(page).getByLabel('จำนวน', { exact: true })).toHaveValue('12');
  await expect(computed(page)).toHaveText('14,815.08');
  await price.fill('12a');
  await expect(price).toHaveAttribute('aria-invalid', 'true');
  await expect(button(page, 'ไปแจกรายการ')).toHaveAttribute('aria-disabled', 'true');
  await price.fill('');
  await expect(main(page).getByText(/ยังไม่ได้ใส่ราคา 1 รายการ/)).toBeVisible();
});

test('079 AC4: a refresh keeps the draft, outside omx.v1', async ({ page }) => {
  await toAssign(page, [['ต้มยำ', '2', '110']]);
  await dish(page, 0).getByRole('button').first().click();
  await page.reload();
  await expect(tray(page).getByRole('button', { name: /^เอ/ })).toBeVisible();
  await expect(dish(page, 0).getByRole('button').first()).toHaveAttribute('aria-pressed', 'true');
  await button(page, 'ย้อนกลับ').click();
  await expect(page.getByTestId('bill-item')).toContainText('ต้มยำ');
  await expect(computed(page)).toHaveText('220.00');
  const stored = await page.evaluate(() => ({ ...localStorage }));
  expect(stored['omx.v1'] ?? '').not.toContain('ต้มยำ');
  expect(Object.values(stored).join()).toContain('ต้มยำ');
});

test('080 AC1: names used before are offered on the next bill', async ({ page }) => {
  await toAssign(page, [['ข้าว', '1', '50']]);
  await page.goto('./#/bills');
  await button(page, 'เพิ่มบิล').click();
  await addItems(page, [['น้ำ', '1', '20']]);
  await button(page, 'ไปแจกรายการ').click();
  const name = dialog(page).getByRole('button', { name: 'เอ', exact: true });
  await expect(name).toHaveAttribute('aria-pressed', 'false');
  await name.click();
  await expect(name).toHaveAttribute('aria-pressed', 'true');
  // The same name twice on one bill would be impossible to tell apart.
  await dialog(page).getByLabel('เพิ่มชื่อใหม่').fill('เอ');
  await dialog(page).getByRole('button', { name: 'เพิ่ม', exact: true }).click();
  await expect(dialog(page).getByText('มีชื่อนี้ในบิลแล้ว')).toBeVisible();
});

test('080 AC2: tap to share evenly, or set 2 : 1 : 1', async ({ page }) => {
  await toAssign(page, [['ปลา', '1', '599']]);
  for (const i of [1, 2, 3]) {
    await tray(page).getByRole('button').nth(i).click();
    await dish(page, 0).getByRole('button').first().click();
  }
  await expect(dish(page, 0)).toContainText('ทุกคน คนละ 199.67');
  await button(page, 'แบ่งสัดส่วน ปลา').click();
  await dialog(page).getByRole('button', { name: 'เพิ่มส่วนของ ฉัน' }).click();
  await dialog(page).getByRole('button', { name: 'เสร็จ' }).click();
  await expect(dish(page, 0)).toContainText('ฉัน 2 : เอ 1 : บี 1');
  await expect(tray(page).getByRole('button').nth(1)).toContainText('299.50');
  await expect(tray(page).getByRole('button').nth(2)).toContainText('149.75');
});

test('080 AC3 and AC5: split equally, choose a payer, see the summary', async ({ page }) => {
  await toAssign(page, [['อาหาร', '1', '100']]);
  await button(page, 'หารเท่ากันทุกคน').click();
  await button(page, 'ต่อไป เลือกคนจ่าย').click();
  await expect(page.getByRole('heading', { level: 1, name: 'ใครจ่ายบิล' })).toBeFocused();
  await expect(button(page, 'ไปหน้าสรุป')).toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('group', { name: 'ใครจ่ายบิล' }).getByRole('button').first().click();
  await expect(main(page).getByText(/ยังไม่บันทึกบิลนี้เข้ารายจ่าย/)).toBeVisible();
  await button(page, 'ไปหน้าสรุป').click();
  await expect(page.getByTestId('summary-person')).toContainText([/33\.34/, /33\.33/, /33\.33/]);
  await button(page, 'ย้อนกลับ').click();
  await expect(page.getByTestId('bills-to-get')).toHaveText('66.66');
});

test('080 AC4: an item without a person blocks and is pointed at; a free one does not', async ({
  page,
}) => {
  await toAssign(page, [
    ['ข้าว', '1', '50'],
    ['น้ำแข็ง', '1', '0'],
    ['ไข่ดาว', '1', '15'],
  ]);
  await dish(page, 0).getByRole('button').first().click();
  await expect(main(page).getByText('ยังไม่มีคนรับ 1 รายการ 15.00')).toBeVisible();
  await expect(button(page, 'ต่อไป เลือกคนจ่าย')).toHaveCount(0);
  await expect(dish(page, 1)).toContainText('ของฟรี');
  await button(page, 'ไปรายการที่ยังไม่มีคนรับ').click();
  await expect(dish(page, 2).getByRole('button').first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(button(page, 'ต่อไป เลือกคนจ่าย')).toBeVisible();
});

test('drafts are marked; a deleted item and a deleted bill can be undone', async ({ page }) => {
  await newBill(page, [['ต้มยำ', '1', '220']]);
  await button(page, 'ลบรายการ').click();
  await expect(page.getByTestId('bill-item')).toHaveCount(0);
  await page.getByTestId('toast').getByRole('button', { name: 'เลิกทำ' }).click();
  await expect(computed(page)).toHaveText('220.00');
  await button(page, 'ลบบิล').click();
  await dialog(page).getByRole('button', { name: 'ลบบิล' }).click();
  await expect(page.getByRole('heading', { name: 'ยังไม่มีบิล' })).toBeVisible();
  await page.getByTestId('toast').getByRole('button', { name: 'เลิกทำ' }).click();
  await expect(page.getByTestId('bill-row')).toContainText('ร่าง');
});

test('whole flow: give out, summary, mark as paid, refresh, edit, change the payer', async ({
  page,
}) => {
  const edit = async (price: string) => {
    await page.getByTestId('bill-row').click();
    await button(page, 'แก้บิล').click();
    await page.getByTestId('bill-item').getByRole('button').first().click();
    await typeIn(page, 'ราคาต่อหน่วย (บาท)', price);
    await button(page, 'ไปแจกรายการ').click();
    await button(page, 'ต่อไป เลือกคนจ่าย').click();
  };
  const list = async (toGet: string, toPay: string) => {
    await button(page, 'ย้อนกลับ').click();
    await expect(page.getByTestId('bills-to-get')).toHaveText(toGet);
    await expect(page.getByTestId('bills-to-pay')).toHaveText(toPay);
  };
  const payers = page.getByRole('group', { name: 'ใครจ่ายบิล' }).getByRole('button');

  await toAssign(page, [['ปลา', '1', '300']]);
  await button(page, 'หารเท่ากันทุกคน').click();
  await button(page, 'ต่อไป เลือกคนจ่าย').click();
  await payers.first().click();
  await button(page, 'ไปหน้าสรุป').click();
  await expect(page.getByTestId('to-get')).toHaveText('200.00');
  await main(page).getByRole('button', { name: 'ได้รับเงินแล้ว (เอ)' }).click();
  await expect(page.getByTestId('to-get')).toHaveText('100.00');
  await page.reload();
  await expect(page.getByTestId('to-get')).toHaveText('100.00');
  await list('100.00', '0.00');

  // 110.00 each now: เอ, who gave 100.00, owes 10.00 more.
  await edit('330');
  await button(page, 'ไปหน้าสรุป').click();
  await expect(page.getByTestId('to-get')).toHaveText('120.00');
  await list('120.00', '0.00');

  // 80.00 each: 20.00 goes back to เอ, บี still owes 80.00.
  await edit('240');
  await button(page, 'ไปหน้าสรุป').click();
  await expect(page.getByTestId('to-get')).toHaveText('80.00');
  await list('80.00', '20.00');
  await expect(page.getByTestId('bill-row')).toContainText('รอรับคืน 80.00');
  await expect(page.getByTestId('bill-row')).toContainText('ต้องจ่าย 20.00');

  // Another payer: the marks were payments to the old one.
  await edit('240');
  await payers.nth(2).click();
  await expect(dialog(page)).toContainText('เครื่องหมายจ่ายแล้วของ เอ จะถูกล้าง');
  await dialog(page).getByRole('button', { name: 'ไม่เปลี่ยน' }).click();
  await expect(payers.first()).toHaveAttribute('aria-pressed', 'true');
  await payers.nth(2).click();
  await dialog(page).getByRole('button', { name: 'เปลี่ยนและล้างเครื่องหมาย' }).click();
  await expect(payers.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await button(page, 'ไปหน้าสรุป').click();
  await expect(page.getByTestId('to-pay')).toHaveText('80.00');
  await expect(main(page).getByText(/จ่ายแล้ว \d/)).toHaveCount(0);
  await list('0.00', '80.00');
});

test('BUG-068: a full device is told at once, also from an open sheet, and saved later', async ({
  page,
}) => {
  await toAssign(page, [['ปลา', '1', '300']]);
  const block = (full: boolean) =>
    page.evaluate((on) => {
      const w = window as unknown as { realSetItem?: Storage['setItem'] };
      w.realSetItem ??= Storage.prototype.setItem;
      Storage.prototype.setItem = on
        ? () => {
            throw new Error('QuotaExceededError');
          }
        : w.realSetItem;
    }, full);
  await block(true);
  await button(page, 'แบ่งสัดส่วน ปลา').click();
  await dialog(page).getByRole('button', { name: 'เพิ่มส่วนของ เอ' }).click();
  await expect(dialog(page)).toHaveCount(0);
  await expect(page.getByTestId('toast')).toContainText('จึงบันทึกไม่ได้');
  await expect(page.getByTestId('toast')).toBeInViewport({ ratio: 1 });
  await expect(dish(page, 0)).toContainText('เอ');
  await block(false);
  await tray(page).getByRole('button').nth(3).click();
  await dish(page, 0).getByRole('button').first().click();
  await page.reload();
  await expect(dish(page, 0)).toContainText('คนละ 150.00');
});

test('BUG-068: a change that does not fit the bill is told and does not block the next one', async ({
  page,
}) => {
  await newBill(page, [['ปลา', '1', '300']]);
  for (const last of [false, true]) {
    await button(page, 'เพิ่มส่วนลด').click();
    await dialog(page).getByRole('button', { name: 'ของคนเดียว' }).click();
    await dialog(page).getByRole('button', { name: 'ฉัน', exact: true }).click();
    await dialog(page).getByRole('textbox').fill('99999999.99');
    await dialog(page).getByRole('button', { name: 'เพิ่มส่วนลด' }).click();
    await expect(page.getByTestId('toast')).toHaveCount(last ? 1 : 0);
  }
  await expect(page.getByTestId('toast')).toContainText('บิลกลับเป็นก่อนแก้');
  await main(page).getByLabel('ชื่อร้านหรือชื่อบิล').fill('ชื่อใหม่');
  await page.reload();
  await expect(main(page).getByLabel('ชื่อร้านหรือชื่อบิล')).toHaveValue('ชื่อใหม่');
});

for (const [width, scale] of [
  [320, 100],
  [320, 200],
  [412, 100],
] as const)
  for (const colorScheme of ['light', 'dark'] as const)
    test(`${width}px, ${scale}%, ${colorScheme}: fits, targets are 44px, no axe issues`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, 'phone sizes');
      await page.setViewportSize({ width, height: 700 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      const check = async (where: string) => {
        await page.evaluate((pct) => {
          document.documentElement.style.fontSize = `${pct}%`;
        }, scale);
        const found = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          small: Array.from(document.querySelectorAll('main button, dialog[open] button'))
            .filter(
              (e) => !e.closest('[role="group"][aria-label="ภาษา"]') && !e.closest('header span'),
            )
            .filter((e) => {
              const r = e.getBoundingClientRect();
              return r.width > 0 && (r.width < 43.5 || r.height < 43.5);
            })
            .map((e) => e.getAttribute('aria-label') ?? e.textContent),
        }));
        expect.soft(found, where).toEqual({ overflow: 0, small: [] });
        const axe = await new AxeBuilder({ page }).analyze();
        expect
          .soft(
            axe.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`),
            where,
          )
          .toEqual([]);
      };
      await page.goto('./#/bills');
      await button(page, 'เพิ่มบิลแรก').waitFor();
      await check('empty');
      await newBill(page, [
        ['ปลากะพงทอดน้ำปลา', '2', '320'],
        ['น้ำแข็ง', '1', '0'],
      ]);
      await main(page).getByRole('switch', { name: 'ค่าบริการ' }).click();
      await typeIn(page, 'ยอดสุทธิในบิล', '700');
      await check('items');
      await button(page, 'ใส่เป็นเศษปัด').click();
      await button(page, 'ไปแจกรายการ').click();
      await dialog(page).waitFor();
      await check('people sheet');
      await addPeople(page, ['เอ', 'ชื่อที่ค่อนข้างยาว']);
      await check('nobody yet');
      await button(page, 'หารเท่ากันทุกคน').click();
      await button(page, 'ต่อไป เลือกคนจ่าย').click();
      await page.getByRole('group', { name: 'ใครจ่ายบิล' }).getByRole('button').first().click();
      await check('payer');
      await button(page, 'ไปหน้าสรุป').click();
      await page.getByTestId('summary-person').first().waitFor();
      await check('summary');
      await page.goto('./#/bills');
      await page.getByTestId('bill-row').waitFor();
      await check('list');
    });
