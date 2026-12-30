/**
 * BUG-046 — editing a slip in Review, typed key by key. While the user types, the slip on screen
 * never changes and is never confirmed; only "ยอดตรง" confirms, and what is saved is the amount that
 * button showed. (`fill()` sets the whole value at once and hid this bug.) Synthetic text only.
 */
import { expect, test, type Page } from '@playwright/test';
import { makePng, setup, showSlip } from './helpers';

const slip = (amountLine: string, payee: string) =>
  `โอนเงินสำเร็จ\n13 พ.ย. 69 10:00 น.\nไปยัง\n${payee}\n${amountLine}`;
const FAKE = {
  'e1.png': slip('จำนวน: 13.00 บาท', 'GrabFood'),
  'e2.png': slip('จำนวน: 50.00 บาท', 'นาย ทดสอบ หนึ่ง'),
  'e3.png': slip('จำนวน:', 'นาย ทดสอบ สอง'),
  'e4.png': slip('จำนวน: 70.00 บาท', 'นาย ทดสอบ สาม'),
};
const LABEL = {
  th: { amount: 'จำนวนเงิน (บาท)', edit: /^(แก้ยอด|กรอกยอด)/ },
  en: { amount: 'Amount (THB)', edit: /^(Edit|Enter) amount/ },
};
type Lang = keyof typeof LABEL;

async function open(page: Page, lang: Lang, files: Record<string, string> = FAKE) {
  const n = Object.keys(files).length;
  await setup(page, { fakeOcr: files }, lang);
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(
    Object.keys(files).map((name, i) => ({
      name,
      mimeType: 'image/png',
      buffer: makePng(70 + i, 24),
    })),
  );
  await page.getByRole('button', { name: new RegExp(`(ตรวจรายการ|Review) \\(${n}`) }).click();
  await expect(page.getByTestId('review-card')).toHaveCount(n);
  return page.getByTestId('review-card');
}

const savedAmounts = (page: Page) =>
  page.evaluate(() =>
    (
      JSON.parse(localStorage.getItem('omx.v1') ?? '{"transactions":[]}') as {
        transactions: { amountSatang: number }[];
      }
    ).transactions.map((t) => t.amountSatang),
  );

/** Confirm button of slip `i`: in the footer on a phone, in the card on desktop. */
const confirmButton = (page: Page, i: number, isMobile: boolean) =>
  isMobile
    ? page.getByTestId('step-confirm')
    : page
        .getByTestId('review-card')
        .nth(i)
        .getByRole('button', { name: /^(ยอดตรง|Amount matches) —/ });

interface Case {
  slot: 'first' | 'middle' | 'no amount' | 'last';
  i: number;
  keys: string;
  shown: string;
  satang: number;
}
const CASES: Case[] = [
  { slot: 'first', i: 0, keys: '180', shown: '180.00', satang: 18000 },
  { slot: 'first', i: 0, keys: '1234.56', shown: '1,234.56', satang: 123456 },
  { slot: 'middle', i: 1, keys: '10', shown: '10.00', satang: 1000 },
  { slot: 'no amount', i: 2, keys: '12000', shown: '12,000.00', satang: 1200000 },
  { slot: 'last', i: 3, keys: '99.5', shown: '99.50', satang: 9950 },
];

for (const [width, height] of [
  [390, 844],
  [320, 640],
  [1280, 900],
] as const)
  for (const lang of ['th', 'en'] as const)
    for (const c of CASES)
      test(`BUG-046 — ${width}px ${lang}: ${c.slot} slip, type ${c.keys} → saves ${c.shown}`, async ({
        page,
        isMobile,
      }) => {
        test.skip(isMobile !== width < 1024, 'one layout per project');
        await page.setViewportSize({ width, height });
        const cards = await open(page, lang);
        // the first slip is edited exactly as Review opens it — without choosing it in the strip
        if (c.i > 0) await showSlip(page, c.i);
        const card = cards.nth(c.i);
        const verify = card.getByTestId('verify-amount');
        await card.getByRole('button', { name: LABEL[lang].edit }).click();
        const input = card.getByLabel(LABEL[lang].amount);
        await expect(input).toBeFocused();

        const stays = async (typed: string) => {
          await expect(input, `after "${typed}"`).toBeFocused();
          await expect(card, `after "${typed}"`).toBeVisible();
          await expect(verify, `after "${typed}"`).toHaveAttribute('data-decision', 'pending');
        };
        await page.keyboard.press('ControlOrMeta+A');
        await page.keyboard.press('Backspace');
        await expect(input).toHaveValue('');
        await stays('');
        for (let k = 1; k <= c.keys.length; k++) {
          await page.keyboard.press(c.keys[k - 1]!);
          await expect(input).toHaveValue(c.keys.slice(0, k));
          await stays(c.keys.slice(0, k));
        }

        await expect(card.getByTestId('verify-amount-value')).toContainText(c.shown);
        const confirm = confirmButton(page, c.i, isMobile);
        if (isMobile) await expect(confirm).toContainText(c.shown);
        await confirm.click();
        await expect(verify).toHaveAttribute('data-decision', 'confirmed');
        await showSlip(page, 'summary');
        await page.getByTestId('save-confirmed').click();
        await expect.poll(() => savedAmounts(page)).toEqual([c.satang]);
      });

