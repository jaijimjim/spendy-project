import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { AmountText } from './AmountText';

describe('AmountText (BUG-022)', () => {
  it('adds a break opportunity only after each thousands separator', () => {
    const { container } = render(
      <span>
        <AmountText text="−11,235,999.88" />
      </span>,
    );
    expect(container.textContent).toBe('−11,235,999.88');
    expect(container.querySelectorAll('wbr')).toHaveLength(2);
    expect(container.innerHTML).toBe('<span>−11,<wbr>235,<wbr>999.88</span>');
  });

  it('no separator → no <wbr>', () => {
    const { container } = render(<AmountText text="999.88" />);
    expect(container.querySelectorAll('wbr')).toHaveLength(0);
  });
});
