/** BUG-062: at 200% text the whole date shows, and the date badge keeps a gap below. */
import { expect, test } from '@playwright/test';
import { makePng, setup, showSlip } from './helpers';

const TEXT = 'โอนเงินสำเร็จ\nว05พ.ย. 69 14:35 น.\nไปยัง\nร้านทดสอบ\nจำนวน: 99.00 บาท';

for (const width of [320, 360, 412, 1280])
  test(`BUG-062 — ${width}px at 200%: date field and badge`, async ({ page, isMobile }) => {
    test.skip(isMobile !== width < 1024, 'one layout per project');
    await page.setViewportSize({ width, height: 900 });
    await setup(page, { fakeOcr: { 's.png': TEXT } });
    await page.addInitScript(() => {
      document.addEventListener('DOMContentLoaded', () => {
        document.documentElement.style.fontSize = '200%';
      });
    });
    await page.goto('./#/add');
    await page
      .getByTestId('file-input')
      .setInputFiles({ name: 's.png', mimeType: 'image/png', buffer: makePng(31, 24) });
    await page.getByRole('button', { name: /ตรวจรายการ \(1/ }).click();
    await showSlip(page, 0);
    const card = page.getByTestId('review-card');
    await card.getByRole('button', { name: /^แก้วันที่/ }).click();
    const sizes = await card.locator('input[type=date]').evaluate((input: HTMLInputElement) => {
      // the width the browser needs for the whole date and its picker icon
      const probe = input.cloneNode() as HTMLInputElement;
      probe.value = input.value;
      probe.style.cssText = 'position:absolute;width:max-content;flex:none';
      input.parentElement!.append(probe);
      const need = probe.getBoundingClientRect().width;
      probe.remove();
      const box = input.parentElement!.getBoundingClientRect();
      const badge = input.parentElement!.querySelector('span')!.getBoundingClientRect();
      return {
        need,
        have: input.getBoundingClientRect().width,
        below: box.bottom - badge.bottom,
      };
    });
    expect(sizes.have).toBeGreaterThanOrEqual(sizes.need - 0.5);
    expect(sizes.below).toBeGreaterThanOrEqual(4);
  });