test('BUG-046 — 13 → 180 by adding and deleting single characters', async ({ page }) => {
  const cards = await open(page, 'th');
  await cards.nth(0).getByRole('button', { name: LABEL.th.edit }).click();
  const input = cards.nth(0).getByLabel(LABEL.th.amount);
  await expect(input).toBeFocused();
  await page.keyboard.press('End');
  for (const key of ['Backspace', 'Backspace', 'Backspace', 'Backspace', '8', '0']) {
    await page.keyboard.press(key); // 13.00 → 1 → 180
    await expect(input).toBeFocused();
    await expect(cards.nth(0).getByTestId('verify-amount')).toHaveAttribute(
      'data-decision',
      'pending',
    );
  }
  await expect(input).toHaveValue('180');
});

test('BUG-046 — editing the other fields neither moves on nor confirms', async ({ page }) => {
  const cards = await open(page, 'th');
  const card = cards.nth(0);
  await card.getByRole('button', { name: LABEL.th.edit }).click();
  const pending = async () => {
    await expect(card).toBeVisible();
    await expect(card.getByTestId('verify-amount')).toHaveAttribute('data-decision', 'pending');
  };
  for (const field of ['payee', 'note']) {
    const input = card.locator(`[id$="-${field}"]`);
    await input.focus();
    await page.keyboard.press('ControlOrMeta+A');
    for (const key of 'abc') {
      await page.keyboard.press(key);
      await expect(input).toBeFocused();
      await pending();
    }
    await expect(input).toHaveValue('abc');
  }
  await card.locator('input[type=date]').fill('2026-11-12');
  await pending();
  await card.locator('input[type=time]').fill('09:30');
  await pending();
  await card.locator('[id$="-cat"]').click();
  await page.getByRole('dialog').getByRole('radio', { name: 'การเดินทาง' }).click();
  await pending();
});

test('BUG-046 — changing a confirmed amount asks for a new confirmation', async ({
  page,
  isMobile,
}) => {
  const cards = await open(page, 'th');
  const card = cards.nth(0);
  await confirmButton(page, 0, isMobile).click();
  await showSlip(page, 0);
  await expect(card.getByTestId('verify-amount')).toHaveAttribute('data-decision', 'confirmed');
  await card.getByRole('button', { name: LABEL.th.edit }).click();
  await expect(card.getByLabel(LABEL.th.amount)).toBeFocused();
  await page.keyboard.press('End');
  await page.keyboard.press('Backspace');
  await page.keyboard.press('5'); // 13.00 → 13.05
  await expect(card.getByTestId('verify-amount')).toHaveAttribute('data-decision', 'pending');
  await expect(page.getByTestId('confirm-status')).toContainText('ยืนยันแล้ว 0');
});

test('BUG-046 — a confirmed slip with no date is shown as "ต้องตรวจ", not "ยืนยันแล้ว"', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'phone layout');
  const cards = await open(page, 'th');
  await cards.nth(0).getByRole('button', { name: LABEL.th.edit }).click();
  await cards.nth(0).locator('input[type=date]').fill('');
  await page.getByTestId('step-confirm').click();
  await showSlip(page, 'summary');
  await expect(page.getByTestId('review-summary').locator('li').first()).toContainText('ต้องตรวจ');
  await expect(page.getByTestId('save-confirmed')).toHaveAttribute('aria-disabled', 'true');
});

// The slip Review opens by itself is the one that used to jump away; with only one slip it jumped
// to the summary.
for (const lang of ['th', 'en'] as const)
  for (const [name, files] of [
    ['opened by itself without an amount', { 'e3.png': FAKE['e3.png'], 'e1.png': FAKE['e1.png'] }],
    ['the only slip', { 'e1.png': FAKE['e1.png'] }],
    ['the only slip, without an amount', { 'e3.png': FAKE['e3.png'] }],
  ] as const)
    test(`BUG-046 — ${lang}: ${name}, type 180 → saves 180.00`, async ({ page, isMobile }) => {
      const cards = await open(page, lang, files);
      const card = cards.nth(0);
      await card.getByRole('button', { name: LABEL[lang].edit }).click();
      const input = card.getByLabel(LABEL[lang].amount);
      await expect(input).toBeFocused();
      await page.keyboard.press('ControlOrMeta+A');
      for (const typed of ['1', '18', '180']) {
        await page.keyboard.press(typed.slice(-1));
        await expect(input).toHaveValue(typed);
        await expect(input).toBeFocused();
        await expect(card).toBeVisible();
        await expect(card.getByTestId('verify-amount')).toHaveAttribute('data-decision', 'pending');
      }
      await confirmButton(page, 0, isMobile).click();
      await showSlip(page, 'summary');
      await page.getByTestId('save-confirmed').click();
      await expect.poll(() => savedAmounts(page)).toEqual([18000]);
    });
