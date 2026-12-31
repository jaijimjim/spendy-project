/**
 * QA's own reading of docs/agile/briefs/bill-split-brief.md, written without the app's code, to
 * compare with what the screens show. Exact fractions; satang are rounded only where money is.
 */
export interface OracleBill {
  id: string;
  name: string;
  date: string;
  status: string;
  wasConfirmed?: boolean;
  people: { id: string; name: string }[];
  paidBy: string | null;
  items: {
    id: string;
    name: string;
    unitPriceSatang: number | null;
    qty: number;
    shares: Record<string, number>;
    discountSatang?: number;
    discountBp?: number;
  }[];
  charges: {
    personalDiscountsSatang?: Record<string, number>;
    billDiscounts?: ({ satang: number } | { percentBp: number })[];
    serviceChargeBp?: number;
    serviceChargeBase?: string;
    vatMode?: string;
    vatBp?: number;
    roundingSatang?: number;
    printedTotalSatang?: number;
  };
  settled: Record<string, { satang: number }>;
}

class Q {
  constructor(
    readonly n: bigint,
    readonly d: bigint = 1n,
  ) {}
  plus = (o: Q) => new Q(this.n * o.d + o.n * this.d, this.d * o.d).low();
  times = (o: Q) => new Q(this.n * o.n, this.d * o.d).low();
  over = (o: Q) => new Q(this.n * o.d, this.d * o.n).low();
  low() {
    let [a, b] = [this.n < 0n ? -this.n : this.n, this.d];
    while (b) [a, b] = [b, a % b];
    return a > 1n ? new Q(this.n / a, this.d / a) : this;
  }
  floor = () => this.n / this.d;
  less = (o: Q) => this.n * o.d < o.n * this.d;
}
const q = (n: number) => new Q(BigInt(n));
const ZERO = q(0);
const add = (list: Q[]) => list.reduce((a, b) => a.plus(b), ZERO);
const plain = (list: number[]) => list.reduce((a, b) => a + b, 0);
const percent = (amount: number, bp: number, of = 10_000) => {
  const x = q(amount * 2)
    .times(q(bp))
    .over(q(of));
  return Number((x.n + x.d) / (2n * x.d)); // half up
};

/** Largest remainder, earlier person first on a tie; nobody above their cap. */
function deal(total: number, parts: Q[], cap?: number[]): number[] {
  const all = add(parts);
  if (all.n === 0n) return parts.map(() => 0);
  const exact = parts.map((p) => p.times(q(total)).over(all));
  const out = exact.map((e) => Number(e.floor()));
  const rest = exact.map((e, i) => e.plus(q(-out[i]!)));
  const order = rest
    .map((_, i) => i)
    .sort((a, b) => {
      if (rest[b]!.less(rest[a]!)) return -1;
      return rest[a]!.less(rest[b]!) ? 1 : a - b;
    });
  for (let left = total - plain(out); left > 0;)
    for (const i of order)
      if (left > 0 && !(cap && out[i]! >= cap[i]!)) {
        out[i]!++;
        left--;
      }
  return out;
}

export type Verdict =
  | { counted: false; why: string }
  | {
      counted: true;
      total: number;
      owed: Record<string, number>;
      toGet: number;
      toPay: number;
    };

/** What the bill comes to, or why it cannot be counted yet. */
export function verdict(bill: OracleBill): Verdict {
  const no = (why: string): Verdict => ({ counted: false, why });
  const c = bill.charges;
  const items = bill.items.filter(
    (i) => i.name.trim() || i.unitPriceSatang !== null || i.discountSatang || i.discountBp,
  );
  if (!items.length) return no('no items');
  if (items.some((i) => i.unitPriceSatang === null)) return no('no price');
  const food = bill.people.map(() => ZERO);
  const net = bill.people.map(() => ZERO);
  let foodSum = 0;
  let netSum = 0;
  let nobody = false;
  for (const item of items) {
    const price = item.unitPriceSatang! * item.qty;
    const off =
      item.discountBp !== undefined ? percent(price, item.discountBp) : (item.discountSatang ?? 0);
    if (off > price) return no('item discount');
    const parts = bill.people.map((p) => item.shares[p.id] ?? 0);
    if (!plain(parts)) {
      if (price) nobody = true;
      continue;
    }
    foodSum += price;
    netSum += price - off;
    parts.forEach((part, i) => {
      const own = q(part).over(q(plain(parts)));
      food[i] = food[i]!.plus(own.times(q(price)));
      net[i] = net[i]!.plus(own.times(q(price - off)));
    });
  }
  if (nobody) return no('nobody');
  const foodSatang = deal(foodSum, food);
  const netSatang = deal(netSum, net, foodSatang);
  const coupons = bill.people.map((p) => c.personalDiscountsSatang?.[p.id] ?? 0);
  if (plain(coupons) > netSum) return no('coupons');
  const used = coupons.map((x, i) => Math.min(x, netSatang[i]!));
  let left = netSum - plain(coupons);
  for (const d of c.billDiscounts ?? []) {
    const off = 'satang' in d ? d.satang : percent(left, d.percentBp);
    if (off > left) return no('bill discount');
    left -= off;
  }
  const before = c.serviceChargeBase === 'beforeDiscount';
  const service = percent(before ? foodSum : left, c.serviceChargeBp ?? 0);
  const mode = c.vatMode ?? 'excluded';
  const vat = mode === 'excluded' ? percent(left + service, c.vatBp ?? 700) : 0;
  const total = left + service + vat + (c.roundingSatang ?? 0);
  if (total < 0) return no('below zero');
  if (total > 9_999_999_999) return no('too large');
  if (c.printedTotalSatang !== undefined && c.printedTotalSatang !== total)
    return no('printed total');
  if (!bill.paidBy) return no('no payer');
  const base = net.map((n, i) => {
    const x = n.plus(q(-used[i]!));
    return x.n > 0n ? x : ZERO;
  });
  const baseSum = add(base);
  const serviceBase = before ? food : base;
  const serviceSum = add(serviceBase);
  let weight = base.map((b, i) =>
    (baseSum.n ? b.times(q(left)).over(baseSum) : ZERO).plus(
      serviceSum.n ? serviceBase[i]!.times(q(service)).over(serviceSum) : ZERO,
    ),
  );
  if (weight.every((w) => w.n === 0n)) weight = food;
  if (total > 0 && weight.every((w) => w.n === 0n)) return no('no weight');
  const parts = deal(total, weight);
  const owed = Object.fromEntries(bill.people.map((p, i) => [p.id, parts[i]!]));
  let toGet = 0;
  let toPay = 0;
  const open = (id: string) => (owed[id] ?? 0) - (bill.settled[id]?.satang ?? 0);
  if (bill.paidBy === 'me')
    for (const p of bill.people) {
      if (p.id === 'me') continue;
      toGet += Math.max(0, open(p.id));
      toPay += Math.max(0, -open(p.id));
    }
  else if (bill.people.some((p) => p.id === 'me')) {
    toPay = Math.max(0, open('me'));
    toGet = Math.max(0, -open('me'));
  }
  return { counted: true, total, owed, toGet, toPay };
}
