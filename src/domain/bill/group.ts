import { billMoney, calculateBill } from './calculate';
import type { BillInput, BillResult, Transfer } from './types';

export interface GroupSummary {
  paidSatang: Record<string, number>;
  shareSatang: Record<string, number>;
  /** Positive = is owed money, negative = owes. */
  netSatang: Record<string, number>;
  transfers: Transfer[];
  totalSatang: number;
  myExpenseSatang: number;
}

export type GroupOutcome =
  { ok: true; summary: GroupSummary } | { ok: false; billIndexes: number[] };

/** Largest debtor pays largest creditor until everyone is at zero; ties keep name order. */
function settle(people: string[], net: number[]): Transfer[] {
  const rest = [...net];
  const transfers: Transfer[] = [];
  for (;;) {
    const most = Math.max(...rest);
    const least = Math.min(...rest);
    if (!(most > 0 && least < 0)) return transfers;
    const to = rest.indexOf(most);
    const from = rest.indexOf(least);
    const satang = Math.min(most, -least);
    rest[to]! -= satang;
    rest[from]! += satang;
    transfers.push({ from: people[from]!, to: people[to]!, satang });
  }
}

/** Net position over several bills. Every bill must be confirmable. */
export function summarizeGroup(bills: BillInput[], me: string): GroupOutcome {
  const done: { bill: BillInput; result: BillResult }[] = [];
  const blocked: number[] = [];
  bills.forEach((bill, i) => {
    const out = calculateBill(bill);
    if (out.ok && out.result.canConfirm) done.push({ bill, result: out.result });
    else blocked.push(i);
  });
  if (blocked.length) return { ok: false, billIndexes: blocked };

  const people = [...new Set(bills.flatMap((b) => b.people))];
  const paid = people.map((p) =>
    done.reduce((n, d) => n + (d.bill.paidBy === p ? d.result.totalSatang : 0), 0),
  );
  const share = people.map((p) =>
    done.reduce(
      (n, d) => n + (Object.hasOwn(d.result.shares, p) ? d.result.shares[p]!.totalSatang : 0),
      0,
    ),
  );
  const net = paid.map((v, i) => v - share[i]!);
  const byName = (values: number[]) => Object.fromEntries(people.map((p, i) => [p, values[i]!]));

  return {
    ok: true,
    summary: {
      paidSatang: byName(paid),
      shareSatang: byName(share),
      netSatang: byName(net),
      transfers: settle(people, net),
      totalSatang: done.reduce((n, d) => n + d.result.totalSatang, 0),
      myExpenseSatang: done.reduce(
        (n, d) => n + billMoney(d.bill, d.result, me).myExpenseSatang,
        0,
      ),
    },
  };
}
