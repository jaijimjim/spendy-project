/**
 * Review card — payee empty state D1 (OMX-049 AC6). Synthetic OCR text only (fake names).
 */
import { describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { initI18n } from '../../i18n';
import { parseSlip } from '../../domain/slip/parseSlip';
import { draftFromParsed, useQueueStore, type QueueItem } from '../../store/queueStore';
import { ReviewCard } from './ReviewCard';

const TODAY = '2026-11-23';

function itemFrom(text: string): QueueItem {
  const parsed = parseSlip(text, TODAY);
  return {
    id: 'i1',
    name: 'slip.png',
    blob: new Blob(),
    url: '',
    hash: '',
    status: 'done',
    progress: 1,
    text,
    parsed,
    draft: draftFromParsed(parsed),
    decision: 'pending',
    duplicate: null,
  };
}

function Harness() {
  const item = useQueueStore((s) => s.items[0]!);
  return (
    <ReviewCard
      item={item}
      index={1}
      total={1}
      expanded
      onToggle={() => undefined}
      showErrors={false}
      onOpenImage={() => undefined}
      onDiscard={() => undefined}
      onViewExisting={() => undefined}
    />
  );
}

function renderCard(text: string, lang: 'th' | 'en' = 'en', over: Partial<QueueItem> = {}) {
  initI18n(lang);
  act(() => useQueueStore.setState({ items: [{ ...itemFrom(text), ...over }] }));
  return render(<Harness />);
}

const NO_PAYEE = 'ชำระเงินสำเร็จ\n14 พ.ย. 69 10:00 น.\nจำนวน 50.00 บาท';
const ARROW =
  'โอนเงินสำเร็จ\n14 พ.ย. 69 10:00 น.\nXXX-X-X1234-X\n↓\nนาย สมมุติ ใจงาม\nXXX-X-X9876-X\nจำนวน 50.00 บาท';

describe('ReviewCard payee empty state (OMX-049 AC6 / D1)', () => {
  it('expense without payee: info helper linked by aria-describedby + placeholder + collapsed "No payee"', () => {
    renderCard(NO_PAYEE);
    const input = screen.getByLabelText(/Payee \/ source/);
    expect(input).toHaveAttribute('placeholder', 'e.g. noodle shop, employer');
    const helper = screen.getByText('No recipient found on the slip — tap to add');
    expect(input.getAttribute('aria-describedby')).toBe(helper.closest('p')!.id);
    expect(screen.getByTestId('review-payee-line')).toHaveTextContent('No payee');
    // Info style (helper), not the warning style; payee stays optional.
    expect(helper.closest('p')).toHaveClass('helper');
    expect(helper.closest('p')).not.toHaveClass('warnText');
  });

  it('helper disappears once the user types; collapsed line shows the typed payee', () => {
    renderCard(NO_PAYEE);
    const input = screen.getByLabelText(/Payee \/ source/);
    fireEvent.change(input, { target: { value: 'ร้านทดสอบ' } });
    expect(screen.queryByText('No recipient found on the slip — tap to add')).toBeNull();
    expect(input).not.toHaveAttribute('aria-describedby');
    expect(screen.getByTestId('review-payee-line')).toHaveTextContent('ร้านทดสอบ');
  });

  it('payee found (arrow layout): no helper, collapsed line shows the payee', () => {
    renderCard(ARROW);
    expect(screen.getByLabelText(/Payee \/ source/)).toHaveValue('นาย สมมุติ ใจงาม');
    expect(screen.queryByText('No recipient found on the slip — tap to add')).toBeNull();
    expect(screen.getByTestId('review-payee-line')).toHaveTextContent('นาย สมมุติ ใจงาม');
  });

  it('salary slip: no payee helper (not an expense)', () => {
    renderCard('สลิปเงินเดือน\nเงินได้สุทธิ 1,000.00\nวันที่จ่าย 25/10/2569');
    expect(screen.queryByText('No recipient found on the slip — tap to add')).toBeNull();
  });

  it('Thai copy comes from the copy deck', () => {
    renderCard(NO_PAYEE, 'th');
    expect(screen.getByText('ไม่พบชื่อผู้รับในสลิป — แตะเพื่อกรอก')).toBeInTheDocument();
    expect(screen.getByTestId('review-payee-line')).toHaveTextContent('ไม่ระบุผู้รับ');
  });
});

describe('ReviewCard category Medium highlight (OMX-050a AC6 / D2)', () => {
  const BILL_TEXT_ONLY = 'จ่ายบิลสำเร็จ\n14 พ.ย. 69 12:00 น.\nร้านไก่ย่างทดสอบ\nจำนวน 89.00 บาท';

  it('Medium from slip text → warning on the field, linked to the picker via aria-describedby', () => {
    renderCard(BILL_TEXT_ONLY);
    const trigger = screen.getByRole('button', { name: /Category/ });
    const warn = screen.getByText('Check this field');
    expect(trigger.getAttribute('aria-describedby')).toBe(warn.closest('p')!.id);
    expect(trigger).toHaveClass('controlWarn');
  });

  it('category from the payee (High) → no highlight', () => {
    renderCard('โอนเงินสำเร็จ\nไปยัง\nGrabFood\nจำนวน 120.00 บาท');
    const trigger = screen.getByRole('button', { name: /Category/ });
    expect(trigger).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByText('Check this field')).toBeNull();
  });
});

