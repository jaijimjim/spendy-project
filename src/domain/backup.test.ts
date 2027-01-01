import { describe, expect, it } from 'vitest';
import { buildBackup, parseBackup } from './schema';
import { sampleBill } from './bill/__fixtures__/storedBill';
// Written by buildBackup() of origin/main (the released build), synthetic data.
import v1 from '../../tests/fixtures/backup/v1-main.json?raw';

const at = '2026-11-13T03:00:00.000Z';
const parse = (value: unknown) => {
  const text = JSON.stringify(value);
  return parseBackup(text, text.length);
};

describe('backup with bills (OMX-086)', () => {
  it('writes v1 while there are no bills, so released builds can still read it', () => {
    const file = buildBackup([], at, []);
    expect(file.schemaVersion).toBe(1);
    expect(file).not.toHaveProperty('bills');
  });

  it('writes v2 with bills and empty groups, and reads it back whole', () => {
    const bills = [sampleBill(), sampleBill({ id: 'b2' })];
    const tx = parseBackup(v1, v1.length);
    if (!tx.ok) throw new Error('fixture');
    const file = buildBackup(tx.transactions, at, bills);
    expect(file.schemaVersion).toBe(2);
    expect(file.groups).toEqual([]);
    expect(parse(file)).toEqual({ ok: true, transactions: tx.transactions, bills });
  });

  it('still imports a v1 file from the released build, under both app ids', () => {
    for (const text of [v1, v1.replace('"spendy-money"', '"omnitrix-money"')]) {
      const r = parseBackup(text, text.length);
      expect(r.ok && r.bills).toBeUndefined();
      expect(r.ok && r.transactions).toHaveLength(3);
    }
  });

  it('rejects versions and groups this build cannot keep', () => {
    const file = buildBackup([], at, [sampleBill()]);
    expect(parse({ ...file, schemaVersion: 3 })).toEqual({ ok: false, error: 'errorVersion' });
    expect(parse({ ...file, groups: [{ id: 'g' }] })).toEqual({ ok: false, error: 'errorVersion' });
  });

  it('rejects the whole file when one bill in it is damaged', () => {
    const file = buildBackup([], at, [sampleBill()]);
    expect(parse({ ...file, bills: [sampleBill(), {}] })).toEqual({
      ok: false,
      error: 'errorSchema',
    });
    expect(parse({ ...file, bills: undefined })).toEqual({ ok: false, error: 'errorSchema' });
  });
});
