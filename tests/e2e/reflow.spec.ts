/**
 * OMX-061 (BUG-019 + OMX-059 audit P1 #4/#5) — reflow at narrow widths and 200% text.
 * AC1  320/360/375 px, 7-digit amount: the type word "รายจ่าย/Expense" is fully visible (wraps).
 * AC2  text 200% at 390 px: no horizontal scroll on any page.
 * AC3  transaction rows wrap to 2 lines instead of an ellipsis in the middle of a Thai word.
 * AC4  the toast never covers the primary action.
 * Text 200% is emulated with a root `font-size: 200%` (all type/spacing tokens are rem), as in the
 * Designer audit. Runs in the `mobile` project only (fake OCR, synthetic text — no real slips).
 */
import { expect, test, type Locator, type Page } from '@playwright/test';
import { makePng, seed, setup, showSlip, tx } from './helpers';

const BIG = (type: 'expense' | 'income') =>
  type === 'expense'
    ? 'โอนเงินสำเร็จ\n13 พ.ย. 69 10:00\nไปยัง\nร้าน ทดสอบ\nจำนวนเงิน 1,234,567.89 บาท'
    : 'รับเงินโอน\n13 พ.ย. 69 10:00\nจาก\nนาย ทดสอบ ระบบ\nจำนวนเงิน 1,234,567.89 บาท';

const png = (name: string, n: number) => ({
  name,
  mimeType: 'image/png',
  buffer: makePng(n, 24),
});

async function textScale200(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.style.fontSize = '200%';
    });
  });
}

/**
 * Mobile Chrome widens the layout viewport to fit overflowing content (and body has
 * overflow-x: hidden), so compare against the device width, not window.innerWidth.
 */
async function noHorizontalScroll(page: Page) {
  const vw = page.viewportSize()!.width;
  const { sw, iw } = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }));
  expect(iw, 'layout viewport was not widened by overflowing content').toBeLessThanOrEqual(vw);
  expect(sw, 'document scrollWidth must not exceed the viewport').toBeLessThanOrEqual(vw);
}

/** The element is laid out, not clipped by its own box, and inside the viewport horizontally. */
async function fullyVisible(el: Locator, page: Page) {
  const m = await el.evaluate((e) => {
    const r = e.getBoundingClientRect();
    return { w: r.width, left: r.left, right: r.right, sw: e.scrollWidth, cw: e.clientWidth };
  });
  const vw = page.viewportSize()!.width;
  expect(m.w).toBeGreaterThan(0);
  expect(m.sw, 'content is not truncated').toBeLessThanOrEqual(m.cw + 1);
  expect(m.left).toBeGreaterThanOrEqual(0);
  expect(m.right).toBeLessThanOrEqual(vw + 0.5);
}

async function openReview(page: Page, type: 'expense' | 'income') {
  await page.goto('./#/add');
  await page.getByTestId('file-input').setInputFiles([png(`big-${type}.png`, 7)]);
  await page.getByRole('button', { name: /ตรวจรายการ|Review/ }).click();
  return page.getByTestId('review-card').first();
}

test.describe('OMX-061 AC1 / BUG-019 — Review card type word at narrow widths', () => {
  for (const width of [320, 360, 375])
    for (const lang of ['th', 'en'] as const)
      for (const type of ['expense', 'income'] as const)
        test(`${width}px ${lang} ${type} 1,234,567.89: type word visible, no h-scroll`, async ({
          page,
          isMobile,
        }) => {
          test.skip(!isMobile, 'mobile layout only');
          await page.setViewportSize({ width, height: 800 });
          await setup(page, { fakeOcr: { [`big-${type}.png`]: BIG(type) } }, lang);
          const card = await openReview(page, type);
          const word = card
            .locator('p')
            .first()
            .getByText(
              lang === 'th'
                ? type === 'expense'
                  ? 'รายจ่าย'
                  : 'รายรับ'
                : type === 'expense'
                  ? 'Expense'
                  : 'Income',
              { exact: true },
            );
          await expect(card.locator('p').first()).toContainText('1,234,567.89');
          await fullyVisible(word, page);
          // BUG-016 must stay fixed: the 44px expand button does not cover the amount line.
          const btn = await card.getByRole('button', { name: /^(ย่อ|ขยาย|Collapse|Expand)$/ });
          const b = (await btn.boundingBox())!;
          const amount = (await card.locator('p').first().boundingBox())!;
          expect(b.width).toBeGreaterThanOrEqual(44);
          expect(amount.x + amount.width).toBeLessThanOrEqual(b.x + 0.5);
          await noHorizontalScroll(page);
        });
});

