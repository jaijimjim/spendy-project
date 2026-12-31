import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  draftFromParsed,
  draftToTransaction,
  isItemValid,
  isReadyToSave,
  isRiskySlip,
  useQueueStore,
  type QueueItem,
} from './queueStore';
import { useAppStore } from './appStore';
import { createMemoryStorage } from '../services/storage';
import { parseSlip } from '../domain/slip/parseSlip';

const parsed = parseSlip(
  'โอนเงินสำเร็จ\n13 พ.ย. 69 14:35\nไปยัง GrabFood\nจำนวน: 245.00 บาท\nเลขที่รายการ: ABC123456',
  '2026-11-13',
);
const item = (over: Partial<QueueItem> = {}): QueueItem => ({
  id: 'q1',
  name: 'a.png',
  blob: new Blob(),
  url: 'blob:x',
  hash: 'a'.repeat(64),
  status: 'done',
  progress: 100,
  text: 'x'.repeat(800),
  parsed,
  draft: draftFromParsed(parsed),
  decision: 'confirmed',
  duplicate: null,
  ...over,
});

describe('queue → transaction mapping (OMX-012a AC8)', () => {
  it('builds a slip transaction with hash, ref, confidence and truncated raw text', () => {
    const t = draftToTransaction(item(), 'id1', '2026-11-13T00:00:00Z');
    expect(t).toMatchObject({
      id: 'id1',
      type: 'expense',
      categoryId: 'food',
      amountSatang: 24500,
      date: '2026-11-13',
      time: '14:35',
      payee: 'GrabFood',
      source: 'slip',
      slip: { imageHash: 'a'.repeat(64), refNo: 'ABC123456', confidence: 'high' },
    });
    expect(t.slip!.rawText).toHaveLength(500);
  });

  it('validates drafts', () => {
    expect(isItemValid(item())).toBe(true);
    expect(isItemValid(item({ draft: { ...draftFromParsed(parsed), amount: '' } }))).toBe(false);
  });
});

// OMX-060a — synthetic OCR text only (fake names), mirrors FB-017 (180.00 read as 13.00 with High).
const TODAY = '2026-11-13';
const MISREAD_HIGH = parseSlip(
  'โอนเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nไปยัง GrabFood\nจำนวน: 13.00 บาท',
  TODAY,
);
const NO_AMOUNT = parseSlip('รายการ\nไปยัง ร้านค้า', TODAY);
const UNUSUAL = parseSlip(
  'โอนเงินสำเร็จ\n13 พ.ย. 69 10:00 น.\nไปยัง GrabFood\nจำนวน: 12,500,000.00 บาท',
  TODAY,
);

describe('OMX-060a — risk detection (copy/icon only; nothing is pre-selected)', () => {
  it('High confidence with a plausible amount is not "risky" — but still pending', () => {
    expect(MISREAD_HIGH.confidence).toBe('high');
    expect(isRiskySlip(MISREAD_HIGH)).toBe(false);
  });

  it('no amount / unusual amount / fallback / not-High confidence → risky', () => {
    expect(NO_AMOUNT.flags.noAmount).toBe(true);
    expect(isRiskySlip(NO_AMOUNT)).toBe(true);
    expect(UNUSUAL.flags.amountUnusual).toBe(true);
    expect(isRiskySlip(UNUSUAL)).toBe(true);
    const fallback = { ...MISREAD_HIGH, flags: { ...MISREAD_HIGH.flags, amountFallback: true } };
    expect(isRiskySlip(fallback)).toBe(true);
    expect(isRiskySlip({ ...MISREAD_HIGH, confidence: 'medium' })).toBe(true);
    expect(isRiskySlip({ ...MISREAD_HIGH, confidence: 'low' })).toBe(true);
  });
});

