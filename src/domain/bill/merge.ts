import type { StoredBill } from './stored';

/** Merge by bill id: the newer `updatedAt` wins, on a tie the current one stays (OMX-086 AC4). */
export function mergeBills(
  current: readonly StoredBill[],
  incoming: readonly StoredBill[],
): { merged: StoredBill[]; duplicates: number } {
  const byId = new Map(current.map((b) => [b.id, b]));
  const known = new Set(byId.keys());
  for (const bill of incoming) {
    const old = byId.get(bill.id);
    if (!old || Date.parse(bill.updatedAt) > Date.parse(old.updatedAt)) byId.set(bill.id, bill);
  }
  return {
    merged: [...byId.values()],
    duplicates: incoming.filter((b) => known.has(b.id)).length,
  };
}