test.describe('OMX-061 AC2–AC4 — text 200% at 390 px', () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile layout only');
    await page.setViewportSize({ width: 390, height: 844 });
    await textScale200(page);
  });

  for (const route of ['', 'transactions', 'transactions/new', 'add', 'settings'])
    test(`AC2: no horizontal scroll on #/${route}`, async ({ page }) => {
      await setup(page);
      await seed(page, [
        tx({ amountSatang: 123456789, payee: 'ร้านอาหารและเครื่องดื่มริมทาง', date: '2026-11-13' }),
        tx({ type: 'income', categoryId: 'salary', amountSatang: 4620000, date: '2026-11-01' }),
      ]);
      await page.goto(`./#/${route}`);
      await expect(page.locator('main')).toBeVisible();
      await page.waitForLoadState('networkidle');
      await noHorizontalScroll(page);
    });

  test('AC2: no horizontal scroll on Review, type word still visible', async ({ page }) => {
    await setup(page, { fakeOcr: { 'big-expense.png': BIG('expense') } });
    const card = await openReview(page, 'expense');
    await fullyVisible(card.locator('p').first().getByText('รายจ่าย', { exact: true }), page);
    await noHorizontalScroll(page);
    await card.getByRole('button', { name: /^(ย่อ|ขยาย)$/ }).click();
    await noHorizontalScroll(page);
  });

  // BUG-023: English labels are longer than Thai — every route must also reflow in EN.
  for (const route of ['', 'transactions', 'transactions/new', 'add', 'settings'])
    test(`AC2 EN (BUG-023): no horizontal scroll on #/${route}`, async ({ page }) => {
      await setup(page, {}, 'en');
      await seed(
        page,
        [
          tx({
            amountSatang: 123456789,
            payee: 'Roadside food and drinks shop',
            date: '2026-11-13',
          }),
          tx({ type: 'income', categoryId: 'salary', amountSatang: 4620000, date: '2026-11-01' }),
        ],
        'en',
      );
      await page.goto(`./#/${route}`);
      await expect(page.locator('main')).toBeVisible();
      await page.waitForLoadState('networkidle');
      await noHorizontalScroll(page);
      // bottom nav items stay inside the viewport
      for (const link of await page.getByRole('navigation').getByRole('link').all()) {
        if (!(await link.isVisible())) continue;
        const b = (await link.boundingBox())!;
        expect(b.x + b.width, 'nav item inside viewport').toBeLessThanOrEqual(390 + 0.5);
      }
    });

  test('AC2 EN (BUG-023): Add with one queued image, then Review', async ({ page }) => {
    await setup(page, { fakeOcr: { 'big-expense.png': BIG('expense') } }, 'en');
    await page.goto('./#/add');
    await page.getByTestId('file-input').setInputFiles([png('big-expense.png', 7)]);
    await expect(page.getByRole('button', { name: /Review \(1 ready\)/ })).toBeVisible();
    await noHorizontalScroll(page);
    await page.getByRole('button', { name: /Review/ }).click();
    await page.getByTestId('review-card').first().waitFor();
    await noHorizontalScroll(page);
  });

  // BUG-023 (reopened): the queue card while slips are being read — title + "Cancel" + the
  // "Loading language model…" notice. The fake engine finishes in ~0.5 s, so the clock is paused
  // to hold the reading state the way real OCR does while the model loads.
  for (const lang of ['en', 'th'] as const)
    test(`AC2 ${lang.toUpperCase()} (BUG-023): Add while reading slips (model loading)`, async ({
      page,
    }) => {
      await page.clock.install({ time: new Date('2026-11-13T10:00:00+07:00') });
      await setup(page, { fakeOcr: { 'big-expense.png': BIG('expense') } }, lang);
      await page.goto('./#/add');
      await expect(page.locator('main')).toBeVisible();
      await page.clock.pauseAt(new Date('2026-11-13T10:00:05+07:00'));
      await page
        .getByTestId('file-input')
        .setInputFiles([png('big-expense.png', 7), png('second.png', 8)]);
      const queue = page.locator('section[aria-labelledby="queue-title"]');
      await expect(
        queue.getByRole('heading', { name: /Reading slips 0\/2|อ่านสลิป.*0\/2/ }),
      ).toBeVisible();
      const cancel = queue.getByRole('button', { name: lang === 'en' ? 'Cancel' : 'ยกเลิก' });
      await expect(cancel).toBeVisible();
      await expect(queue.locator('p').first()).toBeVisible(); // "Loading language model…"
      await noHorizontalScroll(page);
      await fullyVisible(cancel, page);
      await fullyVisible(queue.getByRole('heading'), page);
    });

  test('AC3: transaction row wraps a long Thai title instead of an ellipsis', async ({ page }) => {
    await setup(page);
    await seed(page, [
      tx({
        categoryId: 'food',
        amountSatang: 12000,
        payee: 'ร้านข้าวมันไก่ประตูน้ำเจ้าเก่า',
        date: '2026-11-13',
      }),
    ]);
    await page.goto('./#/transactions');
    const title = page.getByTestId('tx-row').first().getByText('ร้านข้าวมันไก่ประตูน้ำเจ้าเก่า');
    await fullyVisible(title, page);
    const h = await title.evaluate((e) => ({ sh: e.scrollHeight, ch: e.clientHeight }));
    expect(h.sh, 'not clamped vertically').toBeLessThanOrEqual(h.ch + 1);
  });

  test('AC4: toast does not cover the primary action on Add', async ({ page }) => {
    await setup(page);
    await page.goto('./#/add');
    const file = png('dup.png', 3);
    await page.getByTestId('file-input').setInputFiles([file]);
    await page.getByTestId('file-input').setInputFiles([file]);
    const toast = page.getByTestId('toast');
    await expect(toast).toBeVisible();
    const cta = page.getByRole('button', { name: /ตรวจรายการ/ });
    await expect(cta).toBeVisible();
    await cta.scrollIntoViewIfNeeded();
    const a = (await toast.boundingBox())!;
    const b = (await cta.boundingBox())!;
    const overlap =
      a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    expect(overlap, `toast ${JSON.stringify(a)} overlaps CTA ${JSON.stringify(b)}`).toBe(false);
    await noHorizontalScroll(page);
  });
});

