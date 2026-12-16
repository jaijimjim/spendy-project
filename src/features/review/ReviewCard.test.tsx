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
    origin: 'upload',
    status: 'done',
    progress: 1,
    text,
    parsed,
    draft: draftFromParsed(parsed),
    selected: true,
    amountConfirmed: false,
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

function renderCard(text: string, lang: 'th' | 'en' = 'en') {
  initI18n(lang);
  act(() => useQueueStore.setState({ items: [itemFrom(text)] }));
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

describe('ReviewCard amount confirmation (OMX-060a)', () => {
  // FB-017: a 180.00 slip OCR'd as 13.00 still parses as High — only the user can catch it.
  const MISREAD = 'โอนเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nไปยัง GrabFood\nจำนวน: 13.00 บาท';
  const NO_AMOUNT = 'รายการ\nไปยัง ร้านค้า';
  const item = () => useQueueStore.getState().items[0]!;

  it('shows the read amount large with a question; "Amount matches" confirms (aria-pressed)', () => {
    renderCard(MISREAD);
    const box = screen.getByRole('group', { name: /Does the amount we read match the slip/ });
    expect(box).toHaveTextContent('Amount read');
    expect(screen.getByTestId('verify-amount-value')).toHaveTextContent('13.00');
    const ok = screen.getByRole('button', { name: 'Amount matches — item 1' });
    expect(ok).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(ok);
    expect(item().amountConfirmed).toBe(true);
    expect(ok).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('group', { name: 'Amount confirmed' })).toBeInTheDocument();
    // tap again to undo
    fireEvent.click(ok);
    expect(item().amountConfirmed).toBe(false);
  });

  it('no amount: no "Amount matches", an "Enter amount" action and copy saying what to do', () => {
    renderCard(NO_AMOUNT);
    expect(screen.queryByRole('button', { name: /Amount matches/ })).toBeNull();
    expect(screen.getByRole('button', { name: 'Enter amount — item 1' })).toBeInTheDocument();
    expect(
      screen.getByRole('group', { name: /Couldn’t read the amount — check the slip image/ }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('verify-amount-value')).toHaveTextContent('—');
  });

  it('editing the amount counts as confirmed (AC3) and relabels the value', () => {
    renderCard(MISREAD);
    fireEvent.change(screen.getByLabelText(/Amount \(THB\)/), { target: { value: '180' } });
    expect(item().amountConfirmed).toBe(true);
    expect(screen.getByRole('group', { name: 'Amount confirmed' })).toHaveTextContent(
      'Edited amount',
    );
    expect(screen.getByTestId('verify-amount-value')).toHaveTextContent('180.00');
  });

  it('BUG-026: focusing the amount and leaving without typing does not confirm', () => {
    renderCard(MISREAD);
    const input = screen.getByLabelText(/Amount \(THB\)/);
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(item().amountConfirmed).toBe(false);
    expect(item().draft!.amount).toBe('13.00');
    expect(screen.getByTestId('verify-amount')).toHaveTextContent('Amount read');
    expect(screen.getByRole('button', { name: 'Amount matches — item 1' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('BUG-028: clearing a confirmed amount shows "couldn’t read" again, not "confirmed"', () => {
    renderCard(MISREAD);
    fireEvent.click(screen.getByRole('button', { name: 'Amount matches — item 1' }));
    fireEvent.change(screen.getByLabelText(/Amount \(THB\)/), { target: { value: '' } });
    expect(item().amountConfirmed).toBe(false);
    expect(screen.queryByRole('group', { name: 'Amount confirmed' })).toBeNull();
    expect(screen.getByRole('group', { name: /Couldn’t read the amount/ })).toBeInTheDocument();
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
    expect(screen.getByRole('group', { name: /ยอดที่อ่านได้ ตรงกับสลิปไหม/ })).toHaveTextContent(
      'ยอดที่อ่านได้',
    );
  });
});
