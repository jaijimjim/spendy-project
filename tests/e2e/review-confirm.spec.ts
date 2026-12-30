/**
 * OMX-060a — Review: risky slips start unticked + every amount is confirmed before saving.
 * Mirrors FB-017 (live, 4/5 slips misread) with synthetic OCR text only — fake names, no real slips:
 * 180.00 read as 13.00 with High confidence · 90 → 1.00 · 40 → 1.00 · 12,000 → nothing.
 */
import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { confirmName, makePng, openCardForm, setup, showSlip } from './helpers';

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

test.describe('OMX-060a — confirm amounts before saving (single decision model, BUG-029)', () => {
  const save = (page: Page) => page.getByTestId('save-confirmed');
  const status = (page: Page) => page.getByTestId('confirm-status');
  // OMX-060b: on a phone "ยอดตรง" / "ข้ามไว้ก่อน" live in the footer for the slip on screen, so they
  // are looked up on the page (their names carry the slip number) after showSlip().
  const ok = (page: Page, n: number) => page.getByRole('button', { name: confirmName(n) });
  const skip = (page: Page, n: number) =>
    page.getByRole('button', { name: `ข้ามไว้ก่อน — รายการ ${n}`, exact: true });

  test('AC1/AC4/AC5: no checkboxes, nothing saves until confirmed (incl. 13.00 High)', async ({
    page,
  }) => {
    const cards = await openFour(page);
    await expect(page.getByRole('checkbox')).toHaveCount(0);
    await expect(page.getByRole('button', { name: /เลือกทั้งหมด/ })).toHaveCount(0);
    // 13.00 High has no warning badge — but it is still pending
    await expect(cards.nth(0).getByText('ไม่แน่ใจ')).toHaveCount(0);
    await expect(cards.nth(0).getByTestId('verify-amount')).toHaveAttribute(
      'data-decision',
      'pending',
    );
    await expect(cards.nth(0).getByTestId('verify-amount-value')).toContainText('13.00');
    // no amount ⇒ "enter amount" + "skip", no "amount matches"
    await showSlip(page, 3);
    await expect(cards.nth(3).getByRole('button', { name: /^ยอดตรง/ })).toHaveCount(0);
    await expect(ok(page, 4)).toHaveCount(0);
    await expect(cards.nth(3).getByRole('button', { name: 'กรอกยอด — รายการ 4' })).toBeVisible();
    await expect(skip(page, 4)).toBeVisible();

    await showSlip(page, 'summary');
    await expect(save(page)).toHaveText('บันทึก 0 รายการ');
    await expect(save(page)).toHaveAttribute('aria-disabled', 'true');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 4');
    await expect(status(page)).toHaveAttribute('aria-live', 'polite');
    await save(page).click({ force: true }); // aria-disabled stays focusable/clickable — must do nothing
    await expect(cards).toHaveCount(4);
    await expect(page.getByTestId('toast')).toHaveCount(0);
  });

  test('AC2/AC6: saves only confirmed; skipped + pending stay in Review', async ({ page }) => {
    const cards = await openFour(page);
    await showSlip(page, 1);
    await ok(page, 2).click();
    await showSlip(page, 1);
    const pressed = cards.nth(1).getByRole('button', { name: 'ยอดตรงแล้ว — รายการ 2' });
    await expect(pressed).toHaveAttribute('aria-pressed', 'true');
    await expect(cards.nth(1).getByTestId('verify-amount')).toContainText('ยืนยันยอดแล้ว');
    await showSlip(page, 2);
    await skip(page, 3).click();
    await expect(cards.nth(2).getByTestId('verify-amount')).toContainText('ข้ามไว้ — ไม่บันทึกรอบนี้');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 1 · ข้าม 1 · ยังไม่ตรวจ 2');
    await showSlip(page, 'summary');
    await expect(save(page)).toHaveText('บันทึก 1 รายการ');
    await save(page).click();
    await expect(page.getByTestId('toast')).toContainText('บันทึกแล้ว 1 รายการ');
    await expect(cards).toHaveCount(3);
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 1 · ยังไม่ตรวจ 2');
    // the skipped slip (now the 2nd of 3) can be brought back
    await showSlip(page, 1);
    await page.getByRole('button', { name: /^ตรวจใบนี้/ }).click();
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 3');
  });

  test('AC3 + BUG-046: an edited amount is saved once "ยอดตรง" confirms it', async ({ page }) => {
    const cards = await openFour(page);
    const misread = cards.nth(0);
    await misread.getByRole('button', { name: 'แก้ยอด — รายการ 1' }).click();
    const input = misread.getByLabel('จำนวนเงิน (บาท)');
    await expect(input).toBeFocused();
    await input.fill('180');
    await expect(misread.getByTestId('verify-amount-value')).toContainText('180.00');
    await expect(misread.getByTestId('verify-amount')).toContainText('ยอดที่แก้แล้ว');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 4');
    await ok(page, 1).click();

    const empty = cards.nth(3);
    await showSlip(page, 3);
    await empty.getByRole('button', { name: 'กรอกยอด — รายการ 4' }).click();
    await empty.getByLabel('จำนวนเงิน (บาท)').fill('12000');
    await ok(page, 4).click();
    await expect(empty.getByTestId('verify-amount')).toHaveAttribute('data-decision', 'confirmed');

    await expect(status(page)).toHaveText('ยืนยันแล้ว 2 · ข้าม 0 · ยังไม่ตรวจ 2');
    await showSlip(page, 'summary');
    await page.getByRole('button', { name: 'บันทึก 2 รายการ' }).click();
    await expect(page.getByTestId('toast')).toContainText('บันทึกแล้ว 2 รายการ');
    await page.goto('./#/');
    await expect(page.getByTestId('total-expense')).toHaveText('−12,180.00');
  });

  test('BUG-026: "แก้ยอด" then Tab away without typing does not confirm', async ({ page }) => {
    const cards = await openFour(page);
    await cards.nth(0).getByRole('button', { name: 'แก้ยอด — รายการ 1' }).click();
    await expect(cards.nth(0).getByLabel('จำนวนเงิน (บาท)')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 4');
    await expect(cards.nth(0).getByTestId('verify-amount')).toContainText('ยอดที่อ่านได้');
    await expect(cards.nth(0).getByTestId('verify-amount')).toHaveAttribute(
      'data-decision',
      'pending',
    );
  });

  test('BUG-026: tap the amount field of an open card, then tap elsewhere — not confirmed', async ({
    page,
  }) => {
    const cards = await openFour(page);
    await showSlip(page, 1);
    const card = cards.nth(1);
    await openCardForm(card);
    await card.getByLabel('จำนวนเงิน (บาท)').click();
    await page.getByRole('heading', { level: 1 }).click();
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 4');
  });

  test('BUG-026: keyboard Tab through a whole open card confirms nothing', async ({ page }) => {
    const cards = await openFour(page);
    await showSlip(page, 2);
    const card = cards.nth(2);
    await openCardForm(card);
    await card.getByTestId('verify-amount').focus();
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 4');
    await expect(cards).toHaveCount(4);
  });

  test('BUG-031: keyboard "ข้ามไว้ก่อน" / "ตรวจใบนี้" keep focus on the button that replaces it', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'list layout — on a phone "ข้ามไว้ก่อน" is in the footer (OMX-060b below)');
    const cards = await openFour(page);
    // 1.00 (amount read) — skip → "ตรวจใบนี้" → "ยอดตรง"
    await cards.nth(1).getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 2', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(cards.nth(1).getByRole('button', { name: 'ตรวจใบนี้ — รายการ 2' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(cards.nth(1).getByRole('button', { name: 'ยอดตรง — รายการ 2' })).toBeFocused();
    // still a real keyboard flow: Space on the focused button confirms it
    await page.keyboard.press('Space');
    await expect(cards.nth(1).getByTestId('verify-amount')).toHaveAttribute(
      'data-decision',
      'confirmed',
    );
    // no amount read — skip → "ตรวจใบนี้" → "กรอกยอด" (there is no "ยอดตรง")
    await cards.nth(3).getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 4', exact: true }).click();
    await expect(cards.nth(3).getByRole('button', { name: 'ตรวจใบนี้ — รายการ 4' })).toBeFocused();
    await cards.nth(3).getByRole('button', { name: 'ตรวจใบนี้ — รายการ 4' }).click();
    await expect(cards.nth(3).getByRole('button', { name: 'กรอกยอด — รายการ 4' })).toBeFocused();
    // focus never fell back to <body>
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(false);
  });

  test('"ไปใบที่ยังไม่ตรวจ (z)" moves focus to the next pending card', async ({ page, isMobile }) => {
    test.skip(isMobile, 'list layout — on a phone it opens the slip (OMX-060b below)');
    const cards = await openFour(page);
    await cards
      .nth(0)
      .getByRole('button', { name: /^ยอดตรง/ })
      .click();
    await page.getByRole('button', { name: 'ไปใบที่ยังไม่ตรวจ (3)' }).click();
    await expect(cards.nth(1).getByTestId('verify-amount')).toBeFocused();
    await page.getByRole('button', { name: 'ไปใบที่ยังไม่ตรวจ (3)' }).click();
    await expect(cards.nth(2).getByTestId('verify-amount')).toBeFocused();
  });

  test('AC7: live regions carry only the summary — never the warnings or the hint', async ({
    page,
    isMobile,
  }) => {
    const cards = await openFour(page);
    const LIVE = '[aria-live]:not([aria-live="off"]), [role="status"], [role="alert"]';
    const liveText = (scope: string) =>
      page
        .locator(scope)
        .locator(LIVE)
        .evaluateAll((els) => els.map((e) => (e.textContent ?? '').trim()).filter(Boolean));
    const hint = 'ใบที่ไม่ยืนยันจะไม่ถูกบันทึก';
    await ok(page, 1).click();
    await showSlip(page, 1);
    await skip(page, 2).click();
    await expect(status(page)).toHaveText('ยืนยันแล้ว 1 · ข้าม 1 · ยังไม่ตรวจ 2');
    await expect(cards).toHaveCount(4);
    await showSlip(page, 'summary');
    // Review's own live regions: the summary alone — on a phone also the position (OMX-060b AC4)
    expect(await liveText('#main')).toEqual(
      isMobile
        ? ['สรุปก่อนบันทึก', 'ยืนยันแล้ว 1 · ข้าม 1 · ยังไม่ตรวจ 2']
        : ['ยืนยันแล้ว 1 · ข้าม 1 · ยังไม่ตรวจ 2'],
    );
    // …and no live region anywhere (incl. the app announcer / toasts) holds a card warning or the hint
    const texts = await liveText('body');
    for (const w of [hint, 'อ่านยอดไม่ได้', 'ไม่แน่ใจ', 'ยืนยันยอดแล้ว', 'ข้ามไว้'])
      expect(texts.join('\n')).not.toContain(w);
    // the hint is static text that describes the save button
    const hintId = await page.getByText(hint, { exact: true }).getAttribute('id');
    expect(await save(page).getAttribute('aria-describedby')).toContain(hintId!);
  });

  test('all decided: summary with a check, EN copy', async ({ page, isMobile }) => {
    await openFour(page, 'en');
    for (let i = 0; i < 3; i++) {
      await showSlip(page, i);
      await page.getByRole('button', { name: confirmName(i + 1, 'en') }).click();
    }
    await showSlip(page, 3);
    await page.getByRole('button', { name: 'Skip for now — item 4', exact: true }).click();
    await expect(status(page)).toHaveText('3 confirmed · 1 skipped · 0 to check');
    // OMX-060b AC5: on a phone the last decision opens the summary before saving
    if (isMobile)
      await expect(page.getByTestId('review-summary-counts')).toHaveText('3 confirmed · 1 skipped');
    await expect(save(page)).toHaveText('Save 3');
    await expect(page.getByRole('button', { name: /Next to check/ })).toHaveCount(0);
  });

  test('AC4: axe — no critical/serious violations on Review with the confirm box', async ({
    page,
  }) => {
    await openFour(page);
    await ok(page, 1).click();
    await showSlip(page, 1);
    await skip(page, 2).click();
    for (const view of [2, 'summary'] as const) {
      await showSlip(page, view);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const bad = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(
        bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
      ).toEqual([]);
    }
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
        await showSlip(page, i);
        const box = cards.nth(i).getByTestId('verify-amount');
        const b = (await box.boundingBox())!;
        expect(b.x).toBeGreaterThanOrEqual(0);
        expect(b.x + b.width).toBeLessThanOrEqual(width + 0.5);
        for (const btn of await box.getByRole('button').all()) {
          const r = (await btn.boundingBox())!;
          expect(r.height).toBeGreaterThanOrEqual(44);
          expect(r.width).toBeGreaterThanOrEqual(44);
          expect(r.x + r.width).toBeLessThanOrEqual(b.x + b.width + 0.5);
        }
      }
      await showSlip(page, 'summary');
      const sv = (await save(page).boundingBox())!;
      expect(sv.height).toBeGreaterThanOrEqual(44);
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
        // OMX-060b: one slip at a time — every slip's box and card, then the footer actions
        for (let i = 0; i < 4; i++) {
          await showSlip(page, i);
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
        await showSlip(page, 1);
        await page.getByRole('button', { name: confirmName(2, lang) }).click();
        const skipName = (n: number) =>
          lang === 'th' ? `ข้ามไว้ก่อน — รายการ ${n}` : `Skip for now — item ${n}`;
        await page.getByRole('button', { name: skipName(3), exact: true }).click();
        // the footer (status + 2 actions, larger at 200%) must never cover what it acts on
        await page
          .getByRole('button', { name: skipName(4), exact: true })
          .click({ timeout: 5_000 });
        await expect(cards.nth(3).getByTestId('verify-amount')).toHaveAttribute(
          'data-decision',
          'skipped',
        );
        for (const btn of await page.locator('[data-omx-footer] button').all()) {
          const r = (await btn.boundingBox())!;
          expect(r.height).toBeGreaterThanOrEqual(48);
          expect(r.x + r.width).toBeLessThanOrEqual(width + 0.5);
        }
        const current = page.locator('[data-testid=review-card]:visible');
        await expect(current).toHaveCount(1);
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        const lastBottom = await current.evaluate((el) => el.getBoundingClientRect().bottom);
        const footerTop = await page
          .getByTestId('confirm-status')
          .evaluate((el) => el.closest('[class*="footer"]')!.getBoundingClientRect().top);
        expect(lastBottom, 'the slip ends above the fixed footer').toBeLessThanOrEqual(footerTop);
      });
});

