import { beforeEach, describe, expect, it } from 'vitest';
import {
  draftFromParsed,
  draftToTransaction,
  initiallySelected,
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
  origin: 'upload',
  status: 'done',
  progress: 100,
  text: 'x'.repeat(800),
  parsed,
  draft: draftFromParsed(parsed),
  selected: true,
  amountConfirmed: true,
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

describe('OMX-060a AC1 — risky slips start unticked', () => {
  it('High confidence with a plausible amount is ticked (but still needs confirming)', () => {
    expect(MISREAD_HIGH.confidence).toBe('high');
    expect(isRiskySlip(MISREAD_HIGH)).toBe(false);
    expect(initiallySelected(MISREAD_HIGH, null)).toBe(true);
  });

  it('no amount / unusual amount / fallback / not-High confidence → unticked', () => {
    expect(NO_AMOUNT.flags.noAmount).toBe(true);
    expect(initiallySelected(NO_AMOUNT, null)).toBe(false);
    expect(UNUSUAL.flags.amountUnusual).toBe(true);
    expect(initiallySelected(UNUSUAL, null)).toBe(false);
    const fallback = { ...MISREAD_HIGH, flags: { ...MISREAD_HIGH.flags, amountFallback: true } };
    expect(isRiskySlip(fallback)).toBe(true);
    expect(isRiskySlip({ ...MISREAD_HIGH, confidence: 'medium' })).toBe(true);
    expect(isRiskySlip({ ...MISREAD_HIGH, confidence: 'low' })).toBe(true);
  });

  it('a duplicate stays unticked even when safe (OMX-011)', () => {
    expect(initiallySelected(MISREAD_HIGH, { kind: 'exact', existingId: 'x' })).toBe(false);
  });
});

describe('OMX-060a AC2/AC3 — confirm before save', () => {
  const q = (id: string, p = MISREAD_HIGH, over: Partial<QueueItem> = {}): QueueItem =>
    item({
      id,
      hash: id.repeat(64).slice(0, 64),
      parsed: p,
      draft: draftFromParsed(p),
      selected: initiallySelected(p, null),
      amountConfirmed: false,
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

  it('nothing is ready until confirmed; save is refused', () => {
    expect(useQueueStore.getState().items.filter(isReadyToSave)).toHaveLength(0);
    expect(useQueueStore.getState().saveSelected()).toEqual({ ok: false, saved: 0 });
    expect(useAppStore.getState().transactions).toHaveLength(0);
  });

  it('"ยอดตรง" confirms and ticks; un-confirming keeps it out of the save', () => {
    const st = useQueueStore.getState();
    st.setSelected('a', false);
    st.confirmAmount('a', true);
    expect(get('a')).toMatchObject({ amountConfirmed: true, selected: true });
    expect(isReadyToSave(get('a'))).toBe(true);
    st.confirmAmount('a', false);
    expect(isReadyToSave(get('a'))).toBe(false);
  });

  it('confirming a duplicate does not tick it', () => {
    useQueueStore.setState({
      items: [
        q('d', MISREAD_HIGH, { duplicate: { kind: 'exact', existingId: 'x' }, selected: false }),
      ],
    });
    useQueueStore.getState().confirmAmount('d', true);
    expect(get('d')).toMatchObject({ amountConfirmed: true, selected: false });
  });

  it('editing the amount counts as confirmed (AC3); other fields do not', () => {
    const st = useQueueStore.getState();
    st.updateDraft('a', { payee: 'ร้านทดสอบ' });
    expect(get('a').amountConfirmed).toBe(false);
    st.updateDraft('c', { amount: '12000' });
    expect(get('c')).toMatchObject({ amountConfirmed: true, selected: true });
  });

  it('BUG-026: re-writing the same amount (blur reformat "13.00" → "13.00", "13") is not a confirmation', () => {
    const st = useQueueStore.getState();
    st.updateDraft('a', { amount: '13.00' });
    expect(get('a').amountConfirmed).toBe(false);
    st.updateDraft('a', { amount: '13' });
    expect(get('a').amountConfirmed).toBe(false);
    st.updateDraft('a', { amount: '180' });
    expect(get('a').amountConfirmed).toBe(true);
  });

  it('BUG-026: typing an invalid / zero amount does not confirm', () => {
    const st = useQueueStore.getState();
    st.updateDraft('c', { amount: 'abc' });
    expect(get('c').amountConfirmed).toBe(false);
    st.updateDraft('c', { amount: '0' });
    expect(get('c').amountConfirmed).toBe(false);
  });

  it('BUG-028: clearing or breaking a confirmed amount makes it unconfirmed again', () => {
    const st = useQueueStore.getState();
    st.confirmAmount('a', true);
    st.updateDraft('a', { amount: '' });
    expect(get('a').amountConfirmed).toBe(false);
    st.updateDraft('b', { amount: '90' });
    expect(get('b').amountConfirmed).toBe(true);
    st.updateDraft('b', { amount: '9..0' });
    expect(get('b').amountConfirmed).toBe(false);
    expect(useQueueStore.getState().items.filter(isReadyToSave)).toHaveLength(0);
  });

  it('saves only confirmed + ticked slips; the rest stay in Review', () => {
    const st = useQueueStore.getState();
    st.confirmAmount('a', true);
    st.updateDraft('b', { amount: '180.00' });
    expect(useQueueStore.getState().saveSelected()).toEqual({ ok: true, saved: 2 });
    const saved = useAppStore
      .getState()
      .transactions.map((t) => t.amountSatang)
      .sort();
    expect(saved).toEqual([1300, 18000]);
    expect(useQueueStore.getState().items.map((i) => i.id)).toEqual(['c']);
  });
});
