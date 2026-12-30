# 00 — Team Charter: Omnitrix Money (MVP_0001)

> Owner: PO/PM · Last updated: 2026-12-30 · Status: Active

## 1. Product & Mission

**Omnitrix Money** คือ web application (static SPA) ที่ช่วยผู้ใช้ "บันทึกรายรับ–รายจ่ายอัตโนมัติจากรูปสลิป" — ดึงรูปจาก Google Photos หรืออัปโหลดเอง → OCR ในเบราว์เซอร์ → แยกประเภท (สลิปเงินเดือน = รายรับ, สลิปโอนเงิน = รายจ่าย) และหมวดหมู่ให้อัตโนมัติ → ผู้ใช้ตรวจ/แก้ไขก่อนบันทึก รองรับการกรอกเองด้วยมือ และสลับภาษา TH/EN

**Sprint Goal ของ MVP_0001:** ผู้ใช้เปิดเว็บจาก GitHub Pages, อัปโหลดสลิปธนาคารไทย/สลิปเงินเดือน, เห็นรายการที่ระบบแยกประเภท–หมวดหมู่ให้, ยืนยันบันทึก และดู dashboard สรุปรายเดือนได้ — ข้อมูลอยู่ในเครื่องผู้ใช้เท่านั้น

### Architecture constraints (ตกลงแล้ว — เปลี่ยนต้องผ่าน Change Coordination §8)
| Area | Decision |
|---|---|
| App | React + TypeScript + Vite, static SPA |
| Hosting | GitHub Pages, deploy ผ่าน GitHub Actions (ไม่มี backend ใน MVP) |
| OCR | Tesseract.js (`tha+eng`) ทำงานใน browser |
| Classification | Rule-based keyword engine บน OCR text (type, category, amount, date, recipient/memo) |
| Storage | `localStorage` + JSON export/import (backup), CSV export |
| Auth | ไม่มี login ใน MVP |
| Google Photos | Google Photos **Picker API** + Google Identity Services OAuth, ตั้งค่า `VITE_GOOGLE_CLIENT_ID`; ถ้าไม่ตั้งค่า → ปุ่มแสดงสถานะ "ยังไม่ได้ตั้งค่า / Not configured" |
| i18n / UI | TH/EN switch, mobile-first responsive, WCAG 2.1 AA |

## 2. Team Roles & Responsibilities

| Role | Responsibilities | Decision rights |
|---|---|---|
| **PO/PM** | Product vision, จัดการ Product Backlog (เขียน story + AC, จัดลำดับ MoSCoW), รับ feedback จากผู้ใช้/ลูกค้า, ประสานงานการเปลี่ยนแปลง (change coordination), facilitate ceremonies (ทำหน้าที่ Scrum Master ร่วม), ยอมรับ/ปฏิเสธงานตอน Review | Priority, scope, การ accept story |
| **Designer** | UX flow, wireframe/UI spec (mobile-first), design tokens, copy TH/EN, empty/error states, a11y (contrast, focus, labels) | UI/UX ภายใต้ AC |
| **Dev** | Architecture & implementation, OCR/classification engine, unit tests, CI/CD (GitHub Actions → Pages), technical estimate, ชี้ technical risk | วิธี implement, tech design ภายใต้ constraints |
| **QA** | Test plan/test cases จาก AC (Given/When/Then), ชุดสลิปตัวอย่าง (test fixtures), exploratory/regression/a11y/cross-browser test, รายงาน bug, ยืนยัน DoD | Pass/Fail ของ story ต่อ AC & DoD |

ทุกคนร่วมกัน estimate (story points, Fibonacci 1,2,3,5,8; >8 ต้องแตก story)

### 2.1 ขนาดทีมและการแบ่งงาน Dev *(คำสั่งผู้ใช้ · 30 ธ.ค. 69, FB-020)*

**ทีม 5 agent:** PO/PM 1 · **Dev 2 (Dev 1, Dev 2)** · Designer 1 · QA 1 — หน้าที่ของ Dev ทั้งสองคนเหมือนกันตามตารางด้านบน