// BUG-030 (WCAG 2.4.11 Focus Not Obscured + 1.4.10): the Review footer stays fixed only while it is
// small; when it would cover more than ~30% of the screen (large text, short screens) it becomes a
// normal block after the last card. While fixed, `scroll-padding-bottom` keeps keyboard focus above it.
test.describe('BUG-030 — Review footer never hides keyboard focus', () => {
  const sizes = [
    [390, 844, '100%'],
    [390, 844, '200%'],
    [320, 640, '100%'],
    [320, 640, '200%'],
    [320, 568, '100%'],
  ] as const;
  for (const [width, height, scale] of sizes)
    for (const lang of scale === '200%' ? (['th', 'en'] as const) : (['th'] as const))
      test(`${width}×${height} text ${scale} ${lang}: footer ≤ 30% or static, focus never under it`, async ({
        page,
        isMobile,
      }) => {
        test.skip(!isMobile, 'mobile layout only (desktop footer is sticky inside the column)');
        await page.setViewportSize({ width, height });
        if (scale === '200%')
          await page.addInitScript(() => {
            document.addEventListener('DOMContentLoaded', () => {
              document.documentElement.style.fontSize = '200%';
            });
          });
        const cards = await openFour(page, lang);
        await expect(cards.first()).toBeVisible();
        const footer = page
          .getByTestId('confirm-status')
          .locator('xpath=ancestor::*[@data-omx-footer]');
        await expect(footer).toHaveCount(1);
        const mode = await footer.getAttribute('data-omx-footer');
        const share = await footer.evaluate(
          (el) => el.getBoundingClientRect().height / window.innerHeight,
        );
        if (mode === 'fixed')
          expect(share, 'a fixed footer covers ≤ 30% of the screen').toBeLessThanOrEqual(0.3);
        // (OMX-060b: the phone footer now holds the status + two actions; at 200% it may stay
        // fixed as long as it covers ≤ 30% — checked above — or flows after the slip.)
        if (width === 390 && scale === '100%') expect(mode).toBe('fixed');

        await page.locator('h1').first().focus();
        const hidden: string[] = [];
        for (let i = 0; i < 70; i++) {
          await page.keyboard.press('Tab');
          const r = await page.evaluate(() => {
            const a = document.activeElement as HTMLElement | null;
            if (!a || a === document.body) return { done: true };
            const f = document.querySelector<HTMLElement>('[data-omx-footer]')!;
            const name = a.getAttribute('aria-label') || a.textContent?.trim().slice(0, 30) || a.id;
            if (f.contains(a))
              return { done: /^(save-confirmed|step-confirm)$/.test(a.dataset.testid ?? ''), name };
            if (getComputedStyle(f).position !== 'fixed') {
              const b = a.getBoundingClientRect();
              return { covered: b.bottom <= 0 || b.top >= window.innerHeight, name };
            }
            const top = f.getBoundingClientRect().top;
            const b = a.getBoundingClientRect();
            // the focused control is entirely above the footer (or, if taller than the space
            // left, at least starts above it)
            const room = top - 0;
            return { covered: b.height <= room ? b.bottom > top + 1 : b.top >= top - 1, name };
          });
          if (r.covered) hidden.push(r.name!);
          if (r.done) break;
        }
        expect(hidden, 'focused elements hidden under the footer').toEqual([]);
        // the main footer action ("ยอดตรง" on a phone, OMX-060b) is reachable and visible
        await expect(page.getByTestId(/^(save-confirmed|step-confirm)$/)).toBeInViewport();
      });
});

