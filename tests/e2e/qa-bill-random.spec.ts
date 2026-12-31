/**
 * QA: random taps on a confirmed, partly paid-back bill through the real screens. Every return to
 * the list must match QA's own calculation from the stored bill and the summary page, or say that
 * the bill is unfinished. Runs are fixed by RANDOM_SEED; RANDOM_MINUTES makes it longer.
 */
import { expect, test, type Page } from '@playwright/test';
import { setup } from './helpers';
import { verdict, type OracleBill } from './qa-bill-oracle';

const SEED = Number(process.env.RANDOM_SEED ?? 20261231);
const MINUTES = Number(process.env.RANDOM_MINUTES ?? 0.4);
const AT = '2026-11-10T03:00:00.000Z';

function random(seed: number) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (a: number, b: number) => a + Math.floor(next() * (b - a + 1));
  return { int, pick: <T>(list: readonly T[]) => list[int(0, list.length - 1)]! };
}
type Random = ReturnType<typeof random>;

const baht = (satang: number) =>
  (satang / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function startBill({ int, pick }: Random): OracleBill & Record<string, unknown> {
  const people = [
    { id: 'me', name: '' },
    { id: 'a', name: 'เอ' },
    { id: 'b', name: 'บี' },
    { id: 'c', name: 'ซี' },
  ].slice(0, int(2, 4));
  const bill = {
    id: 'x',
    groupId: null,
    name: 'บิลสมมติ',
    date: '2026-11-10',
    status: 'confirmed',
    people,
    paidBy: pick(['me', 'me', 'a']),
    items: ['ปลา', 'ชา', 'ข้าว'].slice(0, int(1, 3)).map((name, i) => ({
      id: `i${i}`,
      name,
      unitPriceSatang: int(1000, 90_000),
      qty: int(1, 3),
      shares: Object.fromEntries(people.map((p) => [p.id, int(1, 4)])),
    })),
    charges: { vatMode: pick(['none', 'included', 'excluded']) },
    settled: {} as Record<string, { satang: number; at: string }>,
    createdAt: AT,
    updatedAt: AT,
  };
  const start = verdict(bill);
  if (!start.counted) throw new Error(start.why);
  const payer = bill.paidBy;
  const debtor = payer === 'me' ? 'a' : 'me';
  bill.settled[debtor] = { satang: pick([start.owed[debtor]!, int(100, 9000)]), at: AT };
  return bill;
}

class Walker {
  log: string[] = [];
  counts = { taps: 0, hub: 0, counted: 0, unfinished: 0, undo: 0, twice: 0, stillAddsUp: 0 };
  constructor(
    readonly page: Page,
    readonly r: Random,
  ) {}
  main = () => this.page.locator('main');
  sheet = () => this.page.locator('dialog[open]').last();
  toast = () => this.page.getByTestId('toast');
  button = (name: string) => this.main().getByRole('button', { name, exact: true });
  field = (name: string) => this.main().getByLabel(name, { exact: true });
  disk = () =>
    this.page.evaluate(
      () => JSON.parse(localStorage.getItem('spendy.bills.v1')!).bills[0],
    ) as Promise<OracleBill>;

  async tap(what: string, act: () => Promise<unknown>) {
    this.log.push(what);
    this.counts.taps++;
    await act();
  }
  /** A closing sheet steps back in the history, and one opens by itself for a single person. */
  async closeSheet() {
    await this.page.waitForTimeout(60);
    if (await this.page.locator('dialog[open]').count()) await this.page.keyboard.press('Escape');
    await expect(this.page.locator('dialog[open]')).toHaveCount(0);
    await this.page.waitForTimeout(60);
  }
  /** The part of a bill that money depends on. */
  money = (b: OracleBill) => {
    const kept = (r: Record<string, number>) =>
      Object.fromEntries(
        Object.entries(r)
          .filter(([, v]) => v)
          .sort(),
      );
    return {
      people: b.people.map((p) => p.id).sort(),
      paidBy: b.paidBy,
      items: b.items.map((i) => ({ ...i, shares: kept(i.shares) })),
      settled: Object.fromEntries(
        Object.entries(b.settled)
          .map(([k, v]) => [k, v.satang])
          .sort(),
      ),
      charges: {
        ...b.charges,
        personalDiscountsSatang: kept(b.charges.personalDiscountsSatang ?? {}),
      },
    };
  };
  /** After a change with an undo message: sometimes take it back, and compare. */
  async maybeUndo(before: OracleBill) {
    const undo = this.toast().getByRole('button', { name: 'เลิกทำ' });
    if (this.r.int(0, 1) || !(await undo.count())) return;
    await this.tap('undo', () => undo.click());
    this.counts.undo++;
    await this.page.waitForTimeout(30);
    expect(this.money(await this.disk()), 'undo gives everything back').toEqual(this.money(before));
  }

  async items() {
    const { page, r } = this;
    if (!page.url().includes('step=items')) await page.goto('./#/bills/x?step=items');
    await this.field('ชื่อร้านหรือชื่อบิล').waitFor();
    const rows = page.getByTestId('bill-item');
    const openRow = async () => {
      const n = await rows.count();
      if (!n) return false;
      const head = rows
        .nth(r.int(0, n - 1))
        .getByRole('button')
        .first();
      if ((await head.getAttribute('aria-expanded')) !== 'true')
        await this.tap('open row', () => head.click());
      return true;
    };
    const type = (label: string, texts: string[]) => async () => {
      const text = r.pick(texts);
      await this.tap(`${label} "${text}"`, async () => {
        await this.field(label).click();
        await page.keyboard.press('ControlOrMeta+a');
        if (text) await page.keyboard.type(text);
        else await page.keyboard.press('Backspace');
      });
    };
    const amount = () => (r.int(100, 90_000) / 100).toFixed(2);
    const discount = async (scope: string) => {
      await this.tap(`discount ${scope}`, () => this.button('เพิ่มส่วนลด').click());
      await this.sheet().getByRole('button', { name: scope, exact: true }).click();
      const group = this.sheet().getByRole('group', { name: /เลือก/ });
      if (scope !== 'ทั้งบิล') {
        const n = await group.getByRole('button').count();
        const last = scope === 'ของคนเดียว' ? n - 2 : n - 1; // the last one opens the people
        if (last < 0) return page.keyboard.press('Escape');
        await group.getByRole('button').nth(r.int(0, last)).click();
      }
      const pct = scope !== 'ของคนเดียว' && r.int(0, 1);
      if (pct) await this.sheet().getByRole('button', { name: 'เปอร์เซ็นต์' }).click();
      const text = pct ? r.pick(['5', '12.5', '100', '101']) : r.pick(['10', '33.33', '1000', 'x']);
      this.log.push(`  ${text}${pct ? '%' : ''}`);
      await this.sheet().getByRole('textbox').fill(text);
      await this.sheet().getByRole('button', { name: 'เพิ่มส่วนลด', exact: true }).click();
      if (await page.locator('dialog[open]').count()) await page.keyboard.press('Escape');
    };
    const acts: (() => Promise<unknown>)[] = [
      async () =>
        (await openRow()) &&
        type('ราคาต่อหน่วย (บาท)', [amount(), amount(), amount(), '0', '', '1.234'])(),
      async () => (await openRow()) && type('จำนวน', ['1', '2', '3', '12', '1000', '', '0'])(),
      type('ชื่อร้านหรือชื่อบิล', ['ก', 'ร้านใหม่', '']),
      type('เศษที่ร้านปัด (+/−)', ['', '0.25', '-0.50', '-', '1.555', '30']),
      () => this.tap('flip sign', () => this.button('สลับบวกหรือลบ').click()),
      async () => {
        const v = verdict({
          ...(await this.disk()),
          charges: { ...(await this.disk()).charges, printedTotalSatang: undefined },
        });
        await type('ยอดสุทธิในบิล', [
          '',
          '',
          v.counted ? (v.total / 100).toFixed(2) : '',
          '500',
          '1.234',
        ])();
      },
      async () => {
        const use = this.button('ใส่เป็นเศษปัด');
        if (await use.count()) await this.tap('use as rounding', () => use.click());
      },
      async () => {
        await this.tap('add item', () => this.button('เพิ่มรายการ').click());
        if (r.int(0, 2)) await type('ราคาต่อหน่วย (บาท)', [amount(), '0'])();
      },
      async () => {
        if (!(await openRow())) return;
        const before = await this.disk();
        await this.tap('delete item', () => this.button('ลบรายการ').click());
        await this.maybeUndo(before);
      },
      () => discount('ทั้งบิล'),
      () => discount('บางรายการ'),
      () => discount('ของคนเดียว'),
      async () => {
        const all = this.main().getByRole('button', { name: /^ลบ(ส่วนลด|คูปอง)/ });
        const n = await all.count();
        if (n) await this.tap('remove discount', () => all.nth(r.int(0, n - 1)).click());
      },
      () => this.tap('service', () => this.main().getByRole('switch').click()),
      async () => {
        if (!(await this.field('อัตรา %').count())) return;
        if (r.int(0, 1)) return type('อัตรา %', ['5', '12.5', '150', '', '0'])();
        const name = r.pick(['คิดหลังส่วนลด', 'คิดก่อนส่วนลด']);
        await this.tap(name, () => this.button(name).click());
      },
      () => {
        const name = r.pick(['บวกเพิ่ม', 'รวมในราคาแล้ว', 'ไม่มี']);
        return this.tap(`vat ${name}`, () => this.button(name).click());
      },
    ];
    for (let i = r.int(1, 5); i > 0; i--) {
      await r.pick(acts)();
      await this.closeSheet();
    }
    if (!(await this.main().locator('[aria-invalid=true]').count())) {
      // What is on screen is what is stored.
      const v = verdict(await this.disk());
      if (v.counted) await expect(page.getByTestId('bill-computed')).toHaveText(baht(v.total));
    }
  }

  async assign() {
    const { page, r } = this;
    await page.goto('./#/bills/x?step=assign');
    const dishes = page.getByTestId('bill-dish');
    const tray = page.getByRole('group', { name: 'กำลังแจกให้' });
    await tray.waitFor();
    await this.closeSheet();
    const n = await dishes.count();
    const people = async () => {
      if (!(await page.locator('dialog[open]').count()))
        await this.tap('people', () => this.button('คน').click());
      await this.sheet().getByLabel('เพิ่มชื่อใหม่').waitFor();
    };
    const acts: (() => Promise<unknown>)[] = [
      async () => {
        const all = tray.getByRole('button');
        // By key: a message may cover the names (BUG-074).
        await this.tap('brush', async () =>
          all.nth(r.int(0, (await all.count()) - 1)).press('Enter'),
        );
      },
      async () => {
        if (!n) return;
        const index = r.int(0, n - 1);
        await this.tap(`dish ${index}`, () =>
          dishes.nth(index).getByRole('button').first().click(),
        );
      },
      async () => {
        if (!n) return;
        const index = r.int(0, n - 1);
        const dish = dishes.nth(index).getByRole('button').first();
        const everyone = await tray.getByRole('button').first().getAttribute('aria-pressed');
        const on = await dish.getAttribute('aria-pressed');
        const before = await this.disk();
        await this.tap(`dish ${index} twice`, async () => {
          await dish.click();
          await dish.click();
        });
        // "Everyone" on a dish only some have: the first tap adds the others, the next takes all.
        if (everyone === 'true' && on !== 'true') return;
        this.counts.twice++;
        await page.waitForTimeout(30);
        expect(this.money(await this.disk()), 'two taps change nothing').toEqual(
          this.money(before),
        );
      },
      async () => {
        if (!n) return;
        const index = r.int(0, n - 1);
        await this.tap(`portions ${index}`, () =>
          dishes.nth(index).getByRole('button').last().click(),
        );
        for (let i = r.int(1, 4); i > 0; i--) {
          const step = this.sheet().getByRole('button', { name: /ส่วนของ|เท่ากันทุกคน/ });
          const one = step.nth(r.int(0, (await step.count()) - 1));
          this.log.push(`  ${await one.getAttribute('aria-label')}`);
          await one.click({ force: true });
        }
        await this.sheet().getByRole('button', { name: 'เสร็จ', exact: true }).click();
      },
      async () => {
        const before = await this.disk();
        await this.tap('split equally', () => this.button('หารเท่ากันทุกคน').click());
        await this.maybeUndo(before);
      },
      async () => {
        await people();
        const before = await this.disk();
        const pills = this.sheet().getByRole('group').getByRole('button');
        const pill = pills.nth(r.int(0, (await pills.count()) - 1));
        await this.tap(`person ${await pill.textContent()}`, () => pill.click());
        const asked = page.locator('dialog[open]');
        if ((await asked.count()) > 1) {
          const answer = r.pick(['เอาออก', 'เอาออก', 'ไม่เอาออก']);
          await this.tap(answer, () =>
            this.sheet().getByRole('button', { name: answer, exact: true }).click(),
          );
          if (answer === 'เอาออก') return this.maybeUndo(before);
          expect(this.money(await this.disk())).toEqual(this.money(before));
        }
        if (await asked.count()) await page.keyboard.press('Escape');
      },
      async () => {
        await people();
        const name = r.pick(['ดี', 'เอ', 'อี']);
        await this.tap(`add ${name}`, async () => {
          await this.sheet().getByLabel('เพิ่มชื่อใหม่').fill(name);
          await this.sheet().getByRole('button', { name: 'เพิ่ม', exact: true }).click();
        });
        await page.keyboard.press('Escape');
      },
    ];
    for (let i = r.int(1, 6); i > 0; i--) {
      await r.pick(acts)();
      await this.closeSheet();
    }
    const disk = await this.disk();
    const v = verdict(disk);
    if (v.counted)
      for (const [i, p] of disk.people.entries())
        await expect(tray.getByRole('button').nth(i + 1)).toContainText(baht(v.owed[p.id]!));
  }

  async payer() {
    const { page, r } = this;
    await page.goto('./#/bills/x?step=payer');
    const list = page.getByRole('group', { name: 'ใครจ่ายบิล' });
    await list.waitFor();
    if (r.int(0, 1)) {
      const all = list.getByRole('button');
      await this.tap('payer', async () => all.nth(r.int(0, (await all.count()) - 1)).click());
      if (await page.locator('dialog[open]').count()) {
        const answer = r.pick(['เปลี่ยนและล้างเครื่องหมาย', 'ไม่เปลี่ยน']);
        await this.tap(answer, () => this.sheet().getByRole('button', { name: answer }).click());
      }
    }
    const next = this.button('ไปหน้าสรุป');
    if ((await next.count()) && (await next.isEnabled())) {
      await this.tap('to summary', () => next.click());
      await page.waitForURL(/summary/);
    }
  }

  async summary() {
    const { page, r } = this;
    await page.goto('./#/bills/x/summary');
    const v = verdict(await this.disk());
    if (!v.counted || (await this.disk()).status !== 'confirmed') return;
    await page.getByTestId('summary-person').first().waitFor();
    const marks = this.main().getByRole('button', {
      name: /^(ได้รับเงินแล้ว|ฉันจ่ายแล้ว|ทำเครื่องหมาย|ยกเลิก|จ่ายส่วนต่าง|คืนส่วนต่าง)/,
    });
    for (let i = r.int(0, 2); i > 0; i--) {
      const n = await marks.count();
      if (!n) return;
      const one = marks.nth(r.int(0, n - 1));
      await this.tap(`mark ${await one.getAttribute('aria-label')}`, () => one.click());
    }
  }

  /** Back to the list, one way or another, and compare the three. */
  async hub() {
    const { page, r } = this;
    await page.waitForTimeout(100); // a closing sheet still steps back in the history
    if (r.int(0, 3) === 0) await this.tap('reload', () => page.reload());
    if (r.int(0, 4) === 0) {
      await this.tap('device back', () => page.goBack());
      await page.waitForTimeout(100);
    }
    await this.tap('list', () => page.goto('./#/bills'));
    await page.getByTestId('bills-to-get').waitFor();
    const disk = await this.disk();
    const v = verdict(disk);
    const shown = {
      toGet: await page.getByTestId('bills-to-get').textContent(),
      toPay: await page.getByTestId('bills-to-pay').textContent(),
      unfinished: await page.getByTestId('bills-unfinished').count(),
    };
    this.counts.hub++;
    if (shown.unfinished) {
      this.counts.unfinished++;
      if (v.counted) this.counts.stillAddsUp++; // left with a field in error
      expect(shown).toEqual({ toGet: '0.00', toPay: '0.00', unfinished: 1 });
      return;
    }
    if (!v.counted) throw new Error(`counted, but ${v.why}: ${JSON.stringify(shown)}`);
    this.counts.counted++;
    expect(shown, 'list = own calculation').toEqual({
      toGet: baht(v.toGet),
      toPay: baht(v.toPay),
      unfinished: 0,
    });
    await page.getByTestId('bill-row').click();
    const rows = page.getByTestId('summary-person');
    await expect(rows).toHaveCount(disk.people.length);
    for (const [i, p] of disk.people.entries())
      await expect(rows.nth(i).getByRole('button').first()).toContainText(baht(v.owed[p.id]!));
    const mine = disk.paidBy === 'me' ? 'to-get' : 'to-pay';
    await expect(page.getByTestId(mine)).toHaveText(baht(disk.paidBy === 'me' ? v.toGet : v.toPay));
  }
}

test('random taps: the list, the summary and QA’s own calculation agree', async ({
  page,
}, info) => {
  test.setTimeout(MINUTES * 60_000 + 120_000);
  await setup(page);
  page.setDefaultTimeout(10_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const end = Date.now() + MINUTES * 60_000;
  const totals: Record<string, number> = { bills: 0 };
  const failures: string[] = [];
  await page.goto('./#/');
  for (let run = 0; Date.now() < end; run++) {
    const seed = SEED + run * 1000 + (info.project.name === 'desktop' ? 500 : 0);
    const r = random(seed);
    const w = new Walker(page, r);
    const bill = startBill(r);
    await page.goto('./#/');
    await page.evaluate(
      (value) => localStorage.setItem('spendy.bills.v1', value),
      JSON.stringify({ version: 1, bills: [bill] }),
    );
    await page.reload();
    try {
      for (let visit = 0; visit < 6; visit++) {
        for (let i = r.int(1, 3); i > 0; i--)
          await r.pick([w.items, w.items, w.assign, w.assign, w.payer, w.summary]).call(w);
        await w.hub();
        if (w.counts.unfinished > 1) break; // a fresh bill tests more
      }
    } catch (error) {
      failures.push(
        `seed ${seed}: ${String(error).slice(0, 1500)}\n  taps: ${w.log.slice(-25).join(' | ')}\n  disk: ${JSON.stringify(await w.disk())}`,
      );
    }
    totals.bills!++;
    for (const [k, v] of Object.entries(w.counts)) totals[k] = (totals[k] ?? 0) + v;
  }
  console.log(info.project.name, JSON.stringify(totals), `failures ${failures.length}`);
  expect(errors).toEqual([]);
  expect(failures.join('\n\n')).toBe('');
});
