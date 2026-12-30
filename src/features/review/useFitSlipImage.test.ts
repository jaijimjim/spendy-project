import { describe, expect, it } from 'vitest';
import { MIN_IMAGE_PX, fitImageHeight } from './useFitSlipImage';

describe('fitImageHeight (BUG-036)', () => {
  const room = { limit: 700, imageTop: 180, boxBelow: 200, amountBelow: 80 };

  it('leaves room for the whole amount box when the image stays readable', () => {
    expect(fitImageHeight(room)).toBe(312);
  });
  it('on a short screen keeps at least the amount above the footer', () => {
    expect(fitImageHeight({ ...room, limit: 500 })).toBe(232);
  });
  it('gives up (null) when even the amount alone leaves no readable image', () => {
    expect(fitImageHeight({ ...room, limit: 268 + MIN_IMAGE_PX - 1 })).toBeNull();
    expect(fitImageHeight({ ...room, limit: 268 + MIN_IMAGE_PX })).toBe(MIN_IMAGE_PX);
  });
});
