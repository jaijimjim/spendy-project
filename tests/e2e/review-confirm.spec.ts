/**
 * OMX-060a — Review: risky slips start unticked + every amount is confirmed before saving.
 * Mirrors FB-017 (live, 4/5 slips misread) with synthetic OCR text only — fake names, no real slips:
 * 180.00 read as 13.00 with High confidence · 90 → 1.00 · 40 → 1.00 · 12,000 → nothing.
 */
import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { makePng, setup } from './helpers';

const slip = (amountLine: string, time: string, payee: string) =>
  `โอนเงินสำเร็จ\n13 พ.ย. 69 ${time} น.\nไปยัง\n${payee}\n${amountLine}`;

const FAKE = {
  'fb-a.png': slip('จำนวน: 13.00 บาท', '18:20', 'GrabFood'),
  'fb-b.png': slip('จำนวน: 1.00 บาท', '12:05', 'นาย ทดสอบ หนึ่ง'),
  'fb-c.png': slip('จำนวน: 1.00 บาท', '12:30', 'นาย ทดสอบ สอง'),
  'fb-d.png': `โอนเงินสำเร็จ\n13 พ.ย. 69 09:00 น.\nไปยัง\nนาง ทดสอบ สาม\nจำนวน:`,
};

async function openFour(page: Page, lang: 'th' | 'en' = 'th') {
  await setup(page, { fakeOcr: FAKE }, lang);
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles(
    Object.keys(FAKE).map((name, i) => ({
      name,
      mimeType: 'image/png',
      buffer: makePng(40 + i, 24),
    })),
  );
  await page.getByRole('button', { name: lang === 'th' ? /ตรวจรายการ \(4/ : /Review \(4/ }).click();
  const cards = page.getByTestId('review-card');
  await expect(cards).toHaveCount(4);
  return cards;
}

test.describe('OMX-060a — confirm amounts before saving', () => {
  test('AC1/AC4: risky slip unticked, nothing saves until confirmed (incl. 13.00 High)', async ({
    page,
  }) => {
    const cards = await openFour(page);
    // 13.00 High has no warning badge — but it still must be confirmed
    await expect(cards.nth(0).getByText('ไม่แน่ใจ')).toHaveCount(0);
    await expect(cards.nth(0).getByTestId('verify-amount-value')).toContainText('13.00');
    // no amount ⇒ unticked + "enter amount" action instead of "amount matches"
    await expect(cards.nth(3).getByRole('checkbox')).not.toBeChecked();
    await expect(cards.nth(3).getByRole('button', { name: /^ยอดตรง/ })).toHaveCount(0);
    await expect(cards.nth(3).getByRole('button', { name: 'กรอกยอด — รายการ 4' })).toBeVisible();

    const save = page.getByRole('button', { name: /บันทึกที่ยืนยันแล้ว/ });
    await expect(save).toHaveText('บันทึกที่ยืนยันแล้ว (0/4)');
    await expect(save).toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByTestId('confirm-status')).toHaveText(
      'ยืนยันยอดแล้ว 0 จาก 4 ใบ · ใบที่ยังไม่ยืนยันยอดจะไม่ถูกบันทึก',
    );
    await expect(page.getByTestId('confirm-status')).toHaveAttribute('aria-live', 'polite');
    await save.click({ force: true }); // aria-disabled stays focusable/clickable — must do nothing
    await expect(cards).toHaveCount(4);
    await expect(page.getByTestId('toast')).toHaveCount(0);
  });

  test('AC2: confirmed → saves only confirmed slips; unconfirmed stay in Review', async ({
    page,
  }) => {
    const cards = await openFour(page);
    const ok = cards.nth(1).getByRole('button', { name: 'ยอดตรง — รายการ 2' });
    await ok.click();
    await expect(ok).toHaveAttribute('aria-pressed', 'true');
    await expect(cards.nth(1).getByTestId('verify-amount')).toContainText('ยืนยันยอดแล้ว');
    await expect(page.getByTestId('confirm-status')).toContainText('ยืนยันยอดแล้ว 1 จาก 4 ใบ');
    const save = page.getByRole('button', { name: 'บันทึกที่ยืนยันแล้ว (1/4)' });
    await expect(save).not.toHaveAttribute('aria-disabled', 'true');
    await save.click();
    await expect(page.getByTestId('toast')).toContainText('บันทึกแล้ว 1 รายการ');
    await expect(cards).toHaveCount(3);
    await expect(page.getByRole('button', { name: 'บันทึกที่ยืนยันแล้ว (0/3)' })).toBeVisible();
  });

  test('AC3: editing the amount counts as confirmed (and ticks the risky slip)', async ({
    page,
  }) => {
    const cards = await openFour(page);
    const misread = cards.nth(0);
    await misread.getByRole('button', { name: 'แก้ยอด — รายการ 1' }).click();
    const input = misread.getByLabel('จำนวนเงิน (บาท)');
    await expect(input).toBeFocused();
    await input.fill('180');
    await expect(misread.getByTestId('verify-amount-value')).toContainText('180.00');
    await expect(misread.getByTestId('verify-amount')).toContainText('ยอดที่แก้แล้ว');

    const empty = cards.nth(3);
    await empty.getByRole('button', { name: 'กรอกยอด — รายการ 4' }).click();
    await empty.getByLabel('จำนวนเงิน (บาท)').fill('12000');
    await expect(empty.getByRole('checkbox')).toBeChecked();

    await expect(page.getByTestId('confirm-status')).toContainText('ยืนยันยอดแล้ว 2 จาก 4 ใบ');
    await page.getByRole('button', { name: 'บันทึกที่ยืนยันแล้ว (2/4)' }).click();
    await expect(page.getByTestId('toast')).toContainText('บันทึกแล้ว 2 รายการ');
    await page.goto('./#/');
    await expect(page.getByTestId('total-expense')).toHaveText('−12,180.00');
  });

  test('BUG-026: "แก้ยอด" then Tab away without typing does not confirm', async ({ page }) => {
    const cards = await openFour(page);
    await cards.nth(0).getByRole('button', { name: 'แก้ยอด — รายการ 1' }).click();
    await expect(cards.nth(0).getByLabel('จำนวนเงิน (บาท)')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'บันทึกที่ยืนยันแล้ว (0/4)' })).toBeVisible();
    await expect(cards.nth(0).getByTestId('verify-amount')).toContainText('ยอดที่อ่านได้');
    await expect(cards.nth(0).getByRole('button', { name: /^ยอดตรง/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  test('BUG-026: tap the amount field of an open card, then tap elsewhere — not confirmed', async ({
    page,
  }) => {
    const cards = await openFour(page);
    const card = cards.nth(1);
    const expand = card.getByRole('button', { name: 'ขยาย' });
    if (await expand.isVisible()) await expand.click();
    await card.getByLabel('จำนวนเงิน (บาท)').click();
    await page.getByRole('heading', { level: 1 }).click();
    await expect(page.getByRole('button', { name: 'บันทึกที่ยืนยันแล้ว (0/4)' })).toBeVisible();
    await expect(page.getByTestId('confirm-status')).toContainText('ยืนยันยอดแล้ว 0 จาก 4 ใบ');
  });

  test('BUG-026: keyboard Tab through a whole open card confirms nothing', async ({ page }) => {
    const cards = await openFour(page);
    const card = cards.nth(2);
    const expand = card.getByRole('button', { name: 'ขยาย' });
    if (await expand.isVisible()) await expand.click();
    await card.getByRole('button', { name: /^ยอดตรง/ }).focus();
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    await expect(page.getByTestId('confirm-status')).toContainText('ยืนยันยอดแล้ว 0 จาก 4 ใบ');
    await page.getByRole('button', { name: /บันทึกที่ยืนยันแล้ว/ }).click({ force: true });
    await expect(cards).toHaveCount(4);
  });

  test('all confirmed: status says so with a check, EN copy', async ({ page }) => {
    const cards = await openFour(page, 'en');
    for (let i = 0; i < 3; i++)
      await cards
        .nth(i)
        .getByRole('button', { name: `Amount matches — item ${i + 1}` })
        .click();
    await cards.nth(3).getByRole('button', { name: 'Enter amount — item 4' }).click();
    await cards.nth(3).getByLabel('Amount (THB)').fill('12000');
    await expect(page.getByTestId('confirm-status')).toHaveText('4 of 4 amounts confirmed');
    await expect(page.getByRole('button', { name: 'Save confirmed (4/4)' })).toBeVisible();
  });

  test('AC4: axe — no critical/serious violations on Review with the confirm box', async ({
    page,
  }) => {
    const cards = await openFour(page);
    await cards
      .nth(0)
      .getByRole('button', { name: /^ยอดตรง/ })
      .click();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const bad = results.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
    expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual(
      [],
    );
  });

  for (const width of [320, 390])
    test(`${width}px: confirm box fits, actions ≥ 44px, no horizontal scroll`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, 'mobile layout only');
      await page.setViewportSize({ width, height: 800 });
      const cards = await openFour(page);
      for (const i of [0, 3]) {
        const box = cards.nth(i).getByTestId('verify-amount');
        const b = (await box.boundingBox())!;
        expect(b.x).toBeGreaterThanOrEqual(0);
        expect(b.x + b.width).toBeLessThanOrEqual(width + 0.5);
        for (const btn of await box.getByRole('button').all()) {
          const r = (await btn.boundingBox())!;
          expect(r.height).toBeGreaterThanOrEqual(44);
          expect(r.width).toBeGreaterThanOrEqual(44);
          expect(r.x + r.width).toBeLessThanOrEqual(width + 0.5);
        }
      }
      const save = (await page.getByRole('button', { name: /บันทึกที่ยืนยันแล้ว/ }).boundingBox())!;
      expect(save.height).toBeGreaterThanOrEqual(44);
      const { sw, vw } = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        vw: window.innerWidth,
      }));
      expect(sw).toBeLessThanOrEqual(vw);
    });
});

