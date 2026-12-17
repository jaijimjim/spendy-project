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

test.describe('OMX-060a — confirm amounts before saving (single decision model, BUG-029)', () => {
  const save = (page: Page) => page.getByTestId('save-confirmed');
  const status = (page: Page) => page.getByTestId('confirm-status');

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
    await expect(cards.nth(3).getByRole('button', { name: /^ยอดตรง/ })).toHaveCount(0);
    await expect(cards.nth(3).getByRole('button', { name: 'กรอกยอด — รายการ 4' })).toBeVisible();
    await expect(cards.nth(3).getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 4' })).toBeVisible();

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
    const ok = cards.nth(1).getByRole('button', { name: 'ยอดตรง — รายการ 2' });
    await ok.click();
    const pressed = cards.nth(1).getByRole('button', { name: 'ยอดตรงแล้ว — รายการ 2' });
    await expect(pressed).toHaveAttribute('aria-pressed', 'true');
    await expect(cards.nth(1).getByTestId('verify-amount')).toContainText('ยืนยันยอดแล้ว');
    await cards.nth(2).getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 3' }).click();
    await expect(cards.nth(2).getByTestId('verify-amount')).toContainText('ข้ามไว้ — ไม่บันทึกรอบนี้');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 1 · ข้าม 1 · ยังไม่ตรวจ 2');
    await expect(save(page)).toHaveText('บันทึก 1 รายการ');
    await save(page).click();
    await expect(page.getByTestId('toast')).toContainText('บันทึกแล้ว 1 รายการ');
    await expect(cards).toHaveCount(3);
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 1 · ยังไม่ตรวจ 2');
    // the skipped slip can be brought back
    await page.getByRole('button', { name: /^ตรวจใบนี้/ }).click();
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 3');
  });

  test('AC3: editing the amount counts as confirmed', async ({ page }) => {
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
    await expect(empty.getByTestId('verify-amount')).toHaveAttribute('data-decision', 'confirmed');

    await expect(status(page)).toHaveText('ยืนยันแล้ว 2 · ข้าม 0 · ยังไม่ตรวจ 2');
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
    await expect(save(page)).toHaveText('บันทึก 0 รายการ');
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
    await expect(save(page)).toHaveText('บันทึก 0 รายการ');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 4');
  });

  test('BUG-026: keyboard Tab through a whole open card confirms nothing', async ({ page }) => {
    const cards = await openFour(page);
    const card = cards.nth(2);
    const expand = card.getByRole('button', { name: 'ขยาย' });
    if (await expand.isVisible()) await expand.click();
    await card.getByRole('button', { name: /^ยอดตรง/ }).focus();
    for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
    await expect(status(page)).toHaveText('ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 4');
    await save(page).click({ force: true });
    await expect(cards).toHaveCount(4);
  });

  test('BUG-031: keyboard "ข้ามไว้ก่อน" / "ตรวจใบนี้" keep focus on the button that replaces it', async ({
    page,
  }) => {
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

  test('"ไปใบที่ยังไม่ตรวจ (z)" moves focus to the next pending card', async ({ page }) => {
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
  }) => {
    const cards = await openFour(page);
    const LIVE = '[aria-live]:not([aria-live="off"]), [role="status"], [role="alert"]';
    const liveText = (scope: string) =>
      page
        .locator(scope)
        .locator(LIVE)
        .evaluateAll((els) => els.map((e) => (e.textContent ?? '').trim()).filter(Boolean));
    const hint = 'ใบที่ไม่ยืนยันจะไม่ถูกบันทึก';
    await cards
      .nth(0)
      .getByRole('button', { name: /^ยอดตรง/ })
      .click();
    await cards
      .nth(1)
      .getByRole('button', { name: /^ข้ามไว้ก่อน/ })
      .click();
    await expect(status(page)).toHaveText('ยืนยันแล้ว 1 · ข้าม 1 · ยังไม่ตรวจ 2');
    // Review's own live region is the summary alone…
    expect(await liveText('#main')).toEqual(['ยืนยันแล้ว 1 · ข้าม 1 · ยังไม่ตรวจ 2']);
    // …and no live region anywhere (incl. the app announcer / toasts) holds a card warning or the hint
    const texts = await liveText('body');
    for (const w of [hint, 'อ่านยอดไม่ได้', 'ไม่แน่ใจ', 'ยืนยันยอดแล้ว', 'ข้ามไว้'])
      expect(texts.join('\n')).not.toContain(w);
    // the hint is static text that describes the save button
    const hintId = await page.getByText(hint, { exact: true }).getAttribute('id');
    expect(await save(page).getAttribute('aria-describedby')).toContain(hintId!);
  });

  test('all decided: summary with a check, EN copy', async ({ page }) => {
    const cards = await openFour(page, 'en');
    for (let i = 0; i < 3; i++)
      await cards
        .nth(i)
        .getByRole('button', { name: `Amount matches — item ${i + 1}` })
        .click();
    await cards.nth(3).getByRole('button', { name: 'Skip for now — item 4' }).click();
    await expect(status(page)).toHaveText('3 confirmed · 1 skipped · 0 to check');
    await expect(save(page)).toHaveText('Save 3');
    await expect(page.getByRole('button', { name: /Next to check/ })).toHaveCount(0);
  });

  test('AC4: axe — no critical/serious violations on Review with the confirm box', async ({
    page,
  }) => {
    const cards = await openFour(page);
    await cards
      .nth(0)
      .getByRole('button', { name: /^ยอดตรง/ })
      .click();
    await cards
      .nth(1)
      .getByRole('button', { name: /^ข้ามไว้ก่อน/ })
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
          expect(r.x + r.width).toBeLessThanOrEqual(b.x + b.width + 0.5);
        }
      }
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
        await cards
          .nth(1)
          .getByRole('button', { name: lang === 'th' ? /^ยอดตรง/ : /^Amount matches/ })
          .click();
        await cards
          .nth(2)
          .getByRole('button', { name: lang === 'th' ? /^ข้ามไว้ก่อน/ : /^Skip for now/ })
          .click();
        // the taller footer (summary + hint + 2 buttons) must never cover the last card's actions
        await cards
          .nth(3)
          .getByRole('button', { name: lang === 'th' ? /^ข้ามไว้ก่อน/ : /^Skip for now/ })
          .click({ timeout: 5_000 });
        await expect(cards.nth(3).getByTestId('verify-amount')).toHaveAttribute(
          'data-decision',
          'skipped',
        );
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        const lastBottom = await cards.nth(3).evaluate((el) => el.getBoundingClientRect().bottom);
        const footerTop = await page
          .getByTestId('confirm-status')
          .evaluate((el) => el.closest('[class*="footer"]')!.getBoundingClientRect().top);
        expect(lastBottom, 'last card ends above the fixed footer').toBeLessThanOrEqual(footerTop);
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
        if (scale === '200%') expect(mode).toBe('static');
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
            if (f.contains(a)) return { done: a.dataset.testid === 'save-confirmed', name };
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
        // the save button itself is reachable and visible
        await expect(page.getByTestId('save-confirmed')).toBeInViewport();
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
          if (f.contains(a)) return { done: a.dataset.testid === 'save-confirmed', name };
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
      expect(seen.length, 'tabbed through the card controls').toBeGreaterThan(20);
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
      await openFour(page);
      const values = page.getByTestId('verify-amount-value');
      await expect(values.first()).toBeVisible();
      const rows = await values.evaluateAll((els) =>
        els.map((e) => {
          const box = e.parentElement!;
          return {
            amount: parseFloat(getComputedStyle(e).fontSize),
            body: parseFloat(getComputedStyle(document.body).fontSize),
            fits: e.scrollWidth <= e.clientWidth + 1 && box.scrollWidth <= box.clientWidth + 1,
          };
        }),
      );
      for (const r of rows) {
        expect(r.amount).toBeGreaterThanOrEqual(r.body);
        expect(r.fits).toBe(true);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    });
});
