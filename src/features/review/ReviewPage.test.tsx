/**
 * OMX-060a AC5–AC7 (BUG-029 single decision model) on the Review page. Synthetic OCR text only.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { initI18n } from '../../i18n';
import { parseSlip } from '../../domain/slip/parseSlip';
import { draftFromParsed, useQueueStore, type QueueItem } from '../../store/queueStore';
import { useAppStore } from '../../store/appStore';
import { createMemoryStorage } from '../../services/storage';
import { ReviewPage } from './ReviewPage';

const TODAY = '2026-11-13';
const slip = (amount: string, payee: string) =>
  `โอนเงินสำเร็จ\n13 พ.ย. 69 18:20 น.\nไปยัง\n${payee}\n${amount}`;

function q(id: string, text: string, over: Partial<QueueItem> = {}): QueueItem {
  const parsed = parseSlip(text, TODAY);
  return {
    id,
    name: `${id}.png`,
    blob: new Blob(),
    url: '',
    hash: id,
    origin: 'upload',
    status: 'done',
    progress: 100,
    text,
    parsed,
    draft: draftFromParsed(parsed),
    decision: 'pending',
    duplicate: null,
    ...over,
  };
}

function renderPage() {
  const router = createMemoryRouter([{ path: '/add/review', element: <ReviewPage /> }], {
    initialEntries: ['/add/review'],
  });
  return render(<RouterProvider router={router} />);
}

describe('ReviewPage decisions (OMX-060a AC5–AC7)', () => {
  beforeEach(() => {
    initI18n('en');
    useAppStore.setState({
      ready: true,
      transactions: [],
      settings: { language: 'en' },
      storage: createMemoryStorage(),
    });
    act(() =>
      useQueueStore.setState({
        items: [
          q('a', slip('จำนวน: 13.00 บาท', 'GrabFood')),
          q('b', slip('จำนวน: 1.00 บาท', 'นาย ทดสอบ หนึ่ง'), {
            duplicate: { kind: 'possible', existingId: 'queue:x' },
          }),
          q('c', slip('จำนวน:', 'นาง ทดสอบ สาม')),
        ],
      }),
    );
  });

  const save = () => screen.getByTestId('save-confirmed');
  const status = () => screen.getByTestId('confirm-status');

  it('AC5: no checkbox / select all; save count = "confirmed" in the summary (incl. duplicate)', () => {
    renderPage();
    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(screen.queryByRole('button', { name: /Select all/ })).toBeNull();
    expect(status()).toHaveTextContent('0 confirmed · 0 skipped · 3 to check');
    expect(save()).toHaveTextContent('Save 0');
    expect(save()).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Amount matches — item 1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save again, amount matches — item 2' }));
    expect(status()).toHaveTextContent('2 confirmed · 0 skipped · 1 to check');
    expect(save()).toHaveTextContent('Save 2');
  });

  it('AC6: skipped and pending stay in Review after saving', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Amount matches — item 1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Skip for now — item 2' }));
    expect(status()).toHaveTextContent('1 confirmed · 1 skipped · 1 to check');
    fireEvent.click(save());
    expect(useAppStore.getState().transactions.map((t) => t.amountSatang)).toEqual([1300]);
    expect(useQueueStore.getState().items.map((i) => [i.id, i.decision])).toEqual([
      ['b', 'skipped'],
      ['c', 'pending'],
    ]);
    expect(screen.getAllByTestId('review-card')).toHaveLength(2);
  });

  it('AC7: the summary is the only live region; the hint is static and describes the save button', () => {
    const { container } = renderPage();
    const live = container.querySelectorAll('[aria-live], [role="status"], [role="alert"]');
    expect(live).toHaveLength(1);
    expect(live[0]).toBe(status());
    // warnings and the hint are not inside it
    expect(within(status()).queryByText(/won’t be saved/)).toBeNull();
    expect(within(status()).queryByText(/Couldn’t read/)).toBeNull();
    const hint = screen.getByText('Slips you haven’t confirmed won’t be saved');
    expect(save().getAttribute('aria-describedby')).toContain(hint.id);
  });

  it('"Next to check (z)" moves focus to the next pending card', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Amount matches — item 1' }));
    const next = screen.getByRole('button', { name: 'Next to check (2)' });
    // a real click focuses the button first (focus leaves the card)
    const press = () => {
      act(() => next.focus());
      fireEvent.click(next);
    };
    press();
    const cards = screen.getAllByTestId('verify-amount');
    expect(cards[1]).toHaveFocus();
    press();
    expect(cards[2]).toHaveFocus();
    press(); // wraps around to the first pending card
    expect(cards[1]).toHaveFocus();
  });
});
