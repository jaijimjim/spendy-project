// ตรวจสูตรใน index.html: node docs/design/bill-split/check-calc.mjs [จำนวนกรณีสุ่ม] [seed]
// 1) เทียบกับ docs/agile/briefs/bill-split-cases.json ทุกชุด  2) สุ่มบิล เทียบกับตัวคำนวณเศษส่วนอีกชุดที่เขียนแยก
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const src = readFileSync(process.env.ENGINE ?? at('./index.html'), 'utf8').match(/\/\* ENGINE-START[\s\S]*?ENGINE-END \*\//)[0];
const Split = new Function(`${src};return Split`)();
const sum = (a) => a.reduce((x, y) => x + y, 0);

// ---------- 1. ตัวอย่างของ PO ----------
const { cases } = JSON.parse(readFileSync(at('../../agile/briefs/bill-split-cases.json'), 'utf8'));
const ME = 'ฉัน';
function billResult(b, want) {
  const c = Split.calc(b), m = Split.money(b, ME), all = {
    subtotalSatang: c.subtotal, itemDiscountSatang: c.itemDisc, personalDiscountSatang: c.personal, billDiscountsSatang: c.discs,
    afterDiscountSatang: c.after, serviceChargeSatang: c.sc, vatSatang: c.vat, vatIncludedInPrices: c.vatIncluded, roundingSatang: c.round,
    totalSatang: c.total, canConfirm: c.ready, reason: c.reason, differenceSatang: c.diff,
    unassigned: c.open.map((i) => b.items[i].name), assignedSatang: c.subtotal - c.openFood, unassignedSatang: c.openFood,
    shares: Object.fromEntries(b.people.map((p) => { const r = c.by[p]; return [p, { foodGrossSatang: r.food, itemDiscountSatang: r.item, personalDiscountSatang: r.coupon, billDiscountSatang: r.disc, chargesAndRoundingSatang: r.sc + r.vat + r.round, totalSatang: r.total }]; })),
    owes: b.people.filter((p) => p !== b.paidBy && c.by[p].total).map((p) => ({ from: p, to: b.paidBy, satang: c.by[p].total })),
    myExpenseSatang: m.expense, receivableSatang: m.receivable,
  };
  for (const k of Object.keys(want)) assert.ok(k in all, `ไม่รู้จักช่อง ${k}`);
  return Object.fromEntries(Object.keys(want).map((k) => [k, all[k]]));
}
let bad = 0;
for (const { id, title, input, expected } of cases) {
  try {
    if (!input.bills) assert.deepEqual(billResult(input, expected), expected);
    else {
      assert.deepEqual(input.bills.map((b, i) => billResult(b, expected.bills[i])), expected.bills);
      const ppl = [...new Set(input.bills.flatMap((b) => b.people))], net = Split.balances(ppl, input.bills, []), of = (f) => Object.fromEntries(ppl.map((p) => [p, f(p)]));
      assert.deepEqual({
        paidSatang: of((p) => sum(input.bills.filter((b) => b.paidBy === p).map((b) => Split.calc(b).total))),
        shareSatang: of((p) => sum(input.bills.map((b) => Split.calc(b).by[p]?.total ?? 0))),
        netSatang: net, transfers: Split.settle(ppl, net), totalSatang: sum(input.bills.map((b) => Split.calc(b).total)),
        myExpenseSatang: sum(input.bills.map((b) => Split.money(b, ME).expense)),
      }, expected.group);
    }
  } catch (e) { bad++; console.error(`ไม่ตรง ${id} ${title}\n${e.message}`); }
}
console.log(`ตัวอย่าง PO: ตรง ${cases.length - bad}/${cases.length} ชุด`);
if (bad) process.exitCode = 1;

// ---------- 2. สุ่ม ----------
const N = Number(process.argv[2] ?? 20000);
let seed = Number(process.argv[3] ?? 20261231);
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (a) => a[int(0, a.length - 1)];
const PPL = ['me', 'a', 'b', 'c', 'd', 'e', 'f', 'g'];
function bill() {
  const people = PPL.slice(0, int(1, 8)), top = rnd() < 0.05 ? 90000000 : 90000;
  const items = Array.from({ length: int(1, 14) }, (_, i) => {
    const eaters = people.filter(() => rnd() < 0.5); if (!eaters.length) eaters.push(pick(people));
    const even = rnd() < 0.7, off = rnd();
    return { name: 'i' + i, unitPriceSatang: int(1, top), qty: int(1, 4), shares: Object.fromEntries(eaters.map((p) => [p, even ? 1 : int(1, 9)])),
      ...(off < 0.15 ? { discountSatang: int(1, 8000) } : off < 0.25 ? { discountBp: int(1, 5000) } : {}) };
  });
  return { people, paidBy: pick(people), items,
    personalDiscountsSatang: rnd() < 0.3 ? { [pick(people)]: int(1, 20000) } : {},
    billDiscounts: Array.from({ length: int(0, 3) }, () => (rnd() < 0.5 ? { percentBp: int(1, 3000) } : { satang: int(1, 8000) })),
    serviceChargeBp: pick([0, 1000, 1000, 500, 1250]), serviceChargeBase: pick(['afterDiscount', 'afterDiscount', 'beforeDiscount']),
    vatMode: pick(['excluded', 'excluded', 'included', 'none']), roundingSatang: rnd() < 0.5 ? int(-99, 99) : 0 };
}
// ตัวคำนวณอีกชุด: เศษส่วนแท้ เขียนจากกติกาใน rules โดยไม่ใช้โค้ดของ index.html
const gcd = (a, b) => (b ? gcd(b, a % b) : a < 0n ? -a : a);
const F = (n, d = 1n) => { n = BigInt(n); d = BigInt(d); const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d), mul = (a, b) => F(a.n * b.n, a.d * b.d);
const cmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x < 0n ? -1 : x > 0n ? 1 : 0; };
const half = (f) => Number((2n * f.n + f.d) / (2n * f.d));
const pct = (v, bp) => half(F(BigInt(v) * BigInt(bp), 10000));
function lr(total, w, cap) {
  const W = w.reduce(add, F(0)); if (!W.n) return w.map(() => 0);
  const q = w.map((x) => mul(F(total), F(x.n * W.d, x.d * W.n))), base = q.map((x) => Number(x.n / x.d)), frac = q.map((x, i) => add(x, F(-base[i])));
  for (let left = total - sum(base); left > 0; left--) {
    let k = -1; frac.forEach((f, i) => { if ((!cap || base[i] < cap[i]) && (k < 0 || cmp(f, frac[k]) > 0)) k = i; });
    base[k]++; frac[k] = F(-1);
  }
  return base;
}
function oracle(b) {
  // ส่วนแบ่งของทุกจานรวมเป็นเศษส่วนแท้ก่อน แล้วปัดครั้งเดียว (กติกาท้าย brief)
  let exFood = b.people.map(() => F(0)), exNet = b.people.map(() => F(0)), gs = 0, vs = 0;
  for (const it of b.items) {
    const w = b.people.map((p) => it.shares[p] ?? 0), W = sum(w), g = it.unitPriceSatang * it.qty, off = Math.min(g, it.discountSatang ?? (it.discountBp ? pct(g, it.discountBp) : 0));
    exFood = exFood.map((x, i) => add(x, F(BigInt(g) * BigInt(w[i]), W))); exNet = exNet.map((x, i) => add(x, F(BigInt(g - off) * BigInt(w[i]), W))); gs += g; vs += g - off;
  }
  const food = lr(gs, exFood), net = lr(vs, exNet, food);   // เพดาน = ค่าอาหาร ส่วนลดรายคนจึงไม่ติดลบ
  const s0 = sum(food); let left = sum(net);
  const w = b.people.map((p, i) => { const r = add(exNet[i], F(-Math.min(net[i], b.personalDiscountsSatang[p] ?? 0))); return r.n > 0n ? r : F(0); });
  left -= Math.min(left, sum(Object.values(b.personalDiscountsSatang)));
  for (const d of b.billDiscounts) left -= Math.min(left, d.percentBp ? pct(left, d.percentBp) : d.satang);
  const before = b.serviceChargeBase === 'beforeDiscount', sc = pct(before ? s0 : left, b.serviceChargeBp), s = before ? exFood : w;
  const total = left + sc + (b.vatMode === 'excluded' ? pct(left + sc, 700) : 0) + b.roundingSatang;
  const part = (amt, v) => { const T = v.reduce(add, F(0)); return T.n ? v.map((x) => mul(F(amt), F(x.n * T.d, x.d * T.n))) : v.map(() => F(0)); };
  const a = part(left, w), c = part(sc, s); let weight = a.map((x, i) => add(x, c[i]));
  if (weight.every((x) => !x.n)) weight = exFood;
  return { total, each: total < 0 ? null : lr(total, weight) };
}