describe('OMX-060a BUG-029 — single decision model: pending | confirmed | skipped', () => {
  const q = (id: string, p = MISREAD_HIGH, over: Partial<QueueItem> = {}): QueueItem =>
    item({
      id,
      hash: id.repeat(64).slice(0, 64),
      parsed: p,
      draft: draftFromParsed(p),
      decision: 'pending',
      ...over,
    });

  beforeEach(() => {
    useAppStore.setState({
      ready: true,
      transactions: [],
      settings: { language: 'th' },
      storage: createMemoryStorage(),
    });
    useQueueStore.setState({ items: [q('a'), q('b'), q('c', NO_AMOUNT)] });
  });

  const get = (id: string) => useQueueStore.getState().items.find((i) => i.id === id)!;
  const ready = () =>
    useQueueStore
      .getState()
      .items.filter(isReadyToSave)
      .map((i) => i.id);

  it('nothing is ready until confirmed; save is refused', () => {
    expect(ready()).toEqual([]);
    expect(useQueueStore.getState().saveConfirmed()).toEqual({ ok: false, saved: 0 });
    expect(useAppStore.getState().transactions).toHaveLength(0);
  });

  it('"ยอดตรง" confirms; tapping again returns to pending; skip and "ตรวจใบนี้"', () => {
    const st = useQueueStore.getState();
    st.setDecision('a', 'confirmed');
    expect(get('a').decision).toBe('confirmed');
    expect(ready()).toEqual(['a']);
    st.setDecision('a', 'pending');
    expect(ready()).toEqual([]);
    st.setDecision('b', 'skipped');
    expect(get('b').decision).toBe('skipped');
    expect(ready()).toEqual([]);
    st.setDecision('b', 'pending');
    expect(get('b').decision).toBe('pending');
  });

  it('a confirmed duplicate counts like any other (AC5: count = confirmed)', () => {
    useQueueStore.setState({
      items: [q('d', MISREAD_HIGH, { duplicate: { kind: 'exact', existingId: 'x' } })],
    });
    useQueueStore.getState().setDecision('d', 'confirmed');
    expect(ready()).toEqual(['d']);
  });

  it('BUG-046: editing never confirms — neither the amount, key by key, nor other fields', () => {
    const st = useQueueStore.getState();
    st.updateDraft('a', { payee: 'ร้านทดสอบ' });
    expect(get('a').decision).toBe('pending');
    for (const amount of ['1', '12', '120', '1200', '12000']) {
      st.updateDraft('c', { amount });
      expect(get('c').decision, amount).toBe('pending');
    }
    expect(ready()).toEqual([]);
  });

  it('BUG-046: a new amount on a confirmed or skipped slip has to be confirmed again', () => {
    const st = useQueueStore.getState();
    st.setDecision('a', 'confirmed');
    st.updateDraft('a', { note: 'x' });
    expect(get('a').decision).toBe('confirmed');
    st.updateDraft('a', { amount: '180' });
    expect(get('a').decision).toBe('pending');
    st.setDecision('b', 'skipped');
    st.updateDraft('b', { amount: '90' });
    expect(get('b').decision).toBe('pending');
  });

  it('editing the amount of a duplicate does not confirm it — "บันทึกซ้ำ ยอดตรง" is explicit', () => {
    useQueueStore.setState({
      items: [q('d', MISREAD_HIGH, { duplicate: { kind: 'possible', existingId: 'x' } })],
    });
    useQueueStore.getState().updateDraft('d', { amount: '180' });
    expect(get('d').decision).toBe('pending');
  });

  it('BUG-026: re-writing the same amount (blur reformat "13.00" → "13.00", "13") changes nothing', () => {
    const st = useQueueStore.getState();
    st.updateDraft('a', { amount: '13.00' });
    expect(get('a').decision).toBe('pending');
    st.updateDraft('a', { amount: '13' });
    expect(get('a').decision).toBe('pending');
    st.setDecision('a', 'confirmed');
    st.updateDraft('a', { amount: '13.00' });
    expect(get('a').decision).toBe('confirmed');
  });

  it('BUG-026: typing an invalid / zero amount does not confirm', () => {
    const st = useQueueStore.getState();
    st.updateDraft('c', { amount: 'abc' });
    expect(get('c').decision).toBe('pending');
    st.updateDraft('c', { amount: '0' });
    expect(get('c').decision).toBe('pending');
  });

  it('BUG-028: clearing or breaking a confirmed amount returns it to pending', () => {
    const st = useQueueStore.getState();
    st.setDecision('a', 'confirmed');
    st.updateDraft('a', { amount: '' });
    expect(get('a').decision).toBe('pending');
    st.setDecision('b', 'confirmed');
    expect(get('b').decision).toBe('confirmed');
    st.updateDraft('b', { amount: '9..0' });
    expect(get('b').decision).toBe('pending');
    expect(ready()).toEqual([]);
  });

  it('cannot confirm a slip without a valid amount', () => {
    useQueueStore.getState().setDecision('c', 'confirmed');
    expect(get('c').decision).toBe('pending');
  });

  it('AC6: saves only confirmed slips; skipped and pending stay in Review', () => {
    const st = useQueueStore.getState();
    st.setDecision('a', 'confirmed');
    st.updateDraft('b', { amount: '180.00' });
    st.setDecision('b', 'confirmed');
    st.setDecision('c', 'skipped');
    expect(useQueueStore.getState().saveConfirmed()).toEqual({ ok: true, saved: 2 });
    const saved = useAppStore
      .getState()
      .transactions.map((t) => t.amountSatang)
      .sort();
    expect(saved).toEqual([1300, 18000]);
    expect(useQueueStore.getState().items.map((i) => [i.id, i.decision])).toEqual([
      ['c', 'skipped'],
    ]);
  });
});