describe('ReviewCard amount confirmation (OMX-060a, BUG-029 single decision)', () => {
  // FB-017: a 180.00 slip OCR'd as 13.00 still parses as High — only the user can catch it.
  const MISREAD = 'โอนเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nไปยัง GrabFood\nจำนวน: 13.00 บาท';
  const NO_AMOUNT = 'รายการ\nไปยัง ร้านค้า';
  const item = () => useQueueStore.getState().items[0]!;
  const group = (name: RegExp | string) => screen.getByRole('group', { name });

  it('AC5: no checkbox on the card', () => {
    renderCard(MISREAD);
    expect(screen.queryByRole('checkbox')).toBeNull();
  });

  it('pending: ○ ask copy, big amount, "Amount matches" · "Edit amount" · "Skip for now"', () => {
    renderCard(MISREAD);
    expect(group(/Check the amount against the slip/)).toHaveTextContent('Amount read');
    expect(screen.getByTestId('verify-amount-value')).toHaveTextContent('13.00');
    expect(screen.getByRole('button', { name: 'Amount matches — item 1' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByRole('button', { name: 'Edit amount — item 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Skip for now — item 1' })).toBeInTheDocument();
  });

  it('confirmed: ✓ copy, filled "Amount matches" pressed; tap again → pending', () => {
    renderCard(MISREAD);
    fireEvent.click(screen.getByRole('button', { name: 'Amount matches — item 1' }));
    expect(item().decision).toBe('confirmed');
    const pressed = screen.getByRole('button', { name: 'Amount matches — item 1' });
    expect(pressed).toHaveAttribute('aria-pressed', 'true');
    expect(pressed).toHaveClass('primary');
    expect(group('Amount confirmed')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Skip for now/ })).toBeNull();
    fireEvent.click(pressed);
    expect(item().decision).toBe('pending');
  });

  it('skipped: ⤼ copy and only "Check this one" (→ pending)', () => {
    renderCard(MISREAD);
    fireEvent.click(screen.getByRole('button', { name: 'Skip for now — item 1' }));
    expect(item().decision).toBe('skipped');
    expect(group('Skipped — not saved this time')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Amount matches/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Check this one — item 1' }));
    expect(item().decision).toBe('pending');
  });

  it('duplicate: "Skip for now" is the primary action, "Save again, amount matches" counts', () => {
    renderCard(MISREAD, 'en', { duplicate: { kind: 'possible', existingId: 'x' } });
    expect(group(/May already be saved/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Skip for now — item 1' })).toHaveClass('primary');
    // spec: a pending duplicate offers only "Save again, amount matches" · "Skip for now"
    expect(screen.queryByRole('button', { name: /Edit amount/ })).toBeNull();
    const again = screen.getByRole('button', { name: 'Save again, amount matches — item 1' });
    expect(again).toHaveClass('secondary');
    fireEvent.click(again);
    expect(item().decision).toBe('confirmed');
    // once confirmed it behaves like any confirmed slip: pressed toggle + "Edit amount"
    expect(screen.getByRole('button', { name: 'Amount matches — item 1' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Edit amount — item 1' })).toBeInTheDocument();
  });

  it('no amount: "Enter amount" + "Skip for now", no "Amount matches"', () => {
    renderCard(NO_AMOUNT);
    expect(screen.queryByRole('button', { name: /Amount matches/ })).toBeNull();
    expect(screen.getByRole('button', { name: 'Enter amount — item 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Skip for now — item 1' })).toBeInTheDocument();
    expect(group(/Couldn’t read the amount — check the slip image/)).toBeInTheDocument();
    expect(screen.getByTestId('verify-amount-value')).toHaveTextContent('—');
  });

  it('BUG-046: editing the amount relabels the value and still waits for "Amount matches"', () => {
    renderCard(MISREAD);
    fireEvent.change(screen.getByLabelText(/Amount \(THB\)/), { target: { value: '180' } });
    expect(item().decision).toBe('pending');
    expect(screen.getByTestId('verify-amount')).toHaveTextContent('Edited amount');
    expect(screen.getByTestId('verify-amount-value')).toHaveTextContent('180.00');
  });

  it('BUG-026: focusing the amount and leaving without typing does not confirm', () => {
    renderCard(MISREAD);
    const input = screen.getByLabelText(/Amount \(THB\)/);
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(item().decision).toBe('pending');
    expect(item().draft!.amount).toBe('13.00');
    expect(screen.getByTestId('verify-amount')).toHaveTextContent('Amount read');
  });

  it('BUG-028: clearing a confirmed amount shows "couldn’t read" again, not "confirmed"', () => {
    renderCard(MISREAD);
    fireEvent.click(screen.getByRole('button', { name: 'Amount matches — item 1' }));
    fireEvent.change(screen.getByLabelText(/Amount \(THB\)/), { target: { value: '' } });
    expect(item().decision).toBe('pending');
    expect(screen.queryByRole('group', { name: 'Amount confirmed' })).toBeNull();
    expect(group(/Couldn’t read the amount/)).toBeInTheDocument();
  });

  it('"Edit amount" moves focus to the amount field', async () => {
    renderCard(MISREAD);
    fireEvent.click(screen.getByRole('button', { name: 'Edit amount — item 1' }));
    await act(() => new Promise((r) => requestAnimationFrame(() => r(undefined))));
    expect(screen.getByLabelText(/Amount \(THB\)/)).toHaveFocus();
  });

  it('Thai copy from the copy deck', () => {
    renderCard(MISREAD, 'th');
    expect(screen.getByRole('button', { name: 'ยอดตรง — รายการ 1' })).toHaveTextContent('ยอดตรง');
    expect(screen.getByRole('button', { name: 'ข้ามไว้ก่อน — รายการ 1' })).toBeInTheDocument();
    expect(group(/ตรวจยอดกับสลิป/)).toHaveTextContent('ยอดที่อ่านได้');
    fireEvent.click(screen.getByRole('button', { name: 'ยอดตรง — รายการ 1' }));
    expect(screen.getByRole('button', { name: 'ยอดตรงแล้ว — รายการ 1' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});

describe('BUG-044 — G-Wallet top-up on the card', () => {
  const TOP_UP =
    'เติมเงินสำเร็จ\nXXX-X-XX111-1\nเติมเงิน G-Wallet\n(G-WALLET)\nจำนวนเงิน 100.00 บาท\nวันที่ทำรายการ 05 พ.ย. 2569 - 12:41';
  const item = () => useQueueStore.getState().items[0]!;

  it('says why it is skipped, shows the amount, and "Count as expense" brings it back', () => {
    renderCard(TOP_UP, 'en', { decision: 'skipped' });
    const box = screen.getByRole('group', { name: /^G-Wallet top-up — not an expense/ });
    expect(box).toHaveTextContent('100.00');
    expect(screen.queryByRole('button', { name: /Check this one|Amount matches/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Count as expense — item 1' }));
    expect(item().decision).toBe('pending');
    // BUG-031: focus goes to the button that replaces it
    expect(screen.getByRole('button', { name: 'Amount matches — item 1' })).toHaveFocus();
    // skipping again gives the same reason and the same way back
    fireEvent.click(screen.getByRole('button', { name: 'Skip for now — item 1' }));
    expect(item().decision).toBe('skipped');
    expect(screen.getByRole('button', { name: 'Count as expense — item 1' })).toHaveFocus();
  });

  it('Thai copy', () => {
    renderCard(TOP_UP, 'th', { decision: 'skipped' });
    expect(screen.getByTestId('verify-amount')).toHaveTextContent(
      'เติม G-Wallet ไม่นับเป็นรายจ่าย จะนับตอนจ่ายผ่าน PaoTang (อย่าลืมเพิ่มสลิป PaoTang)',
    );
    expect(screen.getByRole('button', { name: 'นับเป็นรายจ่าย — รายการ 1' })).toBeInTheDocument();
  });
});

/** BUG-054: the warning names the field that is in doubt, and shows the date that was read. */
describe('ReviewCard names the doubtful field (BUG-054)', () => {
  const slip = (date: string, amount: string) => `โอนเงินสำเร็จ\n${date}\nไปยัง\nGrabFood\n${amount}`;
  const OK_DATE = '05 พ.ย. 69 14:35 น.';
  const BAD_DATE = 'ว05พ.ย. 69 14:35 น.';
  const OK_AMOUNT = 'จำนวน: 99.00 บาท';
  const box = () => screen.getByTestId('verify-amount');
  const describedText = () => {
    const button = screen.getByRole('button', { name: 'ยอดตรง — รายการ 1' });
    return document.getElementById(button.getAttribute('aria-describedby')!)!.textContent!;
  };

  it('date only (unsure): says date, not amount, and shows the date in the box', () => {
    renderCard(slip(BAD_DATE, OK_AMOUNT), 'th');
    expect(box()).toHaveTextContent('ไม่แน่ใจวันที่');
    expect(box()).not.toHaveTextContent('ไม่แน่ใจยอด');
    expect(describedText()).toMatch(/ไม่แน่ใจวันที่.*วันที่ที่อ่านได้: .*5 พ\.ย\./);
  });

  it('date only (not found): says today is used', () => {
    renderCard(slip('', OK_AMOUNT), 'th');
    expect(describedText()).toMatch(/ไม่แน่ใจวันที่.*ไม่พบวันที่ในสลิป ใช้วันนี้: /);
    expect(box()).not.toHaveTextContent('ไม่แน่ใจยอด');
  });

  it('amount and date: says both', () => {
    renderCard(slip(BAD_DATE, '99.00'), 'th');
    expect(describedText()).toContain('ไม่แน่ใจยอดและวันที่');
  });

  it('unusual amount and date: keeps the unusual-amount warning and adds the date', () => {
    renderCard(slip(BAD_DATE, 'จำนวน: 20,000,000.00 บาท'), 'th');
    expect(describedText()).toMatch(/ยอดนี้ดูผิดปกติ .*ตรวจวันที่ด้วย/);
  });

  it('no amount and date: says both', () => {
    renderCard(slip(BAD_DATE, 'จำนวน:'), 'th');
    expect(box()).toHaveTextContent(/อ่านยอดไม่ได้ .*ตรวจวันที่ด้วย/);
  });

  it('a duplicate with a doubtful date still shows the date', () => {
    renderCard(slip(BAD_DATE, OK_AMOUNT), 'th', {
      duplicate: { kind: 'possible', existingId: 'x' },
    });
    expect(box()).toHaveTextContent(/อาจซ้ำ.*ตรวจวันที่ด้วย/);
    expect(box()).toHaveTextContent('วันที่ที่อ่านได้: ');
    expect(screen.getByRole('button', { name: /^แก้วันที่/ })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/^วันที่/), { target: { value: '2026-11-04' } });
    expect(box()).toHaveTextContent('อาจซ้ำ');
    expect(box()).not.toHaveTextContent('ตรวจวันที่ด้วย');
    expect(screen.queryByRole('button', { name: /^แก้วันที่/ })).toBeNull();
  });

  it('amount only: the amount warning is unchanged and no date line is added', () => {
    renderCard(slip(OK_DATE, '99.00'), 'th');
    expect(describedText()).toContain('ไม่แน่ใจยอดนี้');
    expect(box()).not.toHaveTextContent('วันที่');
  });

  it('once the user sets the date, the date warning leaves the box', () => {
    renderCard(slip(BAD_DATE, OK_AMOUNT), 'th');
    fireEvent.change(screen.getByLabelText(/^วันที่/), { target: { value: '2026-11-04' } });
    expect(box()).toHaveTextContent('ตรวจยอดกับสลิป');
    expect(box()).not.toHaveTextContent('วันที่ที่อ่านได้');
  });
});