const seen = { discount: 0, coupon: 0, couponOver: 0, scBefore: 0, vatIncluded: 0, roundDown: 0, open: 0 };
let done = 0, groups = 0;
while (done < N) {
  const b = bill(), raw = JSON.stringify(b), o = oracle(b), c = Split.calc(b), tag = `#${done} ${raw}`;
  if (o.total < 0) { assert.equal(c.reason, 'negative'); continue; }
  const each = b.people.map((p) => c.by[p].total);
  assert.equal(c.total, o.total, 'ยอดบิล ' + tag); assert.deepEqual(each, o.each, 'ยอดต่อคน ' + tag);
  assert.equal(sum(each), c.total, 'ผลรวมทุกคน = ยอดบิล ' + tag);
  assert.ok(each.every((x) => Number.isSafeInteger(x) && x >= 0), 'จำนวนเต็ม ไม่ติดลบ ' + tag);
  assert.ok(b.people.every((p) => c.by[p].item >= 0), 'ส่วนลดรายคนไม่ติดลบ ' + tag);
  const col = (k) => sum(b.people.map((p) => c.by[p][k])) + 0;
  assert.deepEqual([col('food'), col('item'), col('coupon') + col('disc'), col('sc'), col('vat'), col('round')],
    [c.subtotal, c.itemDisc, c.personal + sum(c.discs), c.sc, c.vatIncluded ? 0 : c.vat, c.round + 0], 'ที่มาแต่ละช่องรวมเท่าบิล ' + tag);
  for (const p of b.people) { const r = c.by[p]; assert.equal(r.food - r.item - r.coupon - r.disc + r.sc + r.vat + r.round, r.total, 'ที่มารวมเท่ายอดคน ' + tag); }
  assert.deepEqual(Split.calc(b), c, 'รันซ้ำได้ผลเดิม'); assert.equal(JSON.stringify(b), raw, 'ไม่แก้ข้อมูลเข้า');
  const m = Split.money(b, b.paidBy); assert.equal(m.expense + m.receivable, c.total, 'รายจ่ายเรา + รอรับคืน = บิล');
  const h = Split.calc({ ...b, items: b.items.map((x, i) => (i ? x : { ...x, shares: {} })) });
  if (h.total >= 0) assert.equal(sum(b.people.map((p) => h.by[p].total)) + h.openTotal, h.total, 'แจกไม่ครบก็ยังรวมเท่าบิล ' + tag);
  assert.equal(h.ready, false); assert.equal(Split.calc({ ...b, printedTotalSatang: c.total + 1 }).diff, 1); assert.equal(Split.calc({ ...b, printedTotalSatang: c.total + 1 }).ready, false);
  seen.discount += b.billDiscounts.length > 0; seen.coupon += c.personal > 0; seen.couponOver += c.over.length > 0; seen.scBefore += b.serviceChargeBase === 'beforeDiscount' && b.serviceChargeBp > 0;
  seen.vatIncluded += c.vatIncluded; seen.roundDown += b.roundingSatang < 0; seen.open++;
  done++;
  if (done % 4 === 0) {
    const bills = [b, ...Array.from({ length: int(1, 5) }, bill)].filter((x) => oracle(x).total >= 0), net = Split.balances(PPL, bills, []), tr = Split.settle(PPL, net);
    assert.equal(sum(Object.values(net)), 0); assert.ok(tr.length < PPL.length);
    assert.ok(Object.values(Split.balances(PPL, bills, tr)).every((x) => x === 0), 'โอนครบแล้วทุกคนเหลือ 0');
    groups++;
  }
}
assert.deepEqual(['1,234.5', '0.07', '-0.45', '1.234', '', '฿20'].map(Split.parse), [123450, 7, -45, null, null, 2000]);
assert.deepEqual([Split.fmt(123450), Split.fmt(5), Split.fmt(-45)], ['1,234.50', '0.05', '−0.45']);
console.log(`สุ่ม: ผ่าน ${done} บิล, ${groups} กลุ่ม`, seen);
