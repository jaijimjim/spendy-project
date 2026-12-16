/**
 * "−1,234,567.89" with a line-break opportunity after each thousands separator (OMX-061, BUG-022).
 * Pair with `overflow-wrap: normal` so a long amount breaks only between digit groups — never in
 * the middle of a group or the decimals.
 */
import { Fragment } from 'react';

export function AmountText({ text }: { text: string }) {
  return (
    <>
      {text.split(',').map((part, i, all) => (
        <Fragment key={i}>
          {part}
          {i < all.length - 1 && (
            <>
              ,<wbr />
            </>
          )}
        </Fragment>
      ))}
    </>
  );
}
