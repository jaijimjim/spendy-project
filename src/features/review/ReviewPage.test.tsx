/**
 * OMX-060a AC5–AC7 (BUG-029 single decision model) on the Review page, and OMX-060b one slip at a
 * time on phones. Synthetic OCR text only.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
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

/** jsdom has no matchMedia: stub the ≥1024px desktop query on or off. */
function setDesktop(desktop: boolean) {
  window.matchMedia = ((media: string) => ({
    matches: desktop && media.includes('min-width: 1024px'),
    media,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

function renderPage() {
  const router = createMemoryRouter([{ path: '/add/review', element: <ReviewPage /> }], {
    initialEntries: ['/add/review'],
  });
  return render(<RouterProvider router={router} />);
}

function setup() {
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
}

afterEach(() => {
  delete (window as { matchMedia?: unknown }).matchMedia;
});

describe('ReviewPage decisions, desktop list (OMX-060a AC5–AC7)', () => {
  beforeEach(() => {
    setDesktop(true);
    setup();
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

describe('ReviewPage one slip at a time on a phone (OMX-060b)', () => {
  beforeEach(() => {
    setDesktop(false);
    setup();
  });

  const visibleCards = () => screen.getAllByTestId('review-card').filter((c) => !c.hidden);
  const position = () => screen.getByTestId('review-position');
  const status = () => screen.getByTestId('confirm-status');

  it('AC1/AC4: one slip on screen, a strip of shapes + numbers, "Slip x of n" announced', () => {
    renderPage();
    expect(screen.getAllByTestId('review-card')).toHaveLength(3);
    expect(visibleCards()).toHaveLength(1);
    expect(within(visibleCards()[0]!).getByRole('heading')).toHaveTextContent('Item 1 of 3');
    const strip = screen.getByRole('navigation', { name: 'Slips in this batch' });
    expect(within(strip).getByRole('button', { name: 'Slip 1 — Not checked' })).toHaveAttribute(
      'aria-current',
      'step',
    );
    // duplicate and no-amount slips are marked "needs a check" by shape + word, not colour
    expect(within(strip).getByRole('button', { name: 'Slip 2 — Needs a check' })).toBeVisible();
    expect(within(strip).getByRole('button', { name: 'Slip 3 — Needs a check' })).toBeVisible();
    expect(position()).toHaveTextContent('Slip 1 of 3');
    expect(position()).toHaveAttribute('aria-live', 'polite');
    expect(strip).toHaveTextContent('3 to check');
  });

  it('AC2/AC3: image above the amount box; "Amount matches, next" in the footer moves on', () => {
    renderPage();
    const card = visibleCards()[0]!;
    const image = within(card).getByRole('button', { name: /slip image/i });
    const box = within(card).getByTestId('verify-amount');
    expect(image.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // the amount box keeps "Edit amount"; confirm/skip are the footer's, not repeated in the card
    expect(within(card).queryByRole('button', { name: /^Amount matches/ })).toBeNull();
    expect(within(card).getByRole('button', { name: 'Edit amount — item 1' })).toBeVisible();

    fireEvent.click(
      screen.getByRole('button', { name: 'Amount matches, next 13.00 THB — item 1' }),
    );
    expect(position()).toHaveTextContent('Slip 2 of 3');
    expect(status()).toHaveTextContent('1 confirmed · 0 skipped · 2 to check');
    expect(within(visibleCards()[0]!).getByRole('heading')).toHaveTextContent('Item 2 of 3');
    // duplicate: skipping is the main action, "Save again" the secondary one
    expect(screen.getByRole('button', { name: 'Skip for now — item 2' }).className).toMatch(
      /primary/,
    );
    expect(
      screen.getByRole('button', { name: 'Save again, amount matches 1.00 THB — item 2' }),
    ).toBeVisible();
  });

  it('AC5: after the last decision, the summary "x confirmed · y skipped" comes before saving', () => {
    renderPage();
    fireEvent.click(
      screen.getByRole('button', { name: 'Amount matches, next 13.00 THB — item 1' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Skip for now — item 2' }));
    // no amount: only "Skip" in the footer; "Enter amount" is in the open card
    expect(screen.queryByTestId('step-confirm')).toBeNull();
    expect(screen.getByRole('button', { name: 'Enter amount — item 3' })).toBeVisible();
    expect(screen.queryByTestId('save-confirmed')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Skip for now — item 3' }));

    expect(visibleCards()).toHaveLength(0);
    expect(screen.getByRole('heading', { name: 'Summary before saving' })).toHaveFocus();
    expect(screen.getByTestId('review-summary-counts')).toHaveTextContent(
      '1 confirmed · 2 skipped',
    );
    expect(screen.getByTestId('save-confirmed')).toHaveTextContent('Save 1');
    fireEvent.click(screen.getByTestId('save-confirmed'));
    expect(useAppStore.getState().transactions.map((t) => t.amountSatang)).toEqual([1300]);
    expect(useQueueStore.getState().items.map((i) => [i.id, i.decision])).toEqual([
      ['b', 'skipped'],
      ['c', 'skipped'],
    ]);
  });

  it('the strip and summary rows jump to any slip; a decided slip offers "Next slip"', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Slip 3 — Needs a check' }));
    expect(position()).toHaveTextContent('Slip 3 of 3');
    fireEvent.click(screen.getByRole('button', { name: 'Summary' }));
    expect(position()).toHaveTextContent('Summary before saving');
    expect(screen.getByTestId('review-summary-counts')).toHaveTextContent(
      '0 confirmed · 0 skipped · 3 to check',
    );
    fireEvent.click(
      within(screen.getByTestId('review-summary')).getByRole('button', { name: /Slip 1/ }),
    );
    expect(position()).toHaveTextContent('Slip 1 of 3');
    fireEvent.click(
      screen.getByRole('button', { name: 'Amount matches, next 13.00 THB — item 1' }),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Slip 1 — Confirmed' }));
    expect(screen.getByTestId('step-next')).toHaveTextContent('Next slip');
    // the card itself can still take the confirmation back
    expect(screen.getByRole('button', { name: 'Amount matches — item 1' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('a slip with no amount opens its edit form; one that reads fine stays one tap', () => {
    renderPage();
    const bodies = screen
      .getAllByTestId('review-card')
      .map((c) => c.querySelector<HTMLElement>('[data-expanded]')!);
    expect(bodies[0]!.hidden).toBe(true);
    expect(bodies[2]!.hidden).toBe(false);
  });

  it('BUG-037: a risky slip read after Review opened opens its form; a form the user closed stays closed', () => {
    const items = useQueueStore.getState().items;
    const body = (i: number) =>
      screen.getAllByTestId('review-card')[i]!.querySelector<HTMLElement>('[data-expanded]')!;
    act(() => useQueueStore.setState({ items: items.slice(0, 2) }));
    renderPage();
    act(() => useQueueStore.setState({ items })); // slip 3 (no amount) finishes reading
    expect(body(0).hidden).toBe(true);
    expect(body(2).hidden).toBe(false);

    fireEvent.click(screen.getByRole('button', { name: 'Slip 3 — Needs a check' }));
    fireEvent.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(body(2).hidden).toBe(true);
    act(() => useQueueStore.setState({ items: [...items, q('d', slip('จำนวน:', 'นาย ทดสอบ สี่'))] }));
    expect(body(2).hidden).toBe(true);
    expect(body(3).hidden).toBe(false);
  });

  it('more than 8 slips: previous / next instead of one button per slip', () => {
    act(() =>
      useQueueStore.setState({
        items: Array.from({ length: 9 }, (_, i) =>
          q(`s${i}`, slip(`จำนวน: ${i + 10}.00 บาท`, `ร้าน ${i}`)),
        ),
      }),
    );
    renderPage();
    expect(screen.queryByRole('button', { name: /^Slip 1 —/ })).toBeNull();
    expect(position()).toHaveTextContent('Slip 1 of 9');
    fireEvent.click(screen.getByRole('button', { name: 'Next slip' }));
    expect(position()).toHaveTextContent('Slip 2 of 9');
    fireEvent.click(screen.getByRole('button', { name: 'Previous slip' }));
    expect(position()).toHaveTextContent('Slip 1 of 9');
  });
});

describe('BUG-044 — G-Wallet top-up on the phone', () => {
  const TOP_UP =
    'เติมเงินสำเร็จ\nXXX-X-XX111-1\nเติมเงิน G-Wallet\n(G-WALLET)\nจำนวนเงิน 100.00 บาท\nวันที่ทำรายการ 05 พ.ย. 2569 - 12:41';
  const top = q('t', TOP_UP, { decision: 'skipped' });
  const show = (items: QueueItem[]) => act(() => useQueueStore.setState({ items }));
  beforeEach(() => {
    setDesktop(false);
    setup();
  });

  it('the summary row says why it is skipped; a slip the user skipped has no such reason', () => {
    show([top, q('m', slip('จำนวน: 20.00 บาท', 'GrabFood'), { decision: 'skipped' })]);
    renderPage();
    const summary = within(screen.getByTestId('review-summary'));
    expect(summary.getByTestId('review-summary-counts')).toHaveTextContent(
      '0 confirmed · 2 skipped',
    );
    expect(summary.getByRole('button', { name: /Slip 1/ })).toHaveTextContent(
      'G-Wallet top-up — not an expense',
    );
    expect(summary.getByRole('button', { name: /Slip 2/ })).not.toHaveTextContent('top-up');
  });

  it('a top-up read first does not hold Review on the summary while other slips are still read', () => {
    show([top]);
    renderPage();
    expect(screen.getByTestId('review-summary')).toBeInTheDocument();
    show([top, q('m', slip('จำนวน: 20.00 บาท', 'GrabFood'))]);
    expect(screen.getByTestId('review-position')).toHaveTextContent('Slip 2 of 2');
  });

  it('a summary the user opened stays open when another slip finishes', () => {
    show([top]);
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Summary' }));
    show([top, q('m', slip('จำนวน: 20.00 บาท', 'GrabFood'))]);
    expect(screen.getByTestId('review-summary')).toBeInTheDocument();
  });
});

/** BUG-054: the short word in the step strip (BUG-047) names the date when only the date is doubtful. */
describe('step strip tag for a doubtful date (BUG-054)', () => {
  const tagFor = (date: string, amount: string) => {
    setDesktop(false);
    setup();
    act(() =>
      useQueueStore.setState({
        items: [q('d', `โอนเงินสำเร็จ\n${date}\nไปยัง\nGrabFood\n${amount}`)],
      }),
    );
    renderPage();
    return screen.getByTestId('review-warning-tag');
  };

  it('date only → "Check date"', () => {
    expect(tagFor('ว05พ.ย. 69 14:35 น.', 'จำนวน: 99.00 บาท')).toHaveTextContent('Check date');
  });

  it('amount and date → still "Low confidence"', () => {
    expect(tagFor('ว05พ.ย. 69 14:35 น.', '99.00')).toHaveTextContent('Low confidence');
  });
});
