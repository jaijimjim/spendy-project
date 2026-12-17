/** OMX-058 AC6/AC7: taxonomy v2 is backward compatible and reaches CSV / filters. */
import { describe, expect, it } from 'vitest';
import { buildBackup, parseBackup, parseEnvelope } from './schema';
import { categoriesFor } from './categories';
import { toCsv } from './csv';
import type { Transaction } from './types';

const tx = (id: string, categoryId: Transaction['categoryId']): Transaction => ({
  id,
  type: 'expense',
  categoryId,
  amountSatang: 3000,
  date: '2026-11-12',
  source: 'manual',
  createdAt: '2026-11-12T10:00:00.000Z',
  updatedAt: '2026-11-12T10:00:00.000Z',
});

describe('OMX-058 taxonomy v2', () => {
  it('AC1: donation and travel sit before `other`, which stays last; income unchanged', () => {
    const expense = categoriesFor('expense');
    expect(expense.slice(-3)).toEqual(['donation', 'travel', 'other']);
    expect(categoriesFor('income')).toEqual(['salary', 'other_income']);
  });

  it('AC6: a pre-v2 backup (incl. legacy omnitrix-money) imports unchanged', () => {
    const old = {
      app: 'omnitrix-money',
      schemaVersion: 1,
      exportedAt: 'x',
      transactions: [tx('a', 'other')],
    };
    const text = JSON.stringify(old);
    const r = parseBackup(text, text.length);
    expect(r).toEqual({ ok: true, transactions: [tx('a', 'other')] });
  });

  it('AC6: a backup with donation / travel round-trips; envelope with them loads', () => {
    const txs = [tx('d', 'donation'), tx('t', 'travel')];
    const text = JSON.stringify(buildBackup(txs, '2026-12-17T00:00:00.000Z'));
    expect(parseBackup(text, text.length)).toEqual({ ok: true, transactions: txs });
    const env = { version: 1, transactions: txs, settings: { language: 'th' } };
    expect(parseEnvelope(env)?.transactions).toEqual(txs);
  });

  it('AC7: CSV uses the localized category names', () => {
    const csv = toCsv([tx('d', 'donation'), tx('t', 'travel')], (id) =>
      id === 'donation' ? 'บริจาค' : id === 'travel' ? 'ท่องเที่ยว' : id,
    );
    expect(csv).toContain('บริจาค');
    expect(csv).toContain('ท่องเที่ยว');
  });
});