/** The text of each rendered line of an element (character ranges grouped by line top). */
async function renderedLines(el: Locator): Promise<string[]> {
  return el.evaluate((root) => {
    const lines: { top: number; text: string }[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = n.textContent ?? '';
      for (let i = 0; i < text.length; i++) {
        const r = document.createRange();
        r.setStart(n, i);
        r.setEnd(n, i + 1);
        const rect = r.getBoundingClientRect();
        if (!rect.width && !rect.height) continue;
        const last = lines[lines.length - 1];
        if (last && Math.abs(last.top - rect.top) < rect.height / 2) last.text += text[i];
        else lines.push({ top: rect.top, text: text[i]! });
      }
    }
    return lines.map((l) => l.text.trim()).filter(Boolean);
  });
}

test.describe('BUG-022 — Home amounts break only after a thousands separator', () => {
  // normal text at the narrow widths QA measured + 200% text at 390px (OMX-061 AC2 scope)
  for (const [width, scale] of [
    [320, '100%'],
    [360, '100%'],
    [390, '100%'],
    [390, '200%'],
  ] as const)
    test(`${width}px text ${scale}: balance, tiles, recent rows never break inside a digit group`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, 'mobile layout only');
      await page.setViewportSize({ width, height: 844 });
      if (scale === '200%') await textScale200(page);
      await setup(page);
      await seed(page, [
        tx({ type: 'income', categoryId: 'salary', amountSatang: 462000000, date: '2026-11-01' }),
        tx({ amountSatang: 1123599988, date: '2026-11-13' }),
      ]);
      await page.goto('./#/');
      const targets = ['balance', 'total-income', 'total-expense'].map((id) => ({
        id,
        el: page.getByTestId(id),
      }));
      for (const [i, el] of (await page.getByTestId('tx-amount').all()).entries())
        targets.push({ id: `tx-amount ${i}`, el });
      expect(targets.length).toBe(5);
      for (const { id, el } of targets) {
        await expect(el).toBeVisible();
        const lines = await renderedLines(el);
        expect(lines.join(''), id).toMatch(/\d,\d{3},\d{3}\.\d{2}$/);
        for (const line of lines.slice(0, -1))
          expect(line, `${id} lines ${JSON.stringify(lines)}`).toMatch(/,$/);
        await fullyVisible(el, page);
      }
      await noHorizontalScroll(page);
    });
});