// 200% text is checked at 390px (OMX-061 AC2). 320px is covered at 100% above: 320 + 200% equals a
// 160px-wide screen, beyond WCAG 1.4.10 (320 CSS px at 100%) — see the BUG-027 note to QA.
test.describe('BUG-027 — confirm box at 200% text', () => {
  for (const width of [390])
    for (const lang of ['th', 'en'] as const)
      test(`${width}px ${lang}: every action stays inside its box and the card is not clipped`, async ({
        page,
        isMobile,
      }) => {
        test.skip(!isMobile, 'mobile layout only');
        await page.setViewportSize({ width, height: 860 });
        await page.addInitScript(() => {
          document.addEventListener('DOMContentLoaded', () => {
            document.documentElement.style.fontSize = '200%';
          });
        });
        const cards = await openFour(page, lang);
        await cards
          .nth(1)
          .getByRole('button', { name: lang === 'th' ? /^ยอดตรง/ : /^Amount matches/ })
          .click();
        for (let i = 0; i < 4; i++) {
          const card = cards.nth(i);
          const box = card.getByTestId('verify-amount');
          const b = (await box.boundingBox())!;
          for (const btn of await box.getByRole('button').all()) {
            const r = (await btn.boundingBox())!;
            expect(r.x, `card ${i + 1} button left`).toBeGreaterThanOrEqual(b.x - 0.5);
            expect(r.x + r.width, `card ${i + 1} button right`).toBeLessThanOrEqual(
              b.x + b.width + 0.5,
            );
            expect(r.height).toBeGreaterThanOrEqual(44);
          }
          const clip = await card.evaluate((e) => ({ sw: e.scrollWidth, cw: e.clientWidth }));
          expect(clip.sw, `card ${i + 1} not clipped`).toBeLessThanOrEqual(clip.cw + 1);
        }
      });
});
