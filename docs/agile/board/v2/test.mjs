#!/usr/bin/env node
// Board v2 tests: node docs/agile/board/v2/test.mjs [--shots <dir>]
// Runs index.html in Chrome with a fake claude.use("db"/"assets"). Never touches the real board.
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
const dir = dirname(fileURLToPath(import.meta.url));
let require = createRequire(import.meta.url);
try { require.resolve('playwright-core'); } catch { // git worktree without its own node_modules
  require = createRequire(join(resolve(dir, execSync('git rev-parse --git-common-dir', { cwd: dir }).toString().trim()), '..', 'package.json'));
}
const { chromium } = require('playwright-core');
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const shotsAt = process.argv.indexOf('--shots');
const shots = shotsAt > 0 ? resolve(process.argv[shotsAt + 1]) : null;
if (shots) mkdirSync(shots, { recursive: true });

const EVIL = '<img src=x onerror="window.__pwn=1"><script>window.__pwn=1</scr' + 'ipt>';
const tickets = JSON.parse(readFileSync(join(dir, '../tickets.json'), 'utf8'));
const file = (n) => readFileSync(join(dir, '../../agents', n + '.md'), 'utf8').trimEnd();
const ago = (min) => new Date(Date.now() - min * 60000).toISOString();
function seed() {
  const d = {};
  for (const t of tickets) d['tickets/' + t.id] = t;
  // fixed tickets of the tests' own, so the checks do not depend on today's sprint status
  Object.assign(d, {
    'tickets/OMX-901': { id: 'OMX-901', title: 'งานทดสอบที่รอคำตอบ', type: 'story', sprint: 'S9', status: 'wait', owner: 'qa', prevOwner: 'qa', waitFor: 'เลือกวันทดสอบ', pts: 3, plan: 'Delay', design: 'ไม่ต้องใช้', ac: ['เห็นผลตาม OMX-902'], last: 'รอ OMX-902 และ OMX-999', related: ['OMX-902', 'OMX-999'], order: 1 },
    'tickets/OMX-902': { id: 'OMX-902', title: 'งานถัดไป', type: 'story', sprint: 'S9', status: 'todo', owner: 'dev1', pts: 2, plan: 'On track', ac: [], last: '', related: ['BUG-901'], order: 2 },
    'tickets/OMX-903': { id: 'OMX-903', title: EVIL, type: 'story', sprint: 'S9', status: 'progress', owner: 'dev2', pts: 5, plan: EVIL, design: EVIL, ac: [EVIL], last: EVIL, waitFor: EVIL, related: [EVIL], order: 1 },
    'tickets/OMX-904': { id: 'OMX-904', title: 'เสร็จแล้ว', type: 'story', sprint: 'S9', status: 'done', owner: 'dev1', pts: 4, plan: 'Done', ac: [], related: [], order: 1 },
    'tickets/OMX-905': { id: 'OMX-905', title: 'ไม่นับคะแนน', type: 'story', sprint: 'S9', status: 'done', owner: 'des', pts: 8, plan: 'Done', out: true, ac: [], related: [], order: 2 },
    'tickets/BUG-901': { id: 'BUG-901', title: 'ยอดผิด', type: 'bug', severity: 'Critical', sprint: 'S9', status: 'qa', owner: 'qa', plan: 'On track', ac: ['ยอดถูก'], steps: ['เปิดหน้า', 'ดูยอด'], last: '', related: ['OMX-902'], order: 1 },
    'tickets/OMX-906': { id: 'OMX-906', title: 'รอบหน้า', type: 'story', sprint: 'S10', status: 'todo', owner: 'dev1', pts: 1, plan: '-', ac: [], related: [], order: 1 },
    'config/sprint': { id: 'S9', name: 'Sprint 9', goal: 'ทดสอบบอร์ด', closeText: 'เสนอปิดวันศุกร์', events: [{ date: '30 ธ.ค.', text: 'เพิ่ม OMX-902' }, { date: '29 ธ.ค.', text: EVIL }], docs: [{ title: 'Sprint 8 Report', url: 'https://example.com/r' }, { title: 'ลิงก์ไม่ปลอดภัย', url: 'javascript:window.__pwn=1' }] },
    'config/models': { updatedAt: ago(5), team: { PO: { now: 'Opus', next: 'Sonnet' }, 'Dev 1': { now: 'Opus', next: 'Opus' }, 'Dev 2': { now: EVIL, next: EVIL } } },
    'config/report': { minutes: 5, enabled: true },
    'config/latest': { at: ago(1), status: 'Working', working: 99, done: 99, total: 99, team: [
      { id: 'po', name: 'x', state: 'idle', items: [], last: 'แจกงานครบแล้ว', updatedAt: ago(200) },
      { id: 'dev1', name: 'x', state: 'working', items: [{ id: 'OMX-902', title: 'งานถัดไป', pct: 30 }, { title: 'รีวิวงาน', pct: 80 }], last: 'กำลังเขียน test', updatedAt: ago(2) },
      { id: 'dev2', name: 'x', state: 'working', items: [{ id: 'OMX-903', title: EVIL, pct: 55 }], last: EVIL, updatedAt: ago(2) },
      { id: 'qa', name: 'x', state: 'help', items: [{ id: 'BUG-901', title: 'ยอดผิด', pct: 60 }], last: 'ตรวจ BUG-901', needs: 'ต้องการไฟล์สลิปเพิ่มจากคุณ', updatedAt: ago(3) }] },
    'designs/a': { ticket: 'OMX-902', title: 'แบบใหม่', desc: 'กดลองได้', status: 'pending', images: [], links: [{ label: 'เปิดแบบ', url: 'https://example.com/d' }, { label: 'x', url: 'javascript:window.__pwn=1' }], createdAt: ago(9) },
    'designs/b': { ticket: 'OMX-904', title: EVIL, desc: EVIL, note: EVIL, status: 'shipped', images: ['abc'], links: [], createdAt: ago(99) },
    'files/f': { name: EVIL, note: EVIL, group: 'PaoTang', assetId: 'abc', type: 'image/png', size: 2048, createdAt: ago(5) },
  });
  for (const a of ['po', 'dev1', 'dev2', 'des', 'qa']) d['agents/' + a] = { prompt: file(a), defaultPrompt: file(a), version: 1, updatedAt: ago(500) };
  return d;
}
// Fake db in localStorage: a reload and a second window of the same context see what was saved. The page itself may not use localStorage.
// Like the real one: last writer wins, no transactions, and leases only bind windows that ask for one.
// __delay: ms per write · __fail: path prefix that is refused · __hang: path prefix that never answers · __lands: a hanging write is still stored
function mock({ data, mode }) {
  if (window.top !== window) return;
  const KEY = '__db';
  if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify(data));
  const read = () => JSON.parse(localStorage.getItem(KEY));
  const subs = [], never = new Promise(() => {});
  window.__subs = {}; window.__fail = null; window.__hang = null; window.__deleted = []; window.__writes = [];
  const snap = (id, v) => ({ id, exists: v !== undefined, data: () => (v === undefined ? undefined : Object.freeze(structuredClone(v))), metadata: { fromCache: false, hasPendingWrites: false } });
  const col = (c) => { const d = read(); return { docs: Object.keys(d).filter((k) => k.startsWith(c + '/') && k.split('/').length === c.split('/').length + 1).map((k) => snap(k.split('/').pop(), d[k])), metadata: { fromCache: false, hasPendingWrites: false } }; };
  window.addEventListener('storage', (e) => { if (e.key === KEY) subs.forEach((s) => s.cb(col(s.c))); });
  const write = async (path, f) => {
    const hang = window.__hang && path.startsWith(window.__hang);
    window.__writes.push(path);
    await new Promise((r) => setTimeout(r, window.__delay || 15));
    if (window.__fail && path.startsWith(window.__fail)) throw new Error('denied');
    if (hang && !window.__lands) return never;
    const d = read(); f(d); localStorage.setItem(KEY, JSON.stringify(d));
    if (hang) return never;
    subs.filter((s) => path.startsWith(s.c + '/')).forEach((s) => s.cb(col(s.c)));
  };
  window.__write = write; window.__read = read;
  const db = {
    collection: (c) => ({
      add: (v) => write(c + '/n' + Date.now() + Math.random().toString(36).slice(2), () => {}).then(() => write(c + '/x', (d) => { d[c + '/n' + Object.keys(d).length] = v; })),
      onSnapshot: (cb, err) => { window.__subs[c] = (window.__subs[c] || 0) + 1; if (mode === 'error') { setTimeout(() => err(new Error('no')), 5); return; } if (mode === 'hang') return; subs.push({ c, cb }); setTimeout(() => cb(col(c)), 5); },
    }),
    doc: (p) => ({
      acquire: async ({ holder, ttlMs }) => { if (window.__hangLease) return never; if (window.__noLease) throw { code: 'unavailable', message: 'no lease' }; return window.__lease(p, holder, ttlMs); },
      get: async () => { await new Promise((r) => setTimeout(r, 15)); return snap(p.split('/').pop(), read()[p]); },
      set: (v) => write(p, (d) => { d[p] = v; }),
      update: (v) => write(p, (d) => { if (!d[p]) throw new Error('not found'); d[p] = { ...d[p], ...v }; }),
      delete: () => write(p, (d) => { delete d[p]; }),
    }),
  };
  const assets = { upload: async (f) => ({ id: 'up1', url: '/_blob/up1', contentType: f.type, sizeBytes: f.size }), delete: async (id) => { window.__deleted.push(id); } };
  window.claude = { use: async (n) => (mode === 'null' ? null : n === 'db' ? db : n === 'assets' ? assets : null) };
}

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
// served over http: Chrome sometimes drops sessionStorage written just before a reload of a file:// page
const BASE = 'http://board.test/';
let fail = 0, pass = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  FAIL', m); } };
const eq = (a, b, m) => ok(a === b, `${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);
let fonts = '';
try { fonts = [400, 500, 600, 700].flatMap((w) => [['thai', 'U+0E01-0E5B,U+200C-200D'], ['latin', 'U+0000-00FF,U+2000-206F']].map(([k, u]) => `@font-face{font-family:"IBM Plex Sans Thai";font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(join(dirname(require.resolve('@fontsource/ibm-plex-sans-thai/package.json')), `files/ibm-plex-sans-thai-${k}-${w}-normal.woff2`)).toString('base64')});unicode-range:${u}}`)).join(''); } catch { /* system font is fine */ }
// pass ctx to open a second window on the same data
async function open({ hash = '', width = 1280, scheme = 'light', mode = '', data = seed(), clock = false, ctx = null } = {}) {
  if (!ctx) {
    ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
    const leases = ctx.leases = new Map(); // outside the documents, granted one at a time
    await ctx.exposeFunction('__lease', (path, holder, ttlMs) => {
      if (!holder || !(ttlMs >= 1000 && ttlMs <= 600000)) throw new Error('bad lease request');
      const l = leases.get(path), t = Date.now();
      if (l && l.holder !== holder && l.expiresAt > t) return { acquired: false, expiresAt: l.expiresAt };
      const n = { holder, expiresAt: t + ttlMs, version: (l?.version || 0) + 1 }; leases.set(path, n);
      return { acquired: true, ...n };
    });
  }
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e)));
  page.asked = 0;
  page.on('dialog', (d) => { if (d.type() === 'beforeunload') { page.asked++; return d.accept(); } page.errors.push('native dialog'); d.dismiss(); });
  await page.route('**/*', (r) => { const u = r.request().url(); if (u.includes('fonts.googleapis')) return r.fulfill({ contentType: 'text/css', body: fonts }); return u.split('#')[0] === BASE + 'index.html' ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: readFileSync(join(dir, 'index.html')) }) : r.abort(); });
  if (clock) await page.clock.install();
  await page.addInitScript(mock, { data, mode });
  await page.goto(BASE + 'index.html' + hash);
  if (!mode) await page.waitForFunction(() => document.getElementById('note').hidden);
  return page;
}
const lane = (p, k) => p.locator(`.lane.${k} .tk`).evaluateAll((l) => l.map((n) => n.dataset.id).join());
const closes = async (p, where) => { ok(p.errors.length === 0, `${where}: ${p.errors}`); ok(!(await p.evaluate(() => window.__pwn)), where + ': injected HTML ran'); await p.context().close(); };
const test = async (name, f) => { console.log(name); try { await f(); } catch (e) { fail++; console.log('  FAIL', String(e).split('\n').slice(0, 3).join(' ')); } };

await test('source rules', async () => {
  const s = readFileSync(join(dir, 'index.html'), 'utf8');
  for (const w of ['innerHTML', 'outerHTML', 'insertAdjacentHTML', 'alert(', 'confirm(', 'window.open', 'localStorage', 'document.write']) ok(!s.includes(w), 'index.html uses ' + w);
  for (const t of tickets) ok(!s.includes(t.id), 'ticket hardcoded: ' + t.id);
  const li = [...readFileSync(join(dir, '../../agents/rules.md'), 'utf8').matchAll(/^- (.+)$/gm)].map((m) => m[1]);
  ok(li.length > 0 && li.every((r) => s.includes(`<li>${r}</li>`)), 'locked rules on the page differ from agents/rules.md');
});
await test('summary numbers come from tickets', async () => {
  const p = await open();
  eq(await p.textContent('#sum-h'), 'Sprint 9 เสร็จ 4 จาก 14 pts', 'headline');
  const w = tickets.filter((t) => t.status === 'wait').length + 1;
  eq(await p.textContent('#wait-h'), `รอฉัน ${w + 2} เรื่อง`, 'waiting = wait tickets + pending design + help');
  const open_ = tickets.filter((t) => t.type === 'bug' && t.status !== 'done');
  eq(await p.textContent('#bug-h'), `Bug ที่ยังเปิด ${open_.length + 1} ตัว`, 'open bugs');
  eq(await p.locator('#sev b').allTextContents().then((x) => x.join()), ['Critical', 'High', 'Medium', 'Low'].map((v) => open_.filter((t) => t.severity === v).length + (v === 'Critical')).join(), 'severity');
  ok((await p.locator('#team .card').nth(1).textContent()).includes('OMX-902'), 'next ticket of Dev 1');
  ok(!(await p.textContent('#team')).includes('OMX-906'), 'next sprint must not show');
  ok((await p.locator('#team .card').nth(0).textContent()).includes('ข้อมูลอาจเก่า'), 'stale after 2 h');
  ok(!(await p.locator('#team .card').nth(1).textContent()).includes('ข้อมูลอาจเก่า'), 'fresh report not stale');
  ok((await p.locator('#team .card').nth(3).textContent()).includes('ยังไม่มีรายงาน'), 'missing report');
  eq(await p.evaluate(() => Object.values(window.__subs).every((n) => n === 1)), true, 'one subscription per collection');
  await closes(p, 'summary');
});
await test('open a ticket from every tab', async () => {
  for (const [hash, sel] of [['#summary', '#tbl'], ['#board', '#lanes'], ['#assets', '#dList'], ['#agents', '#ag-l']]) {
    const p = await open({ hash });
    const b = p.locator(sel + ' .tid', { hasText: 'OMX-902' }).first();
    await b.focus(); await p.keyboard.press('Enter');
    ok((await p.textContent('#tk-h')).startsWith('OMX-902'), hash + ' panel');
    await p.locator('.rel', { hasText: 'BUG-901' }).click();
    const t = await p.textContent('#tkb');
    ok(t.includes('Critical') && t.includes('ขั้นตอนทำซ้ำ') && t.includes('ดูยอด'), hash + ' bug details');
    await p.click('#tkback'); ok((await p.textContent('#tk-h')).startsWith('OMX-902'), hash + ' back');
    for (let i = 0; i < 12; i++) await p.keyboard.press('Tab');
    ok(await p.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest('#tk')), hash + ' focus stays in panel');
    await p.evaluate(() => window.__write('tickets/OMX-904', () => {})); // redraw while open
    await p.keyboard.press('Escape');
    // the dialog's close event, which puts focus back, is delivered after the key press returns
    await p.waitForFunction(() => document.activeElement.textContent === 'OMX-902', null, { timeout: 3000 }).catch(() => {});
    eq(await p.evaluate(() => document.activeElement.textContent), 'OMX-902', hash + ' focus returns');
    eq(new URL(p.url()).hash, hash, 'stays on tab');
    await closes(p, hash);
  }
  const p = await open({ hash: '#board' });
  await p.locator('.tk .tid', { hasText: 'OMX-901' }).click();
  ok((await p.locator('#tkb .tid').allTextContents()).every((x) => x === 'OMX-902'), 'unknown number is plain text');
  ok((await p.textContent('#tkb')).includes('OMX-999'), 'unknown number still shown');
  await closes(p, 'unknown');
});
await test('send back to To do: button, undo, drag, failure', async () => {
  const p = await open({ hash: '#board' });
  await p.setViewportSize({ width: 1280, height: 3000 }); // a drop target below the fold loses the drag
  const others = tickets.filter((t) => t.status === 'wait').map((t) => t.id);
  const wait = async () => (await lane(p, 'wait')).split(',').filter((x) => !others.includes(x)).join();
  eq(await wait(), 'OMX-901', 'start');
  eq(await p.locator('.lane.done header span').textContent(), '4 pts', 'out:true not counted');
  await p.getByRole('button', { name: 'ส่ง OMX-901 กลับ To do' }).click();
  await p.locator('.lane.todo [data-id="OMX-901"]').waitFor();
  const c = await p.locator('[data-id="OMX-901"]').textContent();
  ok(c.includes('รอ Hermione แจกงาน') && c.includes('Neville · QA'), 'label and previous owner');
  const d = await p.evaluate(() => window.__read()['tickets/OMX-901']);
  ok(d.status === 'todo' && d.movedBy === 'user' && d.prevOwner === 'qa' && Date.parse(d.movedAt) > 0 && d.waitFor, 'saved fields');
  await p.reload(); await p.locator('.lane.todo [data-id="OMX-901"]').waitFor(); ok(true, 'kept after reload');
  await p.goto(p.url().replace('#board', '#agents')); ok((await p.locator('#ag-l [data-k=po]').textContent()).includes('OMX-901'), 'PO sees it next');
  ok(!(await p.locator('#ag-l [data-k=qa] .next').textContent()).includes('OMX-901'), 'not in the owner list until assigned');
  await p.goto(p.url().replace('#agents', '#board'));
  await p.click('#bd-u'); await p.locator('.lane.wait [data-id="OMX-901"]').waitFor(); ok(true, 'undo');
  await p.locator('[data-id="OMX-901"]').dragTo(p.locator('.lane.todo')); await p.locator('.lane.todo [data-id="OMX-901"]').waitFor(); ok(true, 'drag');
  await p.locator('[data-id="OMX-901"]').dragTo(p.locator('.lane.wait')); await p.locator('.lane.wait [data-id="OMX-901"]').waitFor(); ok(true, 'drag back');
  await p.locator('[data-id="OMX-901"]').dragTo(p.locator('.lane.done')); eq(await wait(), 'OMX-901', 'cannot drop on another lane');
  eq(await p.locator('[data-id="OMX-902"]').getAttribute('draggable'), 'false', 'team tickets do not drag');
  await p.evaluate(() => { window.__fail = 'tickets/'; });
  await p.getByRole('button', { name: 'ส่ง OMX-901 กลับ To do' }).click(); await p.locator('#bd-m', { hasText: 'ไม่สำเร็จ' }).waitFor();
  eq(await wait(), 'OMX-901', 'stays when saving fails');
  await closes(p, 'move');
});
await test('a waiting ticket from outside the sprint stays on the board after sending back', async () => {
  const p = await open({ hash: '#board' });
  await p.evaluate(() => window.__write('tickets/OMX-907', (d) => { d['tickets/OMX-907'] = { id: 'OMX-907', title: 'ยังไม่วาง sprint', type: 'story', status: 'wait', owner: 'dev1', pts: 13 }; }));
  await p.setViewportSize({ width: 1280, height: 3000 });
  const before = await p.locator('.lane.todo header span').textContent();
  await p.getByRole('button', { name: 'ส่ง OMX-907 กลับ To do' }).click();
  await p.locator('#bd-m', { hasText: 'ส่ง OMX-907' }).waitFor();
  eq(await p.locator('.lane.todo [data-id="OMX-907"]').count(), 1, 'card still visible');
  eq(await p.locator('.lane.todo header span').textContent(), before, 'its points stay out of the sprint score');
  await p.locator('[data-id="OMX-907"]').dragTo(p.locator('.lane.wait')); await p.locator('.lane.wait [data-id="OMX-907"]').waitFor({ timeout: 3000 }); ok(true, 'can be dragged back');
  await closes(p, 'outside sprint');
});
await test('text typed while a design note is saving is kept', async () => {
  const p = await open({ hash: '#assets' });
  const c = p.locator('#dList .ds').first(), ta = c.locator('textarea');
  await p.evaluate(() => { window.__delay = 500; });
  await ta.fill('หนึ่ง'); await c.getByRole('button', { name: 'ขอให้แก้' }).click();
  await ta.fill('หนึ่ง สอง'); await c.locator('.tag', { hasText: 'ขอให้แก้' }).waitFor();
  await ta.blur(); await p.evaluate(() => { window.__delay = 0; return window.__write('designs/a', () => {}); });
  await p.waitForTimeout(100);
  eq(await ta.inputValue(), 'หนึ่ง สอง', 'typed text');
  await closes(p, 'design note');
});
await test('confirming a restore on one agent does not carry over to another', async () => {
  const p = await open({ hash: '#agents' });
  await p.locator('#ag-l [data-k=dev1] > button').click(); await p.fill('#prompt', 'ร่างของ Harry'); await p.click('#pr-d');
  await p.locator('#ag-l [data-k=qa] > button').click(); await p.fill('#prompt', 'ร่างของ Neville'); await p.click('#pr-d');
  eq(await p.inputValue('#prompt'), 'ร่างของ Neville', 'first press only asks');
  await p.click('#pr-d'); eq(await p.inputValue('#prompt'), file('qa'), 'second press replaces');
  await closes(p, 'restore');
});
await test('filter, search, sprint', async () => {
  const p = await open({ hash: '#board' });
  await p.locator('#bd-p button', { hasText: 'Harry' }).click(); eq(await lane(p, 'todo'), 'OMX-902', 'owner filter');
  await p.locator('#bd-p button', { hasText: 'ทุกคน' }).click();
  await p.fill('#bd-q', 'bug-901'); eq(await lane(p, 'qa'), 'BUG-901', 'search'); eq(await lane(p, 'todo'), '', 'search hides'); await p.fill('#bd-q', '');
  await p.selectOption('#bd-s', 'S10'); eq(await lane(p, 'todo'), 'OMX-906', 'other sprint'); eq(await p.textContent('#bd-h'), 'Sprint 10', 'sprint name');
  await closes(p, 'filter');
});
await test('prompt: save, restore, default, conflict, failure, empty', async () => {
  const p = await open({ hash: '#agents' });
  const get = () => p.evaluate(() => window.__read()['agents/dev1']);
  await p.locator('#ag-l [data-k=dev1] > button').click();
  const first = await p.inputValue('#prompt'); eq(first, file('dev1'), 'loads prompt');
  await p.fill('#prompt', 'รุ่นสอง'); await p.locator('#ag-l [data-k=qa] > button').click(); await p.locator('#ag-l [data-k=dev1] > button').click();
  eq(await p.inputValue('#prompt'), 'รุ่นสอง', 'draft kept while switching');
  await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'v2' }).waitFor();
  let a = await get(); ok(a.prompt === 'รุ่นสอง' && a.version === 2 && a.defaultPrompt === first, 'v2 saved');
  eq(await p.evaluate(() => window.__read()['agents/dev1/versions/1'].prompt), first, 'v1 archived');
  await p.getByRole('button', { name: 'นำ v1 กลับมาใช้' }).click(); await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'v3' }).waitFor();
  a = await get(); ok(a.prompt === first && a.version === 3, 'restore makes v3'); eq(await p.locator('#pr-l .ver').count(), 2, 'history kept');
  await p.fill('#prompt', 'รุ่นสี่'); await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'v4' }).waitFor();
  await p.click('#pr-d'); await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'v5' }).waitFor(); eq((await get()).prompt, first, 'default makes v5');
  await p.fill('#prompt', '   '); await p.click('#pr-s'); ok((await p.textContent('#pr-m')).includes('ว่างไม่ได้'), 'empty refused'); eq((await get()).version, 5, 'empty not saved');
  await p.fill('#prompt', 'ของฉัน');
  await p.evaluate(() => window.__write('agents/dev1', (d) => { d['agents/dev1'] = { ...d['agents/dev1'], prompt: 'ของคนอื่น', version: 6 }; }));
  await p.locator('#pr-c').waitFor(); eq(await p.inputValue('#prompt'), 'ของฉัน', 'typed text survives'); ok(await p.isDisabled('#pr-s'), 'no silent overwrite');
  await p.click('#pr-mine'); await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'v7' }).waitFor();
  eq(await p.evaluate(() => window.__read()['agents/dev1/versions/6'].prompt), 'ของคนอื่น', 'other text archived');
  await p.evaluate(() => { window.__fail = 'agents/'; }); await p.fill('#prompt', 'จะไม่สำเร็จ'); await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'ไม่สำเร็จ' }).waitFor();
  eq(await p.inputValue('#prompt'), 'จะไม่สำเร็จ', 'text kept on failure'); eq((await get()).version, 7, 'nothing saved');
  await closes(p, 'prompt');
});
await test('model of each agent', async () => {
  const p = await open({ hash: '#agents' });
  const row = async (id) => { await p.locator(`#ag-l [data-k=${id}] > button`).click(); const t = await p.locator('#ag-d dl').evaluate((n) => [...n.querySelectorAll('dt')].filter((x) => x.textContent === 'Model').map((x) => x.nextElementSibling.textContent).join()); return t; };
  eq(await row('po'), 'Opus · งานถัดไปใช้ Sonnet', 'next model differs'); eq(await row('dev1'), 'Opus', 'same model shown once'); eq(await row('qa'), '', 'no data, no row');
  ok((await p.locator('#ag-l [data-k=po] > button').textContent()).includes('Opus') && !(await p.locator('#ag-l [data-k=qa] > button').textContent()).includes('Model'), 'list');
  await p.goto(p.url().replace('#agents', '#summary'));
  ok((await p.locator('#team [data-k=po]').textContent()).includes('Opus') && !(await p.locator('#team [data-k=qa]').textContent()).includes('Model'), 'summary');
  await p.evaluate(() => window.__write('config/models', (d) => { delete d['config/models']; }));
  await p.waitForFunction(() => !document.querySelector('#team').textContent.includes('Model')); ok(true, 'nothing stored, nothing shown');
  await closes(p, 'model');
});
await test('team report interval', async () => {
  const p = await open({ hash: '#report' });
  eq(await p.locator('#rp [aria-pressed=true]').textContent(), '5 นาที', 'current');
  await p.locator('#rp button', { hasText: '30' }).click(); await p.locator('#rp-m', { hasText: 'ทุก 30 นาที' }).waitFor();
  await p.reload(); await p.locator('#rp [aria-pressed=true]', { hasText: '30' }).waitFor();
  await p.locator('#rp button', { hasText: 'ปิด' }).click(); await p.locator('#rp-m', { hasText: 'ปิดอยู่' }).waitFor();
  eq(await p.evaluate(() => window.__read()['config/report'].enabled), false, 'off saved');
  ok((await p.textContent('#rp-x')).includes('กำลังทำ 2 | เสร็จ 2 | ทั้งหมด 6'), 'report counts tickets: ' + await p.textContent('#rp-x'));
  await closes(p, 'report');
});
await test('assets: approve, ask for changes, upload, delete, links', async () => {
  const p = await open({ hash: '#designs' });
  eq(await p.locator('#v-assets a[href^="javascript"]').count(), 0, 'only https links');
  const c = p.locator('#dList .ds').first();
  await c.getByRole('button', { name: 'ขอให้แก้' }).click(); ok((await c.textContent()).includes('เขียนสั้นๆ'), 'note needed');
  await c.locator('textarea').fill('ปุ่มใหญ่ขึ้น'); await c.getByRole('button', { name: 'ขอให้แก้' }).click(); await c.locator('.tag', { hasText: 'ขอให้แก้' }).waitFor();
  await c.getByRole('button', { name: 'อนุมัติให้ทำ' }).click(); await c.locator('.tag', { hasText: 'อนุมัติแล้ว' }).waitFor();
  const d = await p.evaluate(() => window.__read()['designs/a']); ok(d.status === 'approved' && d.note === 'ปุ่มใหญ่ขึ้น' && d.decidedAt, 'decision saved');
  await p.setInputFiles('#upI', { name: 'slip.png', mimeType: 'image/png', buffer: Buffer.from('x') }); await p.selectOption('#upG', 'Krungsri'); await p.click('#upB'); await p.locator('.fl', { hasText: 'slip.png' }).waitFor();
  const f = p.locator('.fl', { hasText: 'slip.png' }); await f.getByRole('button', { name: /^ลบ/ }).click(); eq(await f.count(), 1, 'first tap only asks');
  await f.getByRole('button', { name: /^กดอีกครั้ง/ }).click(); await f.waitFor({ state: 'detached' }); eq(await p.evaluate(() => window.__deleted.join()), 'up1', 'asset deleted');
  await closes(p, 'assets');
});
await test('db missing, error, slow, empty', async () => {
  for (const [mode, text] of [['null', 'บัญชีเจ้าของ'], ['error', 'ไม่สำเร็จ']]) { const p = await open({ mode }); await p.locator('#note', { hasText: text }).waitFor({ timeout: 3000 }); ok(await p.isHidden('#sum'), mode + ' shows no numbers'); await closes(p, mode); }
  let p = await open({ mode: 'hang', clock: true }); await p.clock.runFor(11000); ok((await p.textContent('#note')).includes('กำลังลองต่อ'), 'slow after 10 s'); await closes(p, 'hang');
  p = await open({ data: { 'x/y': {} }, mode: 'live' }); await p.locator('#note', { hasText: 'ยังไม่มี ticket' }).waitFor({ timeout: 3000 }); await closes(p, 'empty');
});
await test('real tickets: summary, board and tickets.json agree in every sprint', async () => {
  const LANES = ['wait', 'todo', 'progress', 'qa', 'done'], ph = (t) => (LANES.includes(t.status) ? t.status : 'todo');
  const of = (s) => tickets.filter((t) => (t.sprint || '') === s), pt = (l) => l.reduce((a, t) => a + (!t.out && typeof t.pts === 'number' ? t.pts : 0), 0);
  const sprints = [...new Set(tickets.map((t) => t.sprint || ''))], waits = tickets.filter((t) => t.status === 'wait');
  for (const s of sprints) {
    const data = Object.fromEntries(tickets.map((t) => ['tickets/' + t.id, t]));
    data['config/sprint'] = { id: s || sprints.find(Boolean) };
    const p = await open({ data }), l = of(s);
    if (s) {
      eq(await p.textContent('#sum-h'), `Sprint ${s.slice(1)} เสร็จ ${pt(l.filter((t) => ph(t) === 'done'))} จาก ${pt(l)} pts`, s + ' headline');
      eq((await p.locator('#sum-leg > span').allTextContents()).map((x) => x.match(/\d+$/)[0]).join(), ['done', 'qa', 'progress', 'wait', 'todo'].map((k) => pt(l.filter((t) => ph(t) === k))).join(), s + ' legend');
      eq(await p.locator('#tbl tr').count(), l.filter((t) => t.type !== 'bug').length, s + ' rows');
    }
    await p.goto(p.url().split('#')[0] + '#board');
    await p.selectOption('#bd-s', s);
    for (const k of LANES) {
      const want = l.filter((t) => ph(t) === k), cards = s && k === 'wait' ? waits : want; // the current sprint also shows every waiting ticket
      eq((await lane(p, k)).split(',').filter(Boolean).sort().join(), cards.map((t) => t.id).sort().join(), `${s || 'no sprint'} ${k} cards`);
      eq(await p.locator(`.lane.${k} header span`).textContent(), k === 'wait' ? cards.length + ' ใบ' : pt(want) + ' pts', `${s || 'no sprint'} ${k} total`);
    }
    await closes(p, 'real ' + s);
  }
});
await test('phone, keyboard only: four tabs, search and prompt typed key by key', async () => {
  const p = await open({ width: 390 });
  const to = async (f, max = 90) => { for (let i = 0; i < max; i++) { if (await p.evaluate(f)) return true; await p.keyboard.press('Tab'); } return false; };
  for (const v of ['board', 'assets', 'agents', 'summary', 'board']) {
    await p.evaluate(() => document.activeElement.blur());
    ok(await to(`document.activeElement.dataset.v === '${v}'`), v + ' reached'); await p.keyboard.press('Enter');
    await p.locator('#v-' + v).waitFor(); eq(await p.locator('.tabs [aria-current]').getAttribute('data-v'), v, 'tab');
  }
  ok(await to(() => document.activeElement.id === 'bd-q'), 'search reached');
  for (const c of 'bug-901') { await p.keyboard.type(c); await p.evaluate(() => window.__write('tickets/OMX-904', () => {})); }
  eq(await p.inputValue('#bd-q'), 'bug-901', 'search text survives redraws'); eq(await lane(p, 'qa'), 'BUG-901', 'result');
  await p.goto(p.url().replace('#board', '#agents'));
  ok(await to(() => document.activeElement.id === 'prompt'), 'prompt reached'); await p.keyboard.press('Control+Home');
  for (const c of 'น้ำใจ ผู้ที่') { await p.keyboard.type(c); await p.evaluate(() => window.__write('agents/po', () => {})); }
  eq(await p.inputValue('#prompt'), 'น้ำใจ ผู้ที่' + file('qa'), 'typed at the start, caret does not jump');
  await closes(p, 'keyboard');
});
// B1 to B6: docs/agile/sprints/sprint-3/qa-board-v2.md
const dsg = (p) => p.locator('#dList .ds').first();
const press = (p, n) => dsg(p).getByRole('button', { name: n, exact: true }).click();
const other = (p, v) => p.evaluate((x) => window.__write('designs/a', (d) => { d['designs/a'] = { ...d['designs/a'], ...x }; }), v);
const doc = (p, k) => p.evaluate((x) => window.__read()[x], k);
const focus = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'body' : a.id || a.getAttribute('aria-label') || a.textContent; });
await test('B1 a design note from another window is never overwritten silently', async () => {
  const a = await open({ hash: '#assets' }), b = await open({ hash: '#assets', ctx: a.context() });
  await dsg(b).locator('textarea').focus();
  await dsg(a).locator('textarea').fill('จาก A'); await press(a, 'ขอให้แก้'); await dsg(a).locator('.tag', { hasText: 'ขอให้แก้' }).waitFor();
  await dsg(b).locator('.tag', { hasText: 'ขอให้แก้' }).waitFor();
  await b.waitForTimeout(1100); // the lease of A runs out
  await press(b, 'อนุมัติให้ทำ'); await dsg(b).locator('.warnbox').waitFor();
  let d = await doc(b, 'designs/a'); ok(d.note === 'จาก A' && d.status === 'changes', 'untouched box: warned, nothing written');
  ok((await dsg(b).locator('.warnbox').textContent()).includes('จาก A'), 'shows the other note'); ok(await dsg(b).getByRole('button', { name: 'อนุมัติให้ทำ' }).isDisabled(), 'blocked until answered');
  await press(b, 'ใช้ของใหม่ ทิ้งที่พิมพ์'); eq(await dsg(b).locator('textarea').inputValue(), 'จาก A', 'takes the new note');
  await press(b, 'อนุมัติให้ทำ'); await dsg(b).locator('.tag', { hasText: 'อนุมัติแล้ว' }).waitFor(); eq((await doc(b, 'designs/a')).note, 'จาก A', 'approved with the note kept');
  await dsg(b).locator('textarea').fill('ร่างของ B'); await other(b, { note: 'รอบสอง', decidedAt: ago(0) });
  await dsg(b).locator('.warnbox').waitFor(); eq(await dsg(b).locator('textarea').inputValue(), 'ร่างของ B', 'typed text kept');
  await press(b, 'เก็บที่ฉันพิมพ์'); await press(b, 'ขอให้แก้'); await dsg(b).locator('.tag', { hasText: 'ขอให้แก้' }).waitFor();
  d = await doc(b, 'designs/a'); eq(d.note, 'ร่างของ B', 'own text saved after choosing it');
  ok(!Object.keys(d).some((k) => /lease|holder|expires/i.test(k)), 'no lease in the document');
  eq(a.errors.join(), '', 'window A'); await closes(b, 'B1');
});
await test('B1 the change is caught even when this window has not received it', async () => {
  const p = await open({ hash: '#assets' });
  await p.evaluate(() => { const d = window.__read(); d['designs/a'] = { ...d['designs/a'], note: 'ยังมาไม่ถึง' }; localStorage.setItem('__db', JSON.stringify(d)); });
  await press(p, 'อนุมัติให้ทำ'); await dsg(p).locator('.warnbox', { hasText: 'ยังมาไม่ถึง' }).waitFor();
  eq((await doc(p, 'designs/a')).status, 'pending', 'not written'); await closes(p, 'B1 stale');
});
await test('B2 two windows save a prompt at the same moment', async () => {
  const a = await open({ hash: '#agents' }), b = await open({ hash: '#agents', ctx: a.context() }), w = [[a, 'ของ A'], [b, 'ของ B']];
  for (const [p, t] of w) { await p.evaluate(() => { window.__delay = 80; }); await p.fill('#prompt', t); }
  await Promise.all(w.map(([p]) => p.evaluate(() => document.getElementById('pr-s').click())));
  for (const [p] of w) await p.waitForFunction(() => !/กำลังบันทึก…/.test(document.getElementById('pr-m').textContent));
  const saved = await doc(a, 'agents/qa'), win = w.findIndex(([, t]) => t === saved.prompt), [lp, lt] = w[1 - win];
  ok(win >= 0 && saved.version === 2, 'one window saved v2');
  ok(!(await lp.textContent('#pr-m')).includes('บันทึกเป็น'), 'the other is not told it saved: ' + await lp.textContent('#pr-m'));
  await lp.locator('#pr-c').waitFor(); eq(await lp.inputValue('#prompt'), lt, 'its text is kept'); eq(await lp.textContent('#pr-cp'), saved.prompt, 'it sees the other text');
  await lp.waitForTimeout(1100); await lp.click('#pr-mine'); await lp.click('#pr-s'); await lp.locator('#pr-m', { hasText: 'v3' }).waitFor();
  eq((await doc(a, 'agents/qa/versions/2')).prompt, saved.prompt, 'first text is in the history'); eq((await doc(a, 'agents/qa')).prompt, lt, 'second text is in use');
  eq(a.errors.join(), '', 'window A'); await closes(b, 'B2');
});
await test('B2 another window holds the lease: say so, write nothing, keep the text', async () => {
  const p = await open({ hash: '#agents' }), L = p.context().leases, hold = (k) => L.set(k, { holder: 'other', expiresAt: Date.now() + 60000, version: 1 });
  hold('agents/qa'); hold('designs/a');
  await p.fill('#prompt', 'รอก่อน'); await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'มีอีกหน้าต่างกำลังบันทึก' }).waitFor();
  eq(await p.inputValue('#prompt'), 'รอก่อน', 'prompt text kept'); eq((await doc(p, 'agents/qa')).version, 1, 'prompt not written');
  await p.goto(p.url().replace('#agents', '#assets')); await dsg(p).locator('textarea').fill('รอด้วย'); await press(p, 'ขอให้แก้');
  await dsg(p).locator('[role=status]', { hasText: 'มีอีกหน้าต่างกำลังบันทึก' }).waitFor(); eq(await dsg(p).locator('textarea').inputValue(), 'รอด้วย', 'note kept');
  eq((await p.evaluate(() => window.__writes)).join(), '', 'no writes'); L.clear();
  await press(p, 'ขอให้แก้'); await dsg(p).locator('.tag', { hasText: 'ขอให้แก้' }).waitFor(); ok(true, 'works once the lease is gone');
  await closes(p, 'busy');
});
await test('B3 unsaved text survives a reload, with a warning first', async () => {
  const p = await open({ hash: '#agents' });
  await p.click('#prompt'); await p.reload(); eq(p.asked, 0, 'nothing typed, no question');
  await p.locator('#pr-v', { hasText: 'v1' }).waitFor();
  await p.click('#prompt'); await p.keyboard.press('Control+Home'); await p.keyboard.type('ยังไม่บันทึก');
  await p.evaluate(() => { window.__fail = 'agents/'; }); await p.click('#pr-s'); await p.locator('#pr-m', { hasText: 'ไม่สำเร็จ' }).waitFor();
  await p.reload(); eq(p.asked, 1, 'prompt: asked before leaving'); await p.locator('#pr-m', { hasText: 'ยังไม่ได้บันทึก' }).waitFor();
  eq(await p.inputValue('#prompt'), 'ยังไม่บันทึก' + file('qa'), 'prompt draft is back');
  await p.evaluate(() => window.__write('agents/qa', (d) => { d['agents/qa'] = { ...d['agents/qa'], prompt: 'คนอื่นแก้', version: 2 }; }));
  await p.reload(); await p.locator('#pr-c').waitFor(); ok((await p.inputValue('#prompt')).startsWith('ยังไม่บันทึก'), 'a draft older than the db is a conflict');
  await p.click('#pr-new'); await p.goto(p.url().replace('#agents', '#assets'));
  await dsg(p).locator('textarea').fill('ร่างความเห็น'); const n = p.asked; await p.reload(); eq(p.asked, n + 1, 'design: asked before leaving');
  await dsg(p).locator('[role=status]', { hasText: 'ยังไม่ได้บันทึก' }).waitFor(); eq(await dsg(p).locator('textarea').inputValue(), 'ร่างความเห็น', 'design draft is back');
  await press(p, 'ขอให้แก้'); await dsg(p).locator('.tag', { hasText: 'ขอให้แก้' }).waitFor();
  await p.reload(); eq(p.asked, n + 1, 'saved, no question'); eq(await p.evaluate(() => sessionStorage.length), 0, 'no draft left behind');
  await p.context().close();
  const q = await open({ hash: '#agents', mode: 'live' }); await q.addInitScript(() => { Object.defineProperty(window, 'sessionStorage', { get() { throw new Error('blocked'); } }); });
  await q.reload(); await q.locator('#pr-v', { hasText: 'v1' }).waitFor(); await q.fill('#prompt', 'x'); await q.click('#pr-s'); await q.locator('#pr-m', { hasText: 'v2' }).waitFor(); ok(true, 'works without sessionStorage');
  await closes(q, 'B3');
});
await test('B3 no answer in 10 s: unconfirmed, never written again by itself', async () => {
  for (const lands of [true, false]) {
    const p = await open({ hash: '#agents', clock: true });
    await p.fill('#prompt', 'เน็ตช้า');
    // the archive of the old version goes through, the prompt itself gets no answer
    await p.evaluate((l) => { const w = window.__writes; window.__lands = l; w.push = (x) => { delete w.push; window.__hang = 'agents/qa'; return w.push(x); }; }, lands);
    await p.click('#pr-s'); await p.waitForFunction(() => window.__writes.includes('agents/qa')); await p.clock.runFor(10500);
    await p.locator('#pr-m', { hasText: 'ยังไม่ยืนยัน' }).waitFor(); eq(await p.inputValue('#prompt'), 'เน็ตช้า', 'text kept');
    await p.clock.runFor(60000); eq((await p.evaluate(() => window.__writes.filter((x) => x === 'agents/qa'))).length, 1, 'sent once');
    await p.evaluate(() => { window.__hang = null; }); await p.click('#pr-s', { timeout: 3000 }); await p.locator('#pr-m', { hasText: 'v2' }).waitFor({ timeout: 5000 });
    const a = await doc(p, 'agents/qa'); ok(a.version === 2 && a.prompt === 'เน็ตช้า', `retry by hand gives one v2 (landed: ${lands})`);
    await closes(p, 'slow prompt');
  }
  let p = await open({ hash: '#agents', clock: true });
  await p.evaluate(() => { window.__hangLease = true; }); await p.fill('#prompt', 'ไม่ตอบ'); await p.click('#pr-s'); await p.clock.runFor(10500);
  await p.locator('#pr-m', { hasText: 'ไม่สำเร็จ' }).waitFor(); eq((await p.evaluate(() => window.__writes)).length, 0, 'no lease, no write'); await closes(p, 'slow lease');
  p = await open({ hash: '#agents' });
  await p.evaluate(() => { window.__noLease = true; }); await p.fill('#prompt', 'ไม่มี lease'); await p.click('#pr-s');
  await p.locator('#pr-m', { hasText: 'บันทึกเป็น v' }).waitFor(); ok(true, 'a failing lease call does not block saving'); await closes(p, 'no lease');
  p = await open({ hash: '#assets', clock: true });
  await p.evaluate(() => { window.__hang = 'designs/'; window.__lands = true; }); await dsg(p).locator('textarea').fill('เน็ตช้า'); await press(p, 'ขอให้แก้');
  await p.waitForFunction(() => window.__writes.length === 1); await p.clock.runFor(10500); await dsg(p).locator('[role=status]', { hasText: 'ยังไม่ยืนยัน' }).waitFor();
  await p.evaluate(() => { window.__hang = null; return window.__write('designs/b', () => {}); }); await p.clock.runFor(100);
  await dsg(p).locator('[role=status]', { hasText: 'ขอให้แก้เมื่อ' }).waitFor(); ok(await dsg(p).locator('.warnbox').isHidden(), 'own late write is not a conflict'); await closes(p, 'slow design');
  p = await open({ hash: '#board', clock: true });
  await p.evaluate(() => { window.__hang = 'tickets/'; }); await p.getByRole('button', { name: 'ส่ง OMX-901 กลับ To do' }).click(); await p.clock.runFor(10500); await p.locator('#bd-m', { hasText: 'ยังไม่ยืนยัน' }).waitFor(); ok(true, 'ticket'); await closes(p, 'slow ticket');
  p = await open({ hash: '#report', clock: true });
  await p.evaluate(() => { window.__hang = 'config/'; }); await p.locator('#rp button', { hasText: '30' }).click(); await p.clock.runFor(10500); await p.locator('#rp-m', { hasText: 'ยังไม่ยืนยัน' }).waitFor(); ok(true, 'report interval'); await closes(p, 'slow report');
});
await test('B4 failure messages stay after the list updates', async () => {
  const p = await open({ hash: '#assets' }), png = (name) => ({ name, mimeType: 'image/png', buffer: Buffer.from('x') });
  await p.evaluate(() => { window.__fail = 'files/'; }); await p.setInputFiles('#upI', [png('a.png'), png('b.png')]); await p.click('#upB');
  await p.locator('#fMsg', { hasText: 'ไม่สำเร็จ' }).waitFor(); await p.evaluate(() => { window.__fail = null; return window.__write('files/f', () => {}); }); await p.waitForTimeout(100);
  const m = await p.textContent('#fMsg'); ok(m.includes('a.png') && m.includes('b.png') && await p.isVisible('#fMsg'), 'names the files: ' + m);
  eq(await p.locator('#upI').evaluate((n) => [...n.files].map((f) => f.name).join()), 'a.png,b.png', 'failed files stay selected');
  await p.click('#upB'); await p.locator('.fl', { hasText: 'b.png' }).waitFor(); await p.waitForFunction(() => !document.getElementById('fMsg').textContent.includes('ไม่สำเร็จ')); eq(await p.locator('#upI').evaluate((n) => n.files.length), 0, 'cleared after success');
  await p.evaluate(() => { window.__fail = 'designs/'; }); await dsg(p).locator('textarea').fill('แก้สี'); await press(p, 'ขอให้แก้');
  await dsg(p).locator('[role=status]', { hasText: 'ไม่สำเร็จ' }).waitFor(); await p.evaluate(() => { window.__fail = null; return window.__write('designs/b', () => {}); }); await p.waitForTimeout(100);
  ok((await dsg(p).locator('[role=status]').textContent()).includes('ไม่สำเร็จ'), 'design failure stays'); eq(await dsg(p).locator('textarea').inputValue(), 'แก้สี', 'design text stays');
  await closes(p, 'B4');
});
await test('B5 the current tab is on screen at 320 px and more tabs are hinted', async () => {
  for (const tab of ['summary', 'board', 'assets', 'agents']) {
    const p = await open({ hash: '#' + tab, width: 320 }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(100);
    const r = await p.locator('.tabs [aria-current]').evaluate((n) => { const a = n.getBoundingClientRect(), t = n.parentNode, b = t.getBoundingClientRect(); return { in: a.left >= b.left - 1 && a.right <= b.right + 1, l: t.scrollLeft > 1 === t.classList.contains('l'), r: t.scrollLeft + t.clientWidth < t.scrollWidth - 1 === t.classList.contains('r'), fade: getComputedStyle(t).maskImage !== 'none' }; });
    ok(r.in && r.l && r.r && r.fade, tab + ' ' + JSON.stringify(r)); await closes(p, 'B5');
  }
  const p = await open({ width: 1280 }); eq(await p.locator('.tabs').getAttribute('class'), 'tabs', 'no fade when all tabs fit'); await closes(p, 'B5 wide');
});
await test('B6 keyboard focus is kept after saving', async () => {
  const p = await open({ hash: '#agents' });
  await p.fill('#prompt', 'x'); await p.focus('#pr-s'); await p.keyboard.press('Enter'); ok(await focus(p) !== 'body', 'while saving'); await p.locator('#pr-m', { hasText: 'v2' }).waitFor(); eq(await focus(p), 'pr-m', 'prompt saved');
  await p.evaluate(() => { window.__fail = 'agents/'; }); await p.fill('#prompt', 'y'); await p.focus('#pr-s'); await p.keyboard.press('Enter'); await p.locator('#pr-m', { hasText: 'ไม่สำเร็จ' }).waitFor(); eq(await focus(p), 'pr-s', 'failed: back on the button');
  await p.focus('#pr-u'); await p.keyboard.press('Enter'); eq(await focus(p), 'pr-m', 'cancel');
  await p.goto(p.url().replace('#agents', '#board'));
  await p.getByRole('button', { name: 'ส่ง OMX-901 กลับ To do' }).focus(); await p.keyboard.press('Enter'); await p.locator('.lane.todo [data-id="OMX-901"]').waitFor(); await p.waitForTimeout(50); eq(await focus(p), 'bd-u', 'sent back');
  await p.keyboard.press('Enter'); await p.locator('.lane.wait [data-id="OMX-901"]').waitFor(); await p.waitForTimeout(50); eq(await focus(p), 'ส่ง OMX-901 กลับ To do', 'undone');
  await p.goto(p.url().replace('#board', '#assets'));
  const b = dsg(p).getByRole('button', { name: 'อนุมัติให้ทำ' }); await b.focus(); await p.keyboard.press('Enter'); await dsg(p).locator('.tag', { hasText: 'อนุมัติแล้ว' }).waitFor(); await p.waitForTimeout(50);
  ok((await focus(p)).startsWith('อนุมัติแล้วเมื่อ'), 'design: ' + await focus(p)); await p.keyboard.press('Shift+Tab'); eq(await focus(p), 'กลับเป็นรออนุมัติ', 'next stop is in the same card');
  await closes(p, 'B6');
});
await test('layout, contrast and accessibility at 1280 / 390 / 360 / 320', async () => {
  for (const width of [1280, 390, 360, 320]) for (const scheme of ['light', 'dark']) for (const tab of ['summary', 'board', 'assets', 'agents']) {
    if (width < 390 && scheme === 'dark') continue;
    const p = await open({ hash: '#' + tab, width, scheme }), at = `${tab} ${width} ${scheme}`;
    await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(() => { const w = document.documentElement.clientWidth, over = [...document.querySelectorAll('main *')].filter((n) => { const b = n.getBoundingClientRect(); return b.width && !n.closest('.scrollx') && (b.right > w + 1 || b.left < -1); }).map((n) => n.className || n.tagName);
      const small = [...document.querySelectorAll('main button,main select,main input,.tabs a,a.btn')].filter((n) => { const b = n.getBoundingClientRect(); return b.width && b.height < 43.5; }).map((n) => n.textContent + n.getBoundingClientRect().height);
      return { over: over.slice(0, 4), small: small.slice(0, 4), page: document.documentElement.scrollWidth - w, nest: document.querySelectorAll('button button,a button,button a').length }; });
    ok(!r.over.length && r.page <= 0, `${at} overflow ${r.over} ${r.page}`); ok(!r.small.length, `${at} small targets ${r.small}`); eq(r.nest, 0, at + ' nested buttons');
    await p.evaluate(axe);
    const v = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations.map((x) => x.id + ': ' + x.nodes.slice(0, 2).map((n) => n.html.slice(0, 90)).join(' / ')));
    ok(!v.length, `${at} axe ${v.join(' | ')}`);
    if (shots && width >= 390) await p.screenshot({ path: join(shots, `${tab}-${width}-${scheme}.png`), fullPage: true });
    if (tab === 'board') { await p.locator('.tk .tid', { hasText: 'BUG-901' }).click(); const o = await p.evaluate(() => { const n = document.getElementById('tk'); return n.scrollWidth - n.clientWidth; }); ok(o <= 0, at + ' panel overflow'); if (shots && width >= 390) await p.screenshot({ path: join(shots, `panel-${width}-${scheme}.png`) }); }
    await closes(p, at);
  }
});
// approve button on waiting cards
const asked = () => {
  const d = seed();
  for (const k of Object.keys(d)) if (k.startsWith('tickets/') && d[k].status === 'wait') delete d[k];
  const w = { type: 'story', sprint: 'S9', status: 'wait', owner: 'dev1', prevOwner: 'dev1', pts: 3, plan: '-', ac: [], related: [] };
  d['tickets/OMX-910'] = { ...w, id: 'OMX-910', title: 'ขึ้นเว็บ', waitFor: 'อนุมัติ', order: 1, ask: { kind: 'approve', label: 'อนุมัติขึ้นเว็บจริง', ref: 'PR #7' } };
  d['tickets/OMX-911'] = { ...w, id: 'OMX-911', title: 'ไม่มี label', waitFor: 'อนุมัติ', order: 2, pts: 2, ask: { kind: 'approve', ref: 'PR #8' } };
  d['tickets/OMX-912'] = { ...w, id: 'OMX-912', title: 'รอดูแบบ', owner: 'des', prevOwner: 'des', waitFor: 'ดูแบบ', order: 3, ask: { kind: 'approve', ref: 'แบบ' } };
  d['tickets/OMX-913'] = { ...w, id: 'OMX-913', title: 'นัดทดสอบ', waitFor: 'นัดวันทดสอบ', order: 4 };
  d['designs/c'] = { ticket: 'OMX-912', title: 'แบบรออนุมัติ', status: 'pending', images: [], links: [], createdAt: ago(200) };
  return d;
};
const PLACES = [['#summary', '#wait-l', '#wait-m'], ['#board', '#lanes', '#bd-m'], ['panel', '#tkb', '#tk-m']];
const at = async (where, o = {}) => {
  const p = await open({ data: asked(), hash: where === 'panel' ? '#board' : where, ...o });
  if (where === 'panel') { await p.locator('.tk .tid', { hasText: 'OMX-910' }).click(); p.root = '#tk'; }
  return p;
};
const btn = (p, n) => p.locator(p.root || 'body').getByRole('button', { name: n, exact: true }); // the page behind the open panel has the same buttons
const OK = 'อนุมัติขึ้นเว็บจริง OMX-910', UNDO = 'ย้อนการอนุมัติ OMX-910';
await test('approve and undo from Summary, board and ticket panel, keyboard only', async () => {
  for (const [where, root, msg] of PLACES) {
    const p = await at(where);
    const r = p.locator(root);
    ok((await r.textContent()).includes('PR #7'), where + ' ref shown');
    eq(await btn(p, OK).textContent(), 'อนุมัติขึ้นเว็บจริง', where + ' label');
    ok((await btn(p, OK).getAttribute('class')).includes('pri'), where + ' approve is primary');
    const back = btn(p, 'ส่ง OMX-910 กลับให้ทีมแก้');
    eq(await back.textContent(), 'ส่งกลับให้ทีมแก้', where + ' secondary');
    ok(!(await back.getAttribute('class')).includes('pri'), where + ' send back is secondary');
    await btn(p, OK).focus(); await p.keyboard.press('Enter');
    await btn(p, UNDO).waitFor();
    let d = await doc(p, 'tickets/OMX-910');
    ok(d.status === 'progress' && d.movedBy === '' && d.prevOwner === 'dev1' && d.movedAt === d.decision.at, where + ' fields ' + JSON.stringify(d));
    eq(JSON.stringify([d.decision.result, d.decision.ref, d.decision.label]), JSON.stringify(['approved', 'PR #7', 'อนุมัติขึ้นเว็บจริง']), where + ' decision');
    ok(/อนุมัติแล้ว .+ · รอทีมทำต่อ/.test(await r.textContent()), where + ' approved line');
    eq(await btn(p, OK).count(), 0, where + ' approve gone');
    eq(await focus(p), UNDO, where + ' focus after approve');
    await p.keyboard.press('Enter'); await btn(p, OK).waitFor();
    d = await doc(p, 'tickets/OMX-910'); ok(d.status === 'wait' && d.decision === null, where + ' undone');
    ok(await focus(p) !== 'body' && await focus(p) !== OK, where + ' focus after undo is safe: ' + await focus(p));
    await btn(p, 'ส่ง OMX-910 กลับให้ทีมแก้').focus(); await p.keyboard.press('Enter');
    await p.waitForFunction(() => window.__read()['tickets/OMX-910'].status === 'todo');
    await p.waitForTimeout(50); ok(await focus(p) !== 'body', where + ' focus after send back');
    await closes(p, 'approve ' + where);
  }
});
await test('after approval: lanes, points, filter, and undo ends when the team moves it', async () => {
  const data = asked(); delete data['tickets/OMX-911'].sprint;
  const p = await open({ data, hash: '#board' });
  eq(await btn(p, 'อนุมัติ OMX-911').textContent(), 'อนุมัติ', 'default label');
  const pts = async (k) => parseInt(await p.locator(`.lane.${k} header span`).textContent(), 10);
  const [prog, count] = [await pts('progress'), await pts('wait')];
  await btn(p, OK).click(); await p.locator('.lane.progress [data-id="OMX-910"]').waitFor();
  eq(await pts('progress'), prog + 3, 'points move'); eq(await pts('wait'), count - 1, 'wait count');
  ok(await p.isHidden('#bd-u'), 'no unrelated undo button beside the approval message');
  await btn(p, 'อนุมัติ OMX-911').click(); await p.locator('.lane.progress [data-id="OMX-911"]').waitFor();
  eq(await pts('progress'), prog + 3, 'ticket outside the sprint stays on the board, not in the score');
  await p.locator('#bd-p button', { hasText: 'Harry' }).click(); ok((await lane(p, 'progress')).includes('OMX-910'), 'owner filter');
  await p.locator('#bd-p button', { hasText: 'Ron' }).click(); ok(!(await lane(p, 'progress')).includes('OMX-910'), 'other owner');
  await p.locator('#bd-p button', { hasText: 'ทุกคน' }).click();
  await p.evaluate(() => window.__write('tickets/OMX-910', (d) => { d['tickets/OMX-910'] = { ...d['tickets/OMX-910'], status: 'qa' }; }));
  await p.locator('.lane.qa [data-id="OMX-910"]').waitFor(); eq(await btn(p, UNDO).count(), 0, 'no undo once the team moved it');
  await closes(p, 'after approval');
});
await test('a changed ref is never approved, and a status the team changed is never undone', async () => {
  const put = (p, v) => p.evaluate((x) => { const d = window.__read(); d['tickets/OMX-910'] = { ...d['tickets/OMX-910'], ...x }; localStorage.setItem('__db', JSON.stringify(d)); }, v); // not yet received by the page
  for (const [where, root, msg] of PLACES) {
    const p = await at(where);
    await put(p, { ask: { kind: 'approve', label: 'อนุมัติขึ้นเว็บจริง', ref: 'PR #9' } });
    await btn(p, OK).click(); await p.locator(msg, { hasText: 'เปลี่ยนไปแล้ว' }).waitFor();
    ok((await p.locator(root).textContent()).includes('PR #9'), where + ' shows the new ref');
    eq((await p.evaluate(() => window.__writes)).length, 0, where + ' nothing written');
    await btn(p, OK).click(); await btn(p, UNDO).waitFor(); eq((await doc(p, 'tickets/OMX-910')).decision.ref, 'PR #9', where + ' new ref approved on the second press');
    await put(p, { status: 'qa' }); await btn(p, UNDO).click(); await p.locator(msg, { hasText: 'ย้อนการอนุมัติไม่ได้' }).waitFor();
    eq((await doc(p, 'tickets/OMX-910')).status, 'qa', where + ' team status kept');
    await closes(p, 'stale ' + where);
  }
});
await test('approve: failure, busy, no answer', async () => {
  for (const [where, , msg] of PLACES) {
    let p = await at(where);
    await p.evaluate(() => { window.__fail = 'tickets/'; }); await btn(p, OK).focus(); await p.keyboard.press('Enter');
    await p.locator(msg, { hasText: 'ไม่สำเร็จ' }).waitFor(); await p.waitForTimeout(50); eq(await focus(p), OK, where + ' back on the button');
    eq((await doc(p, 'tickets/OMX-910')).status, 'wait', where + ' unchanged');
    p.context().leases.set('tickets/OMX-910', { holder: 'other', expiresAt: Date.now() + 60000, version: 1 });
    await p.evaluate(() => { window.__fail = null; }); await btn(p, OK).click(); await p.locator(msg, { hasText: 'อีกหน้าต่าง' }).waitFor();
    eq((await doc(p, 'tickets/OMX-910')).status, 'wait', where + ' busy writes nothing');
    await closes(p, 'fail ' + where);
    p = await at(where, { clock: true });
    await p.evaluate(() => { window.__hang = 'tickets/'; }); await btn(p, OK).click(); await p.waitForFunction(() => window.__writes.length === 1);
    await p.clock.runFor(10500); await p.locator(msg, { hasText: 'ยังไม่ยืนยัน' }).waitFor(); eq((await p.evaluate(() => window.__writes)).length, 1, where + ' sent once');
    await closes(p, 'slow ' + where);
  }
});
await test('waiting for a design goes to its card; other waiting tickets are unchanged', async () => {
  for (const [where] of PLACES) {
    const p = await open({ data: asked(), hash: where === 'panel' ? '#board' : where });
    if (where === 'panel') { await p.locator('.tk .tid', { hasText: 'OMX-912' }).click(); p.root = '#tk'; }
    eq(await btn(p, 'อนุมัติ OMX-912').count(), 0, where + ' no second approval');
    await btn(p, 'ดูแบบและอนุมัติ OMX-912').focus(); await p.keyboard.press('Enter');
    await p.waitForFunction(() => document.activeElement.matches('article.ds') && document.activeElement.textContent.includes('แบบรออนุมัติ'), null, { timeout: 3000 });
    await p.waitForTimeout(100);
    const top = await p.evaluate(() => document.activeElement.getBoundingClientRect().top); ok(top >= -1 && top < 900, where + ' scrolled to the card: ' + top);
    eq(new URL(p.url()).hash, '#assets', where + ' tab'); ok(!(await p.evaluate(() => document.getElementById('tk').open)), where + ' panel closed');
    eq((await p.evaluate(() => window.__writes)).length, 0, where + ' nothing written');
    await closes(p, 'design ' + where);
  }
  const p = await open({ data: asked(), hash: '#board' }), c = p.locator('.tk[data-id="OMX-913"]');
  eq(await c.locator('.w button').allTextContents().then((x) => x.join()), 'ส่งกลับ To do', 'test appointment card');
  await p.goto(p.url().replace('#board', '#summary'));
  eq(await p.locator('#wait-l [data-k="OMX-913"] button:not(.tid)').allTextContents().then((x) => x.join()), 'ดู ticket', 'summary unchanged');
  await closes(p, 'plain wait');
});
await test('approve buttons: size, overflow and contrast', async () => {
  for (const [width, scheme] of [[1280, 'light'], [390, 'light'], [390, 'dark'], [320, 'light'], [320, 'dark']]) for (const [where, root] of PLACES) {
    const p = await at(where, { width, scheme }), name = `${where} ${width} ${scheme}`;
    await p.evaluate(() => document.fonts.ready);
    const check = async (state) => {
      const r = await p.evaluate((s) => { const h = document.querySelector(s), w = document.documentElement.clientWidth, n = [...h.querySelectorAll('button:not(.tid,.rel)')].filter((b) => b.getBoundingClientRect().height);
        return { small: n.filter((b) => b.getBoundingClientRect().height < 43.5).length, over: n.filter((b) => b.getBoundingClientRect().right > w + 1 || b.scrollWidth > b.clientWidth + 1).length, page: Math.max(document.documentElement.scrollWidth - w, document.getElementById('tk').open ? h.parentNode.scrollWidth - h.parentNode.clientWidth : 0) }; }, root);
      ok(!r.small && !r.over && r.page <= 0, `${name} ${state} ${JSON.stringify(r)}`);
      await p.evaluate(axe);
      const v = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations.map((x) => x.id + ': ' + x.nodes[0].html.slice(0, 90)));
      ok(!v.length, `${name} ${state} axe ${v.join(' | ')}`);
    };
    await check('waiting');
    if (shots && where === '#board' && width === 390 && scheme === 'light') await p.locator('.tk[data-id="OMX-910"]').screenshot({ path: join(shots, 'approve-390.png') });
    await btn(p, OK).click(); await btn(p, UNDO).waitFor(); await check('approved');
    await closes(p, name);
  }
});
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
