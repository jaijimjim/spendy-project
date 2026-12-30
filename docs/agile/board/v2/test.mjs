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
// in-memory db kept in sessionStorage so that a reload sees what was saved
function mock({ data, mode }) {
  if (window.top !== window) return;
  const KEY = '__db';
  if (!sessionStorage.getItem(KEY)) sessionStorage.setItem(KEY, JSON.stringify(data));
  const read = () => JSON.parse(sessionStorage.getItem(KEY));
  const subs = [];
  window.__subs = {}; window.__fail = null; window.__deleted = [];
  const snap = (id, v) => ({ id, exists: v !== undefined, data: () => (v === undefined ? undefined : Object.freeze(structuredClone(v))), metadata: { fromCache: false } });
  const col = (c) => { const d = read(); return { docs: Object.keys(d).filter((k) => k.startsWith(c + '/') && k.split('/').length === c.split('/').length + 1).map((k) => snap(k.split('/').pop(), d[k])), metadata: { fromCache: false } }; };
  const write = async (path, f) => {
    await new Promise((r) => setTimeout(r, window.__delay || 15));
    if (window.__fail && path.startsWith(window.__fail)) throw new Error('denied');
    const d = read(); f(d); sessionStorage.setItem(KEY, JSON.stringify(d));
    subs.filter((s) => path.startsWith(s.c + '/')).forEach((s) => s.cb(col(s.c)));
  };
  window.__write = write; window.__read = read;
  const db = {
    collection: (c) => ({
      add: (v) => write(c + '/n' + Date.now() + Math.random().toString(36).slice(2), () => {}).then(() => write(c + '/x', (d) => { d[c + '/n' + Object.keys(d).length] = v; })),
      onSnapshot: (cb, err) => { window.__subs[c] = (window.__subs[c] || 0) + 1; if (mode === 'error') { setTimeout(() => err(new Error('no')), 5); return; } if (mode === 'hang') return; subs.push({ c, cb }); setTimeout(() => cb(col(c)), 5); },
    }),
    doc: (p) => ({
      get: async () => snap(p.split('/').pop(), read()[p]),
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
async function open({ hash = '', width = 1280, scheme = 'light', mode = '', data = seed(), clock = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e)));
  page.on('dialog', (d) => { page.errors.push('native dialog'); d.dismiss(); });
  await page.route('**/*', (r) => { const u = r.request().url(); if (u.includes('fonts.googleapis')) return r.fulfill({ contentType: 'text/css', body: fonts }); return u.split('#')[0] === BASE + 'index.html' ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: readFileSync(join(dir, 'index.html')) }) : r.abort(); });
  if (clock) await page.clock.install();
  await page.addInitScript(mock, { data, mode });
  await page.goto(BASE + 'index.html' + hash);
  if (!mode) await page.waitForFunction(() => document.getElementById('note').hidden);
  return page;
}
const lane = (p, k) => p.locator(`.lane.${k} .tk`).evaluateAll((l) => l.map((n) => n.dataset.id).join());
const closes = async (p, where) => { ok(p.errors.length === 0, `${where}: ${p.errors}`); ok(!(await p.evaluate(() => window.__pwn)), where + ': injected HTML ran'); await p.context().close(); };
// open bugs from QA (docs/agile/sprints/sprint-3/qa-board-v2.md): printed, never counted as pass or fail.
// f returns true when the page behaves correctly; then move the case into a normal test.
const known = async (id, name, f) => { let good; try { good = await f(); } catch (e) { good = String(e).split('\n')[0]; } console.log(good === true ? `  FIXED? ${id} ${name}: move it to a normal test` : `  KNOWN BUG ${id} ${name}${good ? ': ' + good : ''}`); };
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
await test('known bugs (reported, not counted)', async () => {
  const card = (p) => p.locator('#dList .ds').first();
  let p = await open({ hash: '#assets' });
  await known('B1', 'design note from another window is overwritten without warning', async () => {
    await card(p).locator('textarea').focus();
    await p.evaluate(() => window.__write('designs/a', (d) => { d['designs/a'] = { ...d['designs/a'], status: 'changes', note: 'จากอีกหน้าต่าง' }; }));
    await card(p).locator('.tag', { hasText: 'ขอให้แก้' }).waitFor();
    await card(p).getByRole('button', { name: 'อนุมัติให้ทำ' }).click(); await p.waitForTimeout(200);
    return p.evaluate(() => window.__read()['designs/a'].note === 'จากอีกหน้าต่าง');
  });
  await known('B4', 'upload failure message disappears', async () => {
    await p.evaluate(() => { window.__fail = 'files/'; });
    await p.setInputFiles('#upI', { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('x') }); await p.click('#upB');
    await p.locator('#fMsg', { hasText: 'ไม่สำเร็จ' }).waitFor(); await p.evaluate(() => { window.__fail = null; return window.__write('files/f', () => {}); }); await p.waitForTimeout(100);
    return (await p.textContent('#fMsg')).includes('ไม่สำเร็จ');
  });
  await p.context().close();
  p = await open({ hash: '#agents' });
  await known('B2', 'two windows save a prompt at the same moment', async () => {
    await p.evaluate(() => { window.__delay = 200; }); await p.fill('#prompt', 'ของฉัน'); await p.click('#pr-s');
    // the other window's v2 lands after this window has checked the version, while it archives v1
    await p.waitForTimeout(80); await p.evaluate(() => { const k = '__db', d = window.__read(); d['agents/qa'] = { ...d['agents/qa'], prompt: 'ของอีกหน้าต่าง', version: 2 }; sessionStorage.setItem(k, JSON.stringify(d)); });
    await p.waitForFunction(() => !document.querySelector('#pr-m').textContent.includes('กำลังบันทึก'));
    return p.evaluate(() => JSON.stringify(window.__read()).includes('ของอีกหน้าต่าง'));
  });
  await known('B3', 'unsaved text is lost on reload without warning', async () => {
    await p.evaluate(() => { window.__delay = 0; }); await p.click('#prompt'); await p.keyboard.type('ยังไม่บันทึก'); const n = p.errors.length; await p.reload({ timeout: 5000 }).catch(() => {}); await p.waitForFunction(() => document.getElementById('prompt').value);
    return p.errors.length > n || (await p.inputValue('#prompt')).includes('ยังไม่บันทึก');
  });
  await p.context().close();
  p = await open({ hash: '#agents', width: 320 });
  await known('B5', 'the current tab is outside the screen at 320 px', async () => { await p.evaluate(() => document.fonts.ready); const r = await p.locator('.tabs [aria-current]').evaluate((n) => [n.getBoundingClientRect(), n.parentNode.getBoundingClientRect()].map((b) => Math.round(b.right))); return r[0] <= r[1] + 1 || r.join(' > '); });
  await known('B6', 'keyboard focus is lost after saving a prompt', async () => { await p.fill('#prompt', 'x'); await p.focus('#pr-s'); await p.keyboard.press('Enter'); await p.locator('#pr-m', { hasText: 'v2' }).waitFor(); return p.evaluate(() => document.activeElement !== document.body); });
  await p.context().close();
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
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