// BUG-033 (WCAG 2.4.11 Focus Not Obscured): on desktop the Review footer is `sticky` and covered
// whole controls (it was not in scroll-padding and the focus nudge ran only while `fixed`). On
// every screen size, every control reached by Tab must not overlap the footer at all.
test.describe('BUG-033 — focused control never overlaps the Review footer (all sizes)', () => {
  const sizes = [
    ['desktop', 1280, 900, '100%'],
    ['desktop', 1280, 900, '200%'],
    ['mobile', 390, 844, '100%'],
    ['mobile', 390, 844, '200%'],
    ['mobile', 320, 640, '100%'],
    ['mobile', 320, 640, '200%'],
  ] as const;
  for (const [layout, width, height, scale] of sizes)
    test(`${width}×${height} text ${scale}: Tab through every card control`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile !== (layout === 'mobile'), `${layout} layout`);
      await page.setViewportSize({ width, height });
      if (scale === '200%')
        await page.addInitScript(() => {
          document.addEventListener('DOMContentLoaded', () => {
            document.documentElement.style.fontSize = '200%';
          });
        });
      const cards = await openFour(page);
      await expect(cards.first()).toBeVisible();
      // OMX-060b: a phone shows one slip — open its form so there is a whole card to Tab through
      await openCardForm(cards.first());
      await page.locator('h1').first().focus();
      const seen: string[] = [];
      const overlaps: string[] = [];
      for (let i = 0; i < 90; i++) {
        await page.keyboard.press('Tab');
        const r = await page.evaluate(() => {
          const a = document.activeElement as HTMLElement | null;
          if (!a || a === document.body) return { done: true };
          const f = document.querySelector<HTMLElement>('[data-omx-footer]')!;
          const name =
            a.getAttribute('aria-label') || a.textContent?.trim().slice(0, 30) || a.tagName;
          if (f.contains(a))
            return { done: /^(save-confirmed|step-confirm)$/.test(a.dataset.testid ?? ''), name };
          const inCard = !!a.closest('[data-testid=review-card]');
          const b = a.getBoundingClientRect();
          const fr = f.getBoundingClientRect();
          // only what is on screen counts: the footer's visible part
          const top = Math.max(fr.top, 0);
          const bottom = Math.min(fr.bottom, window.innerHeight);
          const overlap =
            b.bottom > top + 0.5 && b.top < bottom - 0.5 && b.right > fr.left && b.left < fr.right;
          const offscreen = b.bottom <= 0 || b.top >= window.innerHeight;
          return { name, inCard, bad: overlap || offscreen };
        });
        if (r.inCard) seen.push(r.name!);
        if (r.bad) overlaps.push(r.name!);
        if (r.done) break;
      }
      expect(seen.length, 'tabbed through the card controls').toBeGreaterThan(isMobile ? 8 : 20);
      expect(overlaps, 'focused controls overlapping the footer').toEqual([]);
    });
});