// BUG-044 — synthetic OCR text only.
describe('BUG-044 — G-Wallet top-up starts skipped', () => {
  const TOP_UP = [
    'เติมเงินสำเร็จ',
    'นาย ทดสอบ หนึ่ง',
    'XXX-X-XX111-1',
    'เติมเงิน G-Wallet',
    '(G-WALLET)',
    'จำนวนเงิน 100.00 บาท',
    'วันที่ทำรายการ 05 พ.ย. 2569 - 12:41',
  ].join('\n');
  const PAY =
    'จ่ายเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nG-Wallet ID: 0000\nไปยัง GrabFood\nจำนวน: 40.00 บาท';
  const png = (seed: number) => {
    const bytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, seed]);
    const read = { arrayBuffer: async () => bytes.buffer };
    return { size: 9, type: 'image/png', slice: () => read, ...read } as unknown as Blob;
  };
  /** An expense saved before this fix: it must never be touched (AC6). */
  const OLD = {
    ...draftToTransaction(item(), 'old', '2026-11-01T00:00:00Z'),
    payee: 'เติมเงิน G-Wallet',
  };
  const items = () => useQueueStore.getState().items;
  const saved = () => useAppStore.getState().transactions;

  beforeEach(async () => {
    window.__OMX_TEST__ = { ocr: 'fake', fakeOcr: { 'top.png': TOP_UP, 'pay.png': PAY } };
    vi.stubGlobal(
      'URL',
      Object.assign(URL, { createObjectURL: () => 'blob:x', revokeObjectURL() {} }),
    );
    useAppStore.setState({
      ready: true,
      transactions: [OLD],
      settings: { language: 'th' },
      storage: createMemoryStorage(),
    });
    useQueueStore.setState({ items: [] });
    await useQueueStore.getState().enqueue([
      { name: 'top.png', blob: png(1) },
      { name: 'pay.png', blob: png(2) },
    ]);
    await vi.waitFor(() => expect(items().every((i) => i.status === 'done')).toBe(true), 5000);
  });
  afterEach(() => {
    useQueueStore.getState().clear();
    delete window.__OMX_TEST__;
  });

  it('AC2/AC3/AC6: only the PaoTang payment is saved; the top-up stays and old items are untouched', () => {
    expect(items().map((i) => i.decision)).toEqual(['skipped', 'pending']);
    useQueueStore.getState().setDecision(items()[1]!.id, 'confirmed');
    expect(useQueueStore.getState().saveConfirmed()).toEqual({ ok: true, saved: 1 });
    expect(
      saved()
        .filter((t) => t.id !== 'old')
        .map((t) => t.amountSatang),
    ).toEqual([4000]);
    expect(saved().find((t) => t.id === 'old')).toEqual(OLD);
    expect(items().map((i) => [i.name, i.decision])).toEqual([['top.png', 'skipped']]);
  });

  it('AC2: editing any field, the amount too, does not un-skip it', () => {
    const id = items()[0]!.id;
    useQueueStore.getState().updateDraft(id, { note: 'x' });
    useQueueStore.getState().updateDraft(id, { amount: '250' });
    expect(items()[0]).toMatchObject({ decision: 'skipped', draft: { amount: '250' } });
  });

  it('AC4: counted as an expense by the user, it needs a confirmed amount and is saved as "other"', () => {
    const id = items()[0]!.id;
    const st = useQueueStore.getState();
    st.setDecision(id, 'pending');
    expect(st.saveConfirmed().saved).toBe(0);
    st.setDecision(id, 'confirmed');
    st.updateDraft(id, { amount: '250' });
    expect(items()[0]!.decision).toBe('pending'); // BUG-046 still applies
    st.setDecision(id, 'confirmed');
    expect(st.saveConfirmed().saved).toBe(1);
    expect(saved().find((t) => t.amountSatang === 25000)).toMatchObject({
      type: 'expense',
      categoryId: 'other',
    });
  });
});
