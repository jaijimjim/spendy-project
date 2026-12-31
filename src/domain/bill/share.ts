/** Integer-only proportional maths. BigInt keeps the products exact. */

/** Lowest common multiple of positive integers: the shared denominator of per-dish fractions. */
export function lcm(a: bigint, b: bigint): bigint {
  let [x, y] = [a, b];
  while (y) [x, y] = [y, x % y];
  return (a / x) * b;
}

/** amount × numerator / denominator, half-up to 1 satang (non-negative inputs). */
export function mulDivHalfUp(amount: number, numerator: number, denominator: number): number {
  const d = BigInt(denominator);
  return Number((2n * BigInt(amount) * BigInt(numerator) + d) / (2n * d));
}

/**
 * Largest remainder: split `total` (≥ 0) by weight so the parts add up to it exactly.
 * Ties go to the earlier index. All-zero weights give all zeros.
 * With `caps`, no part goes above its cap (the caps must leave room for the whole total).
 */
export function shareByWeight(
  total: number,
  weights: readonly bigint[],
  caps?: readonly number[],
): number[] {
  const whole = weights.reduce((a, b) => a + b, 0n);
  if (whole === 0n) return weights.map(() => 0);
  const amount = BigInt(total);
  const parts = weights.map((w) => (amount * w) / whole);
  const order = weights
    .map((w, i) => ({ i, rest: (amount * w) % whole }))
    .sort((a, b) => (a.rest === b.rest ? a.i - b.i : a.rest > b.rest ? -1 : 1));
  let left = amount - parts.reduce((a, b) => a + b, 0n);
  while (left > 0n) {
    for (const { i } of order) {
      if (left === 0n || (caps && parts[i]! >= BigInt(caps[i]!))) continue;
      parts[i] = parts[i]! + 1n;
      left -= 1n;
    }
  }
  return parts.map(Number);
}