// BUG-034 (WCAG 1.4.4): at 200% text on a narrow screen the amount to verify shrank to 20.4px,
// smaller than body text (32px). It must stay ≥ body text and inside its box (breaking only
// after a thousands separator — BUG-032).
test.describe('BUG-034 — amount to verify is never smaller than body text', () => {
  for (const width of [320, 390] as const)
    test(`${width}px text 200%: amount ≥ body text, no overflow`, async ({ page, isMobile }) => {
      test.skip(!isMobile, 'narrow layout only');
      await page.setViewportSize({ width, height: 800 });
      await page.addInitScript(() => {
        document.addEventListener('DOMContentLoaded', () => {
          document.documentElement.style.fontSize = '200%';
        });
      });
      const cards = await openFour(page);
      await expect(cards.first()).toBeVisible();
      const rows = [];
      for (let i = 0; i < 4; i++) {
        await showSlip(page, i); // OMX-060b: one slip at a time on a phone
        rows.push(
          await cards
            .nth(i)
            .getByTestId('verify-amount-value')
            .evaluate((e) => {
              const box = e.parentElement!;
              return {
                amount: parseFloat(getComputedStyle(e).fontSize),
                body: parseFloat(getComputedStyle(document.body).fontSize),
                fits: e.scrollWidth <= e.clientWidth + 1 && box.scrollWidth <= box.clientWidth + 1,
              };
            }),
        );
      }
      for (const r of rows) {
        expect(r.amount).toBeGreaterThanOrEqual(r.body);
        expect(r.fits).toBe(true);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    });
});

test.describe('OMX-060b — one slip at a time below 1024px', () => {
  test('desktop keeps the list: no strip, every slip on screen', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop layout');
    const cards = await openFour(page);
    await expect(page.getByTestId('review-strip')).toHaveCount(0);
    for (let i = 0; i < 4; i++) await expect(cards.nth(i)).toBeVisible();
  });

  test('AC1–AC4: strip, image above the box, footer actions in the thumb zone, position announced', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'phone layout');
    const cards = await openFour(page);
    await expect(page.locator('[data-testid=review-card]:visible')).toHaveCount(1);
    // AC1: shape + number per slip, the current one marked as such (not by colour alone)
    const strip = page.getByRole('navigation', { name: 'สลิปในชุดนี้' });
    await expect(strip.getByRole('button', { name: 'ใบที่ 1 — ยังไม่ตรวจ' })).toHaveAttribute(
      'aria-current',
      'step',
    );
    await expect(strip.getByRole('button', { name: 'ใบที่ 4 — ต้องตรวจ' })).toBeVisible();
    // AC4: "ใบที่ x จาก n" in a polite live region
    const position = page.getByTestId('review-position');
    await expect(position).toHaveText('ใบที่ 1 จาก 4');
    await expect(position).toHaveAttribute('aria-live', 'polite');
    // AC2: the slip image is full width above the amount box
    const image = cards.nth(0).getByRole('button', { name: /รูปสลิป|slip/i });
    const img = (await image.boundingBox())!;
    const box = (await cards.nth(0).getByTestId('verify-amount').boundingBox())!;
    expect(img.y + img.height).toBeLessThanOrEqual(box.y + 0.5);
    expect(img.width).toBeGreaterThanOrEqual(box.width - 1);
    // AC3: "ข้ามไว้ก่อน" + "ยอดตรง ไปใบถัดไป" in the footer, ≥ 48px, at the bottom of the screen
    const vh = page.viewportSize()!.height;
    const confirm = page.getByRole('button', { name: 'ยอดตรง ไปใบถัดไป 13.00 บาท — รายการ 1' });
    const skipBtn = page.getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 1', exact: true });
    for (const btn of [confirm, skipBtn]) {
      const r = (await btn.boundingBox())!;
      expect(r.height).toBeGreaterThanOrEqual(48);
      expect(r.y).toBeGreaterThan(vh * 0.6);
    }
    await confirm.click();
    await expect(position).toHaveText('ใบที่ 2 จาก 4');
    await expect(cards.nth(1)).toBeVisible();
    await expect(cards.nth(0)).toBeHidden();
    await expect(strip.getByRole('button', { name: 'ใบที่ 1 — ยืนยันแล้ว' })).toBeVisible();
  });

  test('BUG-037: Review opened while slips are still read — a slip with no amount opens its form', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'phone layout');
    await setup(page, { fakeOcr: FAKE });
    await page.goto('./#/add');
    await page.getByTestId('file-input').setInputFiles(
      Object.keys(FAKE).map((name, i) => ({
        name,
        mimeType: 'image/png',
        buffer: makePng(40 + i, 24),
      })),
    );
    await page.getByRole('button', { name: /ตรวจรายการ \([1-3]/ }).click(); // before slip 4 is read
    const cards = page.getByTestId('review-card');
    await expect(cards).toHaveCount(4);
    await showSlip(page, 3);
    await expect(cards.nth(3).getByLabel('จำนวนเงิน (บาท)')).toBeVisible();
    await showSlip(page, 0);
    await expect(cards.nth(0).getByLabel('จำนวนเงิน (บาท)')).toBeHidden();
  });

  test('keyboard: deciding from the footer keeps focus on a control, never <body>', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'phone layout');
    await openFour(page);
    await page.getByRole('button', { name: 'ยอดตรง ไปใบถัดไป 13.00 บาท — รายการ 1' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('review-position')).toHaveText('ใบที่ 2 จาก 4');
    for (const n of [2, 3, 4]) {
      await page.getByRole('button', { name: `ข้ามไว้ก่อน — รายการ ${n}`, exact: true }).focus();
      await page.keyboard.press('Enter');
      expect(await page.evaluate(() => document.activeElement === document.body)).toBe(false);
    }
    // the last decision opens the summary and moves focus to its heading
    await expect(page.getByRole('heading', { name: 'สรุปก่อนบันทึก' })).toBeFocused();
  });

  test('AC5: summary "ยืนยันแล้ว x · ข้าม y" before saving; rows go back to a slip', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'phone layout');
    const cards = await openFour(page);
    await page.getByRole('button', { name: confirmName(1) }).click();
    for (const n of [2, 3, 4])
      await page.getByRole('button', { name: `ข้ามไว้ก่อน — รายการ ${n}`, exact: true }).click();
    const summary = page.getByTestId('review-summary');
    await expect(summary).toBeVisible();
    await expect(page.getByTestId('review-summary-counts')).toHaveText('ยืนยันแล้ว 1 · ข้าม 3');
    await expect(page.getByTestId('save-confirmed')).toHaveText('บันทึก 1 รายการ');
    await summary.getByRole('button', { name: /ใบที่ 4/ }).click();
    await expect(page.getByTestId('review-position')).toHaveText('ใบที่ 4 จาก 4');
    await expect(cards.nth(3)).toBeVisible();
    await page.getByRole('button', { name: /^ตรวจใบนี้/ }).click();
    await showSlip(page, 'summary');
    await expect(page.getByTestId('review-summary-counts')).toHaveText(
      'ยืนยันแล้ว 1 · ข้าม 2 · ยังไม่ตรวจ 1',
    );
    await page.getByTestId('save-confirmed').click();
    await expect(page.getByTestId('toast')).toContainText('บันทึกแล้ว 1 รายการ');
    await expect(cards).toHaveCount(3);
  });
});