// BUG-032: the amount in the Review confirm box ("ยอดที่อ่านได้") follows the same rule as BUG-022 —
// it may wrap only after a thousands separator, and the currency word is never split.
test.describe('BUG-032 — Review confirm amount breaks only after a thousands separator', () => {
  const FAKE = {
    'v-big.png': 'โอนเงินสำเร็จ\n13 พ.ย. 69 10:10 น.\nไปยัง\nนาย ทดสอบ สี่\nจำนวน: 1,200,000.00 บาท',
    'v-small.png': 'โอนเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nไปยัง\nGrabFood\nจำนวน: 13.00 บาท',
  };
  for (const width of [320, 390])
    for (const lang of ['th', 'en'] as const)
      test(`${width}px text 200% ${lang}: no break inside a digit group or the currency`, async ({
        page,
        isMobile,
      }) => {
        test.skip(!isMobile, 'mobile layout only');
        await page.setViewportSize({ width, height: 844 });
        await textScale200(page);
        await setup(page, { fakeOcr: FAKE }, lang);
        await page.goto('./#/add');
        await page
          .getByTestId('file-input')
          .setInputFiles(Object.keys(FAKE).map((name, i) => png(name, 60 + i)));
        await page.getByRole('button', { name: /ตรวจรายการ \(2|Review \(2/ }).click();
        const values = page.getByTestId('verify-amount-value');
        await expect(values).toHaveCount(2);
        const currency = lang === 'th' ? 'บาท' : 'THB';
        const seen: string[] = [];
        for (const [i, el] of (await values.all()).entries()) {
          await showSlip(page, i); // OMX-060b: one slip at a time on a phone
          const lines = await renderedLines(el);
          const all = lines.join('');
          seen.push(all);
          expect(all).toMatch(new RegExp(`^(\\d{1,3}(,\\d{3})*\\.\\d{2})${currency}$`));
          expect(
            lines.some((l) => l.includes(currency)),
            `currency in one piece: ${JSON.stringify(lines)}`,
          ).toBe(true);
          // every line that is followed by more digits ends at a group boundary
          for (let i = 0; i < lines.length - 1; i++)
            if (/\d/.test(lines[i + 1]!.replace(currency, '')))
              expect(lines[i], `lines ${JSON.stringify(lines)}`).toMatch(/,$/);
          await fullyVisible(el, page);
        }
        expect(seen.sort()).toEqual([`1,200,000.00${currency}`, `13.00${currency}`].sort());
        await noHorizontalScroll(page);
      });
});