- **เจ้าของเดียวต่อ ticket:** PO ระบุ Dev 1 หรือ Dev 2 ตอน Planning · งานที่ต่อเนื่องกัน (เช่น spike → ฟีเจอร์) ให้คนเดิมทำ
- **แยก worktree และ branch:** คนละ worktree, หนึ่ง branch ต่อ ticket · ไม่แก้ใน worktree ของคนอื่น
- **ไม่แก้ไฟล์เดียวกันพร้อมกัน:** ก่อนเริ่มให้บอกไฟล์หลักที่จะแก้ · ถ้าทับกัน PO เรียงลำดับ คนที่สองเริ่มจาก branch ที่ merge แล้ว · ไฟล์ร่วม (`data.json`, copy deck, tokens) แก้เป็น commit เล็กและ rebase ก่อนส่ง
- **Review กันเอง:** PR ของ Dev 1 ให้ Dev 2 review และกลับกัน ก่อนส่ง QA (DoD #1) · ผู้ใช้เป็นคนอนุมัติ merge เข้า `main`
- **WIP** ≤ 2 ticket ต่อคนตาม §6

## 3. Definition of Ready (DoR)
Story จะถูกดึงเข้า Sprint Planning ได้เมื่อ:
1. เขียนในรูป "As a … I want … so that …" และมี ID (`OMX-xxx`)
2. มี Acceptance Criteria แบบ Given/When/Then ที่ QA ทดสอบได้ ครอบคลุม happy path + error/edge case หลัก
3. ระบุ priority (MoSCoW) และ dependency แล้ว
4. Designer มี UI spec/wireframe (ถ้ามี UI) และ copy TH/EN
5. ผ่าน Grooming และ estimate แล้ว ขนาด ≤ 8 points (ทำเสร็จได้ใน 1 sprint)
6. ไม่มีคำถามค้าง (open question) ที่ block การเริ่มงาน; test data (เช่น ตัวอย่างสลิป) พร้อมหรือมีแผนแล้ว — สำหรับ story ด้าน parser/extraction ต้องมี golden fixtures ก่อนเริ่ม (fixture-first)
7. **Environment access verified** — repo push access, deploy target (GitHub Pages) และ external credentials ที่ story ต้องใช้ (เช่น Google OAuth Client ID) พร้อมแล้ว หรือมี owner + วันที่ชัดเจน และมี stub ให้พัฒนาต่อได้ *(added after Sprint 1 Retro)*

## 4. Definition of Done (DoD)
Story ถือว่า Done เมื่อ:
1. Code merge เข้า `main` ผ่าน Pull Request ที่มีคน review อย่างน้อย 1 คน
2. ผ่าน TypeScript type check, lint และ unit tests ใน CI (GitHub Actions) — logic สำคัญ (parser/classifier/storage) มี unit test
3. QA ทดสอบผ่านทุก AC บน build ที่ deploy แล้ว (GitHub Pages) บน Chrome desktop + mobile viewport (และ Safari iOS/Android Chrome ตามความเหมาะสม)
4. UI มีข้อความครบทั้ง TH และ EN (ไม่มี hard-coded string)
5. ผ่าน a11y check พื้นฐาน: keyboard navigation, focus visible, label/aria, contrast AA (axe/Lighthouse ไม่มี critical issue)
6. ไม่มี bug ระดับ Critical/High ค้าง
7. ไม่ส่งรูป/ข้อมูลผู้ใช้ออกนอก browser (ยกเว้นเรียก Google API ตาม OMX ที่เกี่ยวข้อง)
8. เอกสารที่เกี่ยวข้อง (README / setup env / CHANGELOG) อัปเดตแล้ว
9. PO accept ใน Sprint Review

## 5. Ceremony Calendar (Sprint = 1 สัปดาห์แบบ compressed)

| Day | Ceremony | Timebox | Participants | Output |
|---|---|---|---|---|
| Day 0 (ก่อน Sprint) | **Backlog Grooming / Refinement** | 60 นาที | ทั้งทีม | Story ผ่าน DoR, estimate, แตก story ใหญ่ |
| Day 1 (จันทร์) เช้า | **Sprint Planning** | 60 นาที | ทั้งทีม | Sprint Goal, Sprint Backlog, task breakdown |
| Day 1–5 ทุกวัน | **Daily Stand-up** | 15 นาที | ทั้งทีม | ทำอะไรเมื่อวาน / วันนี้ / อุปสรรค |
| Day 3 (พุธ) | **Mid-sprint Grooming** | 30 นาที | ทั้งทีม | เตรียม backlog sprint ถัดไป + feedback ใหม่ |
| Day 5 (ศุกร์) บ่าย | **Sprint Review / Demo** | 45 นาที | ทีม + ลูกค้า/ผู้ใช้ | Demo บน GitHub Pages, รับ feedback → Feedback Log |
| Day 5 (ศุกร์) ท้ายวัน | **Retrospective** | 30 นาที | ทั้งทีม | Keep / Problem / Try, action items ≤ 3 ข้อ (มีเจ้าของ) |

> ในโหมด compressed (เช่น ทำงานภายในวันเดียว) ให้คงลำดับเดิม: Grooming → Planning → (Daily checkpoints) → Demo/Review → Retro

### 5.1 Sprint Report ทุกครั้งที่จบ sprint *(กฎจากผู้ใช้ · 14 ธ.ค. 69)*

- ทุก Sprint Review ต้องมี **Sprint Report** ตาม `docs/agile/templates/sprint-report.md` บันทึกที่ `docs/agile/sprints/sprint-N/06-sprint-report.md` และส่งผู้ใช้เป็นหน้าเอกสาร
- **Progress:** ทุก ticket ใน sprint ระบุสถานะ **Done / On track / Delay** (Delay ต้องมีสาเหตุและแผนใหม่) อ้างจาก Spendy board
- **Bug:** จำนวนตาม severity **Critical / High / Medium / Low** (เปิด, แก้แล้ว, ยกไป) และแผนแก้ของ **ทุก bug ที่ยังเปิด**: ticket, วิธีแก้, sprint/วันที่เป้า, effort
- PO รวบรวม · QA รับผิดชอบตัวเลข bug และคุณภาพ · Dev/Designer ยืนยันสถานะงานของตัวเอง

## 6. Working Agreement
- **Single source of truth:** Product Backlog = `docs/agile/01-product-backlog.md`; feedback = `docs/agile/feedback-log.md`
- **Git flow:** branch ชื่อ `feat/OMX-xxx-short-name`, `fix/OMX-xxx-…`; commit message อ้างอิง story ID; ห้าม push ตรงเข้า `main`
- **WIP limit:** คนละไม่เกิน 2 story ที่ In Progress พร้อมกัน
- **Status flow:** `New → Ready → In Progress → In Review → In QA → Accepted (pending deploy) → Done` (หรือ `Blocked`). `Accepted (pending deploy)` = PO accepted with every AC verified on a local production build, while DoD #1/#3/#9 still wait on deploy. It does **not** count as Done or as velocity
- **Checkpoint:** commit at least every half-day; long-running test runs write results incrementally *(Sprint 1 Retro)*
- **Communication:** ติดขัดเกิน 2 ชั่วโมง แจ้งทันที ไม่ต้องรอ Daily; การตัดสินใจสำคัญบันทึกเป็นลายลักษณ์อักษร (ใน PR/issue หรือ doc)
- **Quality first:** ไม่ข้าม test เพื่อให้ทัน; ถ้าไม่ทัน → ลด scope ร่วมกับ PO
- **Privacy by default:** รูปสลิปประมวลผลใน browser เท่านั้น; ห้าม log ข้อมูลการเงินผู้ใช้ออกนอกเครื่อง; ห้าม commit secret (Client ID ใช้ผ่าน env/GitHub Actions variables)
- **Language:** เอกสารภาษาไทยใช้ศัพท์เทคนิคภาษาอังกฤษได้; code/comment ภาษาอังกฤษ
- **Respect & blameless:** Retro เน้นที่ระบบ/กระบวนการ ไม่โทษตัวบุคคล

### 6.1 Spendy board — อัปเดตทุกครั้งที่ ticket เปลี่ยนสถานะ *(กฎจากผู้ใช้ · 23 พ.ย. 69)*

- **ทุก role (PO, Designer, Dev, QA)** ที่เริ่ม ส่งต่อ หรือทำ ticket เสร็จ ต้องอัปเดตสถานะบน Spendy board ทันทีในงานชิ้นเดียวกัน ไม่รอ stand-up
- วิธีอัปเดต: `node docs/agile/board/board.mjs set <OMX-id> <backlog|blocked|todo|progress|qa|done> [--note "..."]` · item ใหม่: `board.mjs add ...` · re-estimate / ย้าย sprint (คอลัมน์ไม่เปลี่ยน): `board.mjs edit <OMX-id> --pts N --sprint S2|S3|- [--note ...]` *(เพิ่ม 23 พ.ย. 69 — ยอดรวม Sprint บนบอร์ดนับจาก field sprint)* · แล้ว commit `docs/agile/board/data.json` พร้อมงาน
- คอลัมน์: Dev เริ่มงาน → `progress` · ส่ง QA → `qa` · QA ผ่าน + PO รับ → `done` · ติด blocker → `blocked` (ใส่ `--note` ว่าติดอะไร)
- หลังอัปเดต ผู้ประสานงาน (orchestrator) รัน `board.mjs build` แล้ว publish `docs/agile/board/dist/index.html` ไปที่ artifact "Spendy Sprint 2 Board" เดิม
- Daily stand-up และ DoD อ้างสถานะจากบอร์ดนี้
- **Lane "รอฉัน"** *(30 ธ.ค. 69)*: ticket ที่ไปต่อไม่ได้จนกว่าผู้ใช้ตอบ ต้องเขียนว่ารออะไรจากผู้ใช้ · ทีมย้ายเข้า lane นี้ได้ แต่ผู้ใช้เป็นคนย้ายออก
- **ผู้ใช้ย้ายจาก "รอฉัน" ไป To do → PO แจกงานใหม่ในรอบถัดไป:** อ่านคำตอบ, ระบุเจ้าของ (เจ้าของเดิมก่อน ถ้าไม่ว่างให้คนอื่น), จัดลำดับในคิวของคนนั้น และอัปเดต `tickets.json` · ก่อนแจก ticket ไม่มีเจ้าของและห้ามใครเริ่ม · คำตอบยังไม่พอ → ส่งกลับ "รอฉัน" พร้อมคำถามที่ชัดขึ้น

### 6.2 ดีไซน์ต้องผ่านการอนุมัติบนบอร์ดก่อนทำ *(กฎจากผู้ใช้ · 30 ธ.ค. 69)*

- หน้าจอใหม่หรือหน้าจอที่เปลี่ยนชัดเจน: Designer ส่งภาพและ mockup ที่กดดูได้ → orchestrator ใส่ในแท็บ **"ดีไซน์รออนุมัติ"** ของ Spendy board (collection `designs`, สถานะ `pending`)
- **Dev เริ่มได้เมื่อสถานะเป็น `approved`** ซึ่งผู้ใช้กดเองเท่านั้น ทีมไม่กดแทน · `changes` = Designer แก้ตามความเห็นแล้วส่งใหม่ · ขึ้นเว็บจริงแล้ว = `shipped`
- PO/orchestrator อ่านผลอนุมัติจากบอร์ดก่อน Planning และก่อนเริ่มแต่ละ ticket ที่มี UI แล้วสะท้อนเป็นสถานะ ticket
- ไฟล์ทดสอบอยู่แท็บ **"ไฟล์ทดสอบ"** (collection `files`) QA ดึงไปใช้ในเครื่องที่ `tests/fixtures/real-slips/images/` · **ห้าม commit สลิปจริง** และห้ามแชร์บอร์ดต่อขณะมีสลิปจริงอยู่

### 6.3 รุ่น model และการประหยัดโควตา *(ผู้ใช้อนุมัติ · 31 ธ.ค. 69)*

| คน | Model | หมายเหตุ |
|---|---|---|
| PO (Hermione) | Sonnet | |
| Designer (Luna) | Sonnet | ออกแบบหน้าใหม่ทั้งชุด = Opus |
| Dev 2 (Ron) | Sonnet สำหรับ bug Medium/Low และงานบอร์ด · Opus สำหรับ High/Critical | |
| Dev 1 (Harry) | Opus | ตัวอ่านสลิป, sync |
| QA (Neville) | Opus | ด่านสุดท้ายก่อนขึ้นเว็บ |

- เปลี่ยนเมื่อจบงานที่ทำอยู่ ไม่เปลี่ยนกลาง bug High/Critical · งานใหม่ = เปิด agent ใหม่พร้อมสรุปสั้น ไม่ resume ประวัติยาว
- งานของ agent ที่ลดรุ่นต้องพลาดหรือแก้ซ้ำ → กลับเป็น Opus และแจ้งผู้ใช้

## 7. Feedback Intake Process
ช่องทาง: Sprint Review/Demo, GitHub Issues, ข้อความจากลูกค้า/ผู้ใช้, ผลการทดสอบของ QA, ข้อเสนอจากทีม

```
Feedback เข้ามา
   │ 1. Capture   — PO บันทึกลง feedback-log.md (FB-xxx) ภายใน 1 วันทำการ
   ▼
   │ 2. Triage    — PO จัดประเภท: Bug / Feature request / Improvement / Question / UX
   │                 และตัดสินใจ: Accept / Merge กับ story เดิม / Defer / Reject (พร้อมเหตุผล)
   ▼
   │ 3. Backlog   — ถ้า Accept: PO สร้าง/อัปเดต story (OMX-xxx) + AC + MoSCoW
   │                 แล้วลิงก์กลับใน feedback-log
   ▼
   │ 4. Grooming  — ทีมทบทวน, Designer/Dev/QA ให้ข้อมูล, estimate, ตรวจ DoR
   ▼
   │ 5. Planning  — ถ้า priority สูงพอ ดึงเข้า Sprint ถัดไป
   ▼
   │ 6. Close loop — แจ้งผู้ให้ feedback ถึงผลการตัดสินใจ / release ที่แก้แล้ว
```
- **Bug Critical** (เช่น ข้อมูลหาย, app ใช้งานไม่ได้, ข้อมูลรั่ว) → ข้ามคิว: PO แจ้งทีมทันที, Dev hotfix ใน sprint ปัจจุบัน, QA verify
- คำขอระหว่าง Sprint ที่ไม่ใช่ Critical → เข้า backlog ไว้สำหรับ Sprint ถัดไป (ไม่เปลี่ยน Sprint Backlog กลางคัน)

## 8. Change-Coordination Process
ใช้เมื่อต้องเปลี่ยน scope, AC, architecture constraint, design หรือ priority ระหว่างทาง

1. **Raise** — ใครก็ได้แจ้ง change request ต่อ PO (ระบุ: อะไร, ทำไม, ผลกระทบที่คาด)
2. **Impact analysis** (PO ประสาน ≤ 1 วัน) — Dev: effort/technical risk; Designer: UX/flow; QA: test & regression impact
3. **Decide** — PO ตัดสินใจเรื่อง scope/priority; การเปลี่ยน architecture constraint ต้องเห็นชอบทั้งทีม (PO + Dev เป็นหลัก) และบันทึกเป็น ADR สั้น ๆ (`docs/adr/`)
4. **Trade-off** — ถ้าเพิ่มงานเข้า Sprint ปัจจุบัน ต้องเอา story ขนาดเท่ากันออก (Sprint Goal ต้องไม่เสีย); ถ้ากระทบ Sprint Goal → PO อาจยกเลิก/ปรับ Sprint Goal ร่วมกับทีม
5. **Communicate** — PO อัปเดต backlog (AC/status/priority), แจ้งทีมใน Daily/ช่องทางทีม และแจ้งลูกค้าถ้ากระทบสิ่งที่สัญญาไว้
6. **Track** — บันทึก change ใน Change Log ด้านล่าง

### Change Log
| Date | Change | Reason | Impact | Decided by |
|---|---|---|---|---|
| 2026-11-13 | Baseline charter & architecture constraints | Sprint 0 kickoff | — | PO + Team |
| 2026-11-13 | Grooming decisions: Tesseract assets self-hosted from pinned npm at build; hand-rolled SVG charts; money = integer satang; dates = `YYYY-MM-DD` Asia/Bangkok; QA owns synthetic slip fixtures | Sprint 1 Grooming (OQ1–OQ4) | Backlog v2 AC; ADRs 0001–0003 | PO + Team |
| 2026-11-13 | Sprint 1 commits all Must stories (77 pts, incl. Google Photos 003a/003b/004) with extended capacity vs ~40 pts velocity; Should = stretch | Customer explicitly requires Google Photos, auto-categorisation and external hosting in MVP_0001 | Schedule risk accepted; Day-3 checkpoint; Must cut-last order in sprint plan | PO + Team |
| 2026-11-13 | New status `Accepted (pending deploy)`; DoR #7 "Environment access verified"; DoR #6 fixture-first for parser stories; half-day checkpoint rule | Sprint 1 Review/Retro: deploy blocked all sprint (B1), late fixtures, container restart | Sprint 1 stories recorded as Accepted (pending deploy), 0 pts Done until Pages verification (OMX-048) | PO + Team |
| 2026-11-13 | Sprint 2 planned at measured velocity (~40) minus UAT/hotfix buffer; AI-assisted throughput tracked separately | Retro AI-3: the 77 pts overcommit worked only thanks to AI agents | Sprint 2 candidate list in backlog §9 | PO + Team |
| 2026-11-23 | Sprint 2 mid-sprint scope change (Day 1): +OMX-053 (2, BUG-011 High) +OMX-054 (1, BUG-013) · re-estimate 049 3→5, 050b 2→3, 048 2→3 · เลื่อน 040/045/046 (4) → Sprint 3 · commit 26 → **29** | OMX-042 วัดสลิปจริง n=16: ยอดผิดแบบเงียบ 2/16 (High), payee 0/16, category ใบชัด 0/9 — Sprint Goal (อ่านสลิปจริงให้ถูก) เสี่ยงถ้าไม่ขยาย scope | trade-off ตาม §8 ข้อ 4: เอา Could 4 pts ออก, commit ≤ ~30 + buffer ~10 ≤ velocity ~40 · `sprints/sprint-2/02-sprint-planning.md` §9 | PO (Dev ยืนยัน estimate Day 2) |
| 2026-12-30 | ทีมเป็น 5 agent: PO 1, Dev 2, Designer 1, QA 1 + กติกาแบ่งงาน Dev (§2.1) | คำสั่งผู้ใช้ (FB-020) | ทำงานขนานได้ · ยังใช้ velocity 24 จนกว่าจะวัดจริงใน S4 | ผู้ใช้ |

## 9. Risks & Assumptions (initial)
| Risk | Mitigation |
|---|---|
| OCR ภาษาไทยของ Tesseract.js แม่นยำไม่สูง (font/ความละเอียด) | Image pre-processing (grayscale/scale), parser ทนต่อ noise, หน้าตรวจ/แก้ไขก่อนบันทึกเสมอ |
| Language data `tha` ขนาดใหญ่ → โหลดช้า | Lazy-load worker ครั้งแรกที่ใช้, แสดง progress, cache โดย browser |
| Google Photos Picker API ต้องมี OAuth Client ID + authorized origin | สถานะ "Not configured" ที่ชัดเจน; README อธิบายการตั้งค่า |
| localStorage จำกัด ~5MB และหายได้ถ้าล้าง browser | ไม่เก็บรูปเต็ม (เก็บแค่ข้อมูล + hash), เตือนให้ export backup |
| รูปแบบสลิปแต่ละธนาคารต่างกัน | Keyword dictionary แยกต่อธนาคาร, ชุด test fixtures จาก QA |
