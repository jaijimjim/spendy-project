/** OMX-086: export → delete all → import brings the bills back. Synthetic data. */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { SAMPLE, seed, setup } from './helpers';
import { sampleBill } from '../../src/domain/bill/__fixtures__/storedBill';

test('bills survive export, delete all and import (OMX-086 AC1, AC4)', async ({ page }) => {
  await setup(page);
  const bills = [sampleBill(), sampleBill({ id: 'b2', name: 'มื้อกลางวันสมมติ', settled: {} })];
  await page.goto('./#/settings');
  await page.evaluate(
    (value) => localStorage.setItem('spendy.bills.v1', value),
    JSON.stringify({ version: 1, bills }),
  );
  await page.reload();
  await expect(page.getByText('บิล 2 ใบ', { exact: false })).toBeVisible();

  await page.getByRole('button', { name: /^ส่งออกข้อมูล/ }).click();
  await expect(page.getByText('ไม่รวมรูปบิล', { exact: false })).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'ดาวน์โหลด' }).click();
  const path = await (await download).path();
  const file = JSON.parse(readFileSync(path, 'utf8'));
  expect(file).toMatchObject({ schemaVersion: 2, bills, groups: [] });

  await page.getByRole('button', { name: 'ลบข้อมูลทั้งหมด' }).click();
  await expect(page.getByRole('dialog')).toContainText('บิล 2 ใบ');
  await page.getByRole('button', { name: 'ลบทั้งหมด' }).click();
  expect(await page.evaluate(() => localStorage.getItem('spendy.bills.v1'))).toBeNull();

  await page.goto('./#/settings');
  for (const round of [1, 2]) {
    await page.getByRole('button', { name: /^นำเข้าข้อมูลสำรอง/ }).click();
    const chooser = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'เลือกไฟล์ JSON' }).click();
    await (await chooser).setFiles(path);
    await expect(page.getByRole('dialog')).toContainText(`ซ้ำ ${round === 1 ? 0 : 2}`);
    await page.getByRole('button', { name: 'นำเข้า', exact: true }).click();
  }
  const stored = await page.evaluate(() => localStorage.getItem('spendy.bills.v1'));
  expect(JSON.parse(stored!).bills).toEqual(bills);
});

test('the export button of the "storage full" banner includes the bills', async ({ page }) => {
  await setup(page);
  await seed(page, SAMPLE);
  const bills = [sampleBill()];
  await page.addInitScript(
    (value) => localStorage.setItem('spendy.bills.v1', value),
    JSON.stringify({ version: 1, bills }),
  );
  await page.goto('./#/bills');
  await expect(page.getByTestId('bill-row')).toBeVisible();
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('quota', 'QuotaExceededError');
    };
  });
  await page.getByTestId('bill-row').click();
  await page.getByRole('button', { name: /แก้บิล/ }).click();
  await page.getByLabel('ชื่อร้านหรือชื่อบิล').fill('ชื่อใหม่');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'ส่งออกข้อมูล' }).click();
  const file = JSON.parse(readFileSync(await (await download).path(), 'utf8'));
  expect(file).toMatchObject({ app: 'spendy-money', schemaVersion: 2, bills, groups: [] });
  expect(file.transactions).toHaveLength(SAMPLE.length);
  // What was typed is still on screen.
  await expect(page.getByLabel('ชื่อร้านหรือชื่อบิล')).toHaveValue('ชื่อใหม่');
});
