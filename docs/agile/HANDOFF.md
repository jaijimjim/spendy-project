# HANDOFF — Spendy Money (MVP_0001, เดิม Omnitrix Money) · **Sprint 3 เลยแผน — sync สถานะ + scope change (30 ธ.ค. 69)** · commit 24 pts · Done 6

อัปเดต: 30 ธ.ค. 2569 · Repo: github.com/jaijimjim/spendy-project (**public** · เปลี่ยนชื่อจาก omnitrix-project เมื่อ 23 พ.ย. 69) · **Live: https://jaijimjim.github.io/spendy-project/ — ใช้งานได้แล้ว** (หน้า "Home · Spendy Money")

> **อัปเดตล่าสุด (30 ธ.ค. 69 — PO sync สถานะจริง + FB-019):**
> - **Git/live:** `main` = **`68af4a5`** = live · ผู้ใช้ merge เองแล้ว: **PR #4** (17 ธ.ค., `d301fc5`: 060a, 061, 064 + BUG-022..034 — QA ทีม pass ครบก่อน merge) → Deploy `50090502343` + post-deploy `50092267414` ✓ · **PR #5** (22 ธ.ค., `68af4a5`: 062, 058, 060b — ทำใน session อื่น, **ไม่ผ่าน QA ของทีม**, มีแต่ CI ✓ ไม่มี screenshot) → Deploy `50947880917` + post-deploy `50949019990` ✓ · branch เอกสารนี้ `s3-sync-gphotos-removal` (= `main` + merge `sprint-3`) — ยังไม่ push · tag `v0.1.0-uat` ยังไม่อยู่บน remote · `ci/omx-028-failing-proof` ยังอยู่บน remote (รอผู้ใช้ลบ)
> - **Board (S3, 24 pts):** Done **6** (060a, 061, 064 — PO accept 30 ธ.ค.) · QA **11** (062, 058, 060b — QA ย้อนหลังบน live) · Progress **2** (065) · To Do **5** (043, 066a)
> - **การตัดสินใจผู้ใช้ (FB-019):** **เลิก Google Photos** → 003a/003b/041 = Won't, OMX-004 superseded, **UQ3/B2 ปิด** (ไม่ต้องใช้ Client ID) · **OMX-065** ถอด Google Photos (Must 2, Dev ทำใน worktree แยก — ปุ่มเลือกหลายรูปคงไว้) · ผู้ใช้ต้องการ **"ไม่เลือก แต่ sync รูปเองเลย"** → **OMX-066a** spike `showDirectoryPicker` (Chrome Android ≥ 132; เลือกโฟลเดอร์ครั้งเดียว, handle ใน IndexedDB, สแกนรูปใหม่เมื่อเปิดแอป — **เว็บอ่านแกลเลอรีทั้งเครื่อง/ทำงานเบื้องหลังไม่ได้**) พิสูจน์บน S25 (Must 2, S3) → **OMX-066b** ฟีเจอร์ (Must, est. 5, S4 #1) · ทางสำรอง = แอป Android native (ผู้ใช้ตัดสิน) · แอป**ยังไม่เป็น PWA** (ไม่มี manifest/SW)
> - **Capacity:** commit 20 → **24** (ใช้ buffer hotfix ~4 หมด) · cut order ใหม่: 066a → S4 ก่อน (planning §9) · **Delay:** sprint ยาวเกินแผน (ควรปิด 20–22 ธ.ค.) → **เสนอปิด ส. 2 ม.ค. 70** หลัง session ผู้ใช้ U-2 ศ. 1 ม.ค. ~21:00 (043 + 066a + re-test 8 สลิป) — daily Day 6
> - **โฟลเดอร์สลิปบน S25 (30 ธ.ค.):** ใต้ `Pictures/` — K PLUS 85, Krungsri 51, Krungthai NEXT 5, MAKE by KBank 432, PaoTang 72 (~645) · Krungsri/PaoTang ยังไม่เคยวัด → OMX-057 AC1b ก่อนเปิด 066b ให้ 2 โฟลเดอร์นี้
> - **ผู้ใช้เลือกทางเว็บก่อน (30 ธ.ค.):** เปิดแอปแล้วต้องดึงเอง ยกเว้นเลือกโฟลเดอร์ครั้งแรก 1 ครั้ง · แอป Android = Deferred · ผล gate 066a (สิทธิ์ยังอยู่ไหมเมื่อเปิดครั้งถัดไปบน S25) = จุดที่กลับไปถามเรื่อง Android
> - **ผล QA PR #5 (30 ธ.ค.):** 062 รับ AC แต่ขาด DoD #1/#3 · 058 รอ BUG-039 (Dev 1) · **060b ไม่ผ่าน BUG-036 High บนเว็บจริง** (Dev 2) — planning §10 · แบบ 066b อนุมัติแล้ว · แบบบอร์ดรอบ 4 (067) อนุมัติแล้ว → 068–074 ทำขนานนอก commit S3 หลัง bug High ของแอป · รายละเอียด ticket ใน `board/tickets.json`
> - **ค้างจากผู้ใช้:** สลิปตัวอย่าง Krungsri + PaoTang แอปละ 3–5 ใบ · merge PR 065 · tag `v0.1.0-uat` · ลบ `ci/omx-028-failing-proof` · re-test 8 สลิปบน live · DQ1–DQ6 · วัน U-2 (S25 + TalkBack) · backlog **v12**
>
> *(ก่อนหน้า — 16 ธ.ค. 69 ~08:45, Sprint 3 Planning)* ผู้ใช้สั่ง "ลองทำเพิ่มอีก" แต่**ยังไม่ตอบ** U1–U7 / DQ1–DQ6 → ทีมเดินหน้าด้วยสมมติฐาน (`sprints/sprint-3/02-sprint-planning.md` **§2** — เปลี่ยนได้ทันทีเมื่อผู้ใช้ตอบ) · **Goal:** บันทึกสลิปหลายใบโดยยอดไม่ผิดแบบเงียบ (ยืนยันยอดก่อนบันทึก) + UI เข้าถึงได้บนมือถือจริง + หมวดบริจาค/ท่องเที่ยว + bug CI → re-test 8 สลิป + S25 Ultra/TalkBack → UAT entry · **Commit 20 pts** (velocity S2 24 − buffer hotfix ~4): **061 (2) + 064 (2) — Dev เริ่มแล้ว** (worktree `feat/s3-dev-061-064`) → **060a (2, Must High) → 062 (2) → 058 (4) → 060b (5)** · **043 (3)** = session ผู้ใช้ U-2 ~21:00 Day 4 (เสนอ ส. 19 ธ.ค.) · stretch 063 → 029 → 046 → 040 (+ B2 003a/b/041) · S4 candidate 039/045/055/056/057 · **สมมติฐานหลัก:** DQ1 ยืนยันยอด**ทุกใบ** · DQ2 ปุ่มธีม อัตโนมัติ/สว่าง/มืด · DQ3 ทดสอบ 100% + 200% · DQ4/DQ5 icon + tint 6 กลุ่มตาม audit · DQ6 มือเดียว ปุ่มหลักใน footer · UQ3 Google Photos = **"Not configured"** ใน UAT · re-test 8 สลิป + push approval = **session U-1 คืนนี้ ~21:00** (ยอดผิดเงียบ → bug High ใหม่ = hotfix อันดับ 1 ใช้ buffer ~4) · board → Sprint 3 (commit line 20 / สเกล 24) · backlog **v11** · daily `sprints/sprint-3/03-daily-standup.md` · branch `sprint-3` (เอกสาร PO) · **ห้าม push จนผู้ใช้อนุมัติ**
>
> *(ก่อนหน้า — 15 ธ.ค. 69, ปิด Sprint 2)* PR #3 merge → `main` = **`f2d6983`** · CI ✓ · Deploy `49586718209` ✓ · **post-deploy `49588307837` ✓** (e2e live 87 passed, HAR ✓, LCP 0.76 s, a11y 100) · **PO accept → Done:** 028, 048, 051, 049, 050a, 050b, 053, 054 → **velocity S2 = 24/29 (83%)** · Sprint 1 **92 pts → Done** · tag **`v0.1.0-uat` → `f2d6983` (local, ยังไม่ push)** · **043 (3) + 029 (2) → S3 carry-over** · OMX-059 = spike Done → ใหม่ **060a (2, Must High) · 060b (5) · 061 (2, BUG-019) · 062 (2, รวม 047) · 063 (1) · 064 (2, BUG-020/021)** · 058 3 → 4 · bug: Critical 0 · High 4 (เปิด 0 — 009/010/011 แก้+deploy รอผู้ใช้ re-test) · Medium 6 (เปิด 0 — 013 รอ re-test) · Low 11 (เปิด 9) · เอกสาร: `sprints/sprint-2/04-sprint-review.md`, `05-retrospective.md`, **`06-sprint-report.md`**, `sprints/sprint-3/00-grooming-agenda.md` (commit เสนอ ≈ 20) · backlog **v10** · **ห้าม push จนผู้ใช้อนุมัติ**
>
> *(ก่อนหน้า — 14 ธ.ค. 69, resume)* งาน**หยุด 23 พ.ย. → 14 ธ.ค.** (ลิมิตการใช้งาน agent) · Dev ทำ bundle 049/050a/050b + 051/053/054 เสร็จบน **`feat/s2-parser-fixes` = PR #3 (รอ merge** — QA re-verify 049/050a/050b หลังเพิ่ม Layer B template b19/d25/b20/b21 + promote สลิปจริง 16 ใบ, BUG-016 แก้แล้ว) · **PR #2** (`ci/omx-028-048`: `post-deploy.yml` + main-only guard) QA OK **รอ merge ก่อน PR #3** · OMX-028 QA pass (AC1: run `45218667703` Build/Deploy skipped) · **branch `ci/omx-028-failing-proof` รอผู้ใช้ลบ** (ห้าม merge) · ผู้ใช้ตอบ UQ7/UQ8 → หมวดใหม่ บริจาค/ท่องเที่ยว = **OMX-058 (S3)** · gate category = **≥ 9/14** · r08 payee ว่าง = ยืนยัน · FB-016 Closed · **FB-017:** live (ก่อน PR #3) ยอดผิด 4/5 สลิป make → แก้ใน PR #3, ขอสลิป 5 ใบ (UQ11, timebox 1 วัน — ไม่ได้ก็ deploy) · backlog **v9** · **เสนอปิด Sprint 2 พ. 16 ธ.ค.** (planning §10) — ที่ไม่ Done → carry-over S3
>
> *(ก่อนหน้า — 23 พ.ย. 69, Day 1 บ่าย — scope change)* ผู้ใช้ส่ง**สลิปจริง 16 ใบ** (UQ4 ปิด) → QA วัด **OMX-042** (type 16/16, amount 13/16 ผิดแบบเงียบ 2, date 13/16, time 16/16, **payee 0/16**, category 2/16 ใบชัด 0/9) → **PO accept 042 (Done)** · bug ใหม่ BUG-011…015 → ticket **OMX-053** (amount, High, 2) + **OMX-054** (date `w.g.`, 1) เข้า sprint, 055/056/057 → S3 · 049 3→5, 050b 2→3, 048 2→3 · เลื่อน 040/045/046 → S3 · **commit 26 → 29** (≤ ~30, buffer ~10) · 028 AC1 = failing-gate proof · 048 = `post-deploy.yml` บน GitHub Actions · backlog **v8** · รายละเอียด `sprints/sprint-2/02-sprint-planning.md` §9
>
> *(ก่อนหน้า — Sprint 2 Planning)* **B3 ปิดแล้ว** — ผู้ใช้เปลี่ยน repo เป็น public + `spendy-project` และตั้ง Pages Source = GitHub Actions · run **`45208481550`** (commit `6ebe779`) ผ่านทุก job: CI ทั้งหมด + Build for Pages + Deploy · OMX-052 (rename, 1 pt) เสร็จในโค้ดและอยู่บน live · ผู้ใช้สั่งเริ่ม sprint → **Sprint 2 Planning เสร็จ** (`docs/agile/sprints/sprint-2/02-sprint-planning.md`), commit **26 pts**, backlog **v7** · UQ1/UQ3 ยังไม่ตอบ → ใช้สมมติฐาน (ด้านล่าง)

## ทีมและวิธีทำงาน
- ทีม agent 4 บทบาท: **PO/PM, Designer, Dev, QA** ทำงานแบบ Scrum ตาม ceremony ครบ (Grooming → Planning → Daily → Demo → Retro)
- PO รับ feedback จาก user → บันทึกใน `docs/agile/feedback-log.md` → สร้าง backlog → grooming กับทีม แล้ว PO ประสานงานเมื่อต้องแก้หรือเปลี่ยนอะไร
- ภาษาในเอกสาร: ไทย + ศัพท์เทคนิคอังกฤษ · ภาษา UI: TH/EN สลับได้

## สถานะปัจจุบัน
- **(30 ธ.ค.) Sprint 3 เลยแผน** — Done 6/24 · QA ย้อนหลัง 062/058/060b · 065 In Progress · 043 + 066a รอ session ผู้ใช้ · scope change planning §9 · Google Photos เลิกแล้ว (FB-019)
- **(16 ธ.ค.) Sprint 3 เริ่มแล้ว** — Planning `sprints/sprint-3/02-sprint-planning.md` (§2 สมมติฐาน, §3 commit 20, §3.2 ลำดับ/session, §4.3 cut order: 060b AC1–3 → 058 tint → 062 AC3 → 064 · ห้ามตัด 060a/043) · 5 session: U-1 คืน 16 ธ.ค. ~21:00 (approval pack + re-test + คำตอบ) · deploy #1 Day 3 (061+064+060a) · deploy #2 Day 4 (062+058) → U-2 043 · deploy #3 Day 5 (060b) → Review/Retro (Sailboat)
- **(15 ธ.ค.) Sprint 2 ปิดแล้ว** — goal บรรลุบางส่วน (live verification + parser ✓; อุปกรณ์จริง/UAT ✗) · Sprint 3 = ข้อเสนอเท่านั้น รอผู้ใช้ตอบ DQ1–DQ6, Q7–Q13 (`sprints/sprint-3/00-grooming-agenda.md` §5) · Retro top 3: plan by session, approval pack, real-slip first + user re-test slot
- *(ส่วนล่างเป็นบันทึกระหว่าง Sprint 2 — เก็บไว้อ้างอิง)*
- **Sprint 2: เริ่มแล้ว** (Day 1 = 23 พ.ย., Day 5 = 27 พ.ย. Review/Demo + Retro) · Planning: `docs/agile/sprints/sprint-2/02-sprint-planning.md` · Daily: `03-daily-standup.md`
- **Sprint Goal:** live แล้ว → ยืนยันบน live ให้ 92 pts ของ Sprint 1 เป็น Done + tag `v0.1.0-uat` (Day 2) → แก้ BUG-009/010 (bundle 049/050a/050b) deploy Day 3 → ผู้ใช้ re-test สลิปจริง 3 ใบ Day 4 (payee/category ≥ 2/3, เป้า 3/3) → ตรวจอุปกรณ์จริง, วัด accuracy สลิปจริง, ผ่าน UAT entry
- **Commit 29 pts (v8):** 052 (1, Done), 028 (1), 048 (3), 051 (2), **049 (5) + 050a (3) + 050b (3) = bundle ห้ามแยก**, **053 (2, High)**, 054 (1), 043 (3), 042 (3, **Done**), 029 (2) · Done 4 / remaining 25 · **Stretch (B2):** 003a/b (2) + 041 (2) — ดึงได้เฉพาะเมื่อมี pts Done เกินแผน (ผู้ใช้ไม่ต้องการ commit เกิน velocity) · 044 conditional · buffer ~10 · cut order: **054 → 029 → 043 AC3** · ห้ามตัด bundle และ 053 · เลื่อนไป S3: 040, 045, 046
- **Gate สลิปจริง (n = 16, `realSlips.test.ts` ใน CI):** payee ≥ 12/16 (≥ 1 ต่อแอป, 0 ชื่อผู้โอน) · category ใบชัด ≥ 6/9 (≥ 60%) · amount ≥ 15/16 + ยอดผิด 0 · date 16/16 · ทุก PR ยก `BASELINE`
- **ลำดับงาน Dev (v8):** 028 AC1 failing-gate proof (draft PR ล้มโดยตั้งใจ + `workflow_dispatch` deploy.yml บน branch → build/deploy skipped; ห้าม merge) → 048 `post-deploy.yml` (Playwright `E2E_BASE_URL` + Lighthouse CI mobile ×3 + HAR synthetic) → pair 051 → **049** → **053** → 050a → 050b → 054 → merge + deploy bundle Day 3 EOD → buffer: ตรวจ append/replace เมื่อเลือกไฟล์ซ้ำ (FB-016)
- **สมมติฐาน/คำถาม:** ~~UQ1 = synthetic~~ → **มี redacted OCR text จริง 16 ใบแล้ว** (`tests/fixtures/real-slips`) · UQ2 ปิด · **UQ3 ยังไม่ยืนยัน → B2 เปิด** · **UQ4 ปิด** · เปิดใหม่: ~~UQ7/UQ8/UQ9~~ **ปิด 14 ธ.ค.** (FB-015/016) · **UQ11** สลิป make 5 ใบของ FB-017 · UQ10 สลิปเพิ่ม SCB/เงินเดือน (S3) — planning §6.2a
- **Git (15 ธ.ค.):** `main` = `f2d6983` = live (PR #2 `2046e55` + PR #3 merge แล้ว) · branch ปัจจุบัน `feat/s2-parser-fixes` = `main` + commit ปิด Sprint 2 (ยังไม่ push) · tag `v0.1.0-uat` local · `design/omx-059-audit` (`d29c092`) = เอกสาร audit ยังไม่เข้า main · `ci/omx-028-failing-proof` รอผู้ใช้ลบ
- **Git (14 ธ.ค.):** `main` = live build (`6ebe779` + ที่ merge ภายหลัง ถ้ามี) · **PR #2** `ci/omx-028-048` → merge ก่อน · **PR #3** `feat/s2-parser-fixes` → merge หลัง QA re-verify · `ci/omx-028-failing-proof` = หลักฐาน 028 → ผู้ใช้ลบ · การแก้ docs/agile ของ PO วันที่ 14 ธ.ค. อยู่บน `feat/s2-parser-fixes` (ยังไม่ commit)
- **CI/Deploy:** run `45208481550` เขียวทุก job รวม Deploy → **B1, B3 ปิด**
- **Sprint 1:** Accepted (pending deploy) 92 pts · **Done = 0 จนกว่า OMX-048 ผ่านบน live** — งาน Day 1–2 ของ QA + PO (e2e บน live, Lighthouse ×3, HAR → ย้ายเป็น Done, tag `v0.1.0-uat`)
- **QA (Day 1):** live verification §8 (TC-137 Pass; 028 AC2–5 ✓; 048 AC1–3 ยังไม่รัน เพราะ sandbox เข้า github.io ไม่ได้) + OMX-042 §9 · Open: BUG-009/010/011 High, BUG-013/014 Medium, BUG-007/012/015 Low · ~~กำลังรัน TC ที่เคยติด B3 บน live~~ (ผลจะบันทึกใน `docs/qa/` และ daily Day 2) · ผลก่อนหน้า (§7 ของ `docs/qa/test-summary-report.md`): Pass 120 / Fail 2 / Blocked 9 / Not run 1 · Open defects: BUG-009 High, BUG-010 High, BUG-007 Low · **NOT READY for UAT** (เหลือ BUG-009/010, B2)
- **OCR:** synthetic 27 ใบ type 100%, amount 96.3%, category 100%, date 100% · **สลิปจริง 16 ใบ (OMX-042):** type 16/16, amount 13/16 (ผิด 2), date 13/16, time 16/16, payee 0/16, category 2/16 (ใบชัด 0/9)

## กฎ Spendy board (บังคับ — charter §6.1)
- ทุก role ที่เริ่ม/ส่งต่อ/ปิด ticket ต้องอัปเดตบอร์ดทันทีในงานชิ้นเดียวกัน: `node docs/agile/board/board.mjs set <OMX-id> <backlog|blocked|todo|progress|qa|done> [--note "..."]`
- ticket ใหม่: `board.mjs add <id> <epic> "<title>" <Must|Should|Could> <pts> <col> [--high] [--sprint S2|S3] [--owner Dev|QA|Designer]` · re-estimate/ย้าย sprint: `board.mjs edit <id> --pts N --sprint S2|S3|- [--note ...]` (ยอดรวม Sprint บนบอร์ดนับจาก field sprint)
- Dev → `progress` · ส่ง QA → `qa` · QA ผ่าน + PO รับ → `done` · ติด → `blocked` + note · orchestrator รัน `board.mjs build` แล้ว publish `dist/index.html` ไป artifact "Spendy Sprint 2 Board"

## ผล Grooming Sprint 2 (สรุป — input ของ Planning)
- **BUG-009 → OMX-049 (3 pts):** หาผู้รับจากบรรทัดหลังเลขบัญชีผู้โอนแบบ masked `XXX-X-X####-X` (ใต้ลูกศร ↓) ใช้กับทุกธนาคารที่มี anchor แต่**เฉพาะสลิปรายจ่าย** · รวม D1 (payee empty state)
- **BUG-010 → OMX-050a (3) + OMX-050b (2):** 050a = ชื่อร้าน/biller ชนะคำบอกประเภทธุรกรรม ("จ่ายบิล" เป็น weak tier, เดี่ยว ๆ = Bills Medium) + keyword อาหารไทย + D2 (highlight หมวด Medium + `aria-describedby`) · 050b = fuzzy (confusable-char folding) Lazada/Shopee
- **OMX-051 (2):** enabler วัด payee ใน Layer A/B + benchmark baseline (fixture-first) · **049 + 050a + 050b = bundle เดียว**
- D3 → parked, D4 = OMX-035 คง Won't · OMX-045 = option A · OMX-039/047 เลื่อนไป Sprint 3
- Grooming เสนอ commit 29 pts → Planning ปรับเป็น **26** (ย้าย 003a/b + 041 = 4 pts ไป stretch เพราะ B2, เพิ่ม 052 = 1)

## กฎความเป็นส่วนตัว (ใช้เสมอ)
- **ห้าม commit รูปสลิปจริง** — **repo เป็น public แล้ว** สิ่งที่หลุดเข้า history ถือว่าเปิดเผยถาวร (ในรูปมีชื่อกับเลขบัญชี) · ห้ามส่งรูปเข้า sandbox/agent/chat
- Fixture จากสลิปจริง = **ข้อความ OCR ที่ปิดชื่อ/เลขบัญชี/เลขอ้างอิงแล้วเท่านั้น** ตาม redaction guideline ใน `docs/agile/grooming/sprint-2-qa.md` §2 (คง masked pattern และ OCR noise ไว้)
- **Real-slip fixtures (OMX-042, `tests/fixtures/real-slips/`):** commit ได้เฉพาะ `redacted/rNN.txt` (OCR text ที่ปิดข้อมูลแล้ว) + `expected.json` (ชื่อสมมติ) · **`images/` (รูปจริง r01–r16) และ `*.local.json` (OCR ดิบ/ground truth ชื่อจริง) = git-ignored, local-only บนเครื่อง QA — ห้าม `git add -f`, ห้ามใช้ใน workflow/CI** (CI ใช้ redacted text) · สคริปต์ที่แตะข้อมูลจริงอยู่นอก repo (`/home/claude/scripts/`) · OCR ใหม่ → ตรวจ redaction (denylist grep = 0) ก่อน commit
- ตรวจก่อนเปิด public แล้ว (gitleaks full history = 1 false positive, ไม่มีรูปสลิปจริงใน `git log --all`) · ทุก PR ต่อจากนี้: `git diff --stat` ไม่มีรูปสลิปจริง + gitleaks ผ่าน · fixture parser = synthetic หรือ redacted text เท่านั้น · `post-deploy.yml` ใช้สลิปสังเคราะห์เท่านั้น

## สิ่งที่ต้องทำต่อ (30 ธ.ค. — ปิด Sprint 3)
1. **QA:** ตรวจย้อนหลัง 062/058/060b บน live `68af4a5` → pass = `board.mjs set <id> done` · bug High → hotfix (cut 066a → S4 ก่อน)
2. **Dev:** OMX-065 → PR (AC: ไม่มี Google ใน UI/CSP/env/CI, HAR ไม่มี `*.google.com`, bundle ≤ 179.6 KB gz, ADR-0004) → QA → ผู้ใช้ merge · จากนั้น prototype 066a
3. **PO:** ข้อความเดียวถึงผู้ใช้ (merge 065, tag, ลบ branch, re-test, DQ1–DQ6, วัน U-2, คำถาม 066) · หลัง 065 merge: แก้ OMX-030/031 AC + charter DoD #7 ให้ไม่อ้าง Google · ปิด sprint ส. 2 ม.ค. 70 พร้อม **Sprint Report** (charter §5.1)
4. **Real-slip fixtures = local-only** (`tests/fixtures/real-slips/images/`, `*.local.json` git-ignored) — commit ได้เฉพาะ redacted text · 066a/066b ห้ามส่งรูปออกจากเครื่อง ผู้ใช้รายงานเป็นผลเท่านั้น

## สิ่งที่ต้องทำต่อ (Sprint 3 — 16 ธ.ค.)
1. **U-1 คืนนี้ ~21:00 (PO ส่งข้อความเดียว):** อนุมัติ push `feat/s2-parser-fixes` + tag `v0.1.0-uat` + `sprint-3` · ลบ `ci/omx-028-failing-proof` · re-test FB-017 5 + FB-011 3 สลิป (ตัวเลข) · ยืนยัน/แก้ DQ1–DQ6 · Client ID หรือ "Not configured" · วัน U-2 + มี iPhone ไหม · ยืนยัน goal/commit → PO re-check planning §2
2. Dev: 061 + 064 → QA → **060a** (Day 2) → 062 → 058 → 060b · Designer: copy 060a + G/W/T, token §4.1/tint, spec 060b, PR เอกสาร OMX-059 · QA: G/W/T 060a + fixture 4 ใบ, แบบฟอร์ม re-test
3. ทุก session: approval pack (AI-S2-2) · checkpoint commit + HANDOFF · board ใน commit เดียวกับงาน

## สิ่งที่ต้องทำต่อ (หลังปิด Sprint 2 — 15 ธ.ค.) *(ส่วนใหญ่ย้ายเข้า Sprint 3 ข้างบน)*
1. **ผู้ใช้อนุมัติ push** commit ปิด Sprint 2 (branch `feat/s2-parser-fixes`) + tag `v0.1.0-uat` · ลบ `ci/omx-028-failing-proof`
2. **ผู้ใช้ re-test บน live (S25 Ultra):** FB-017 5 ใบ + FB-011 3 ใบ (ตัวเลขทีละใบ) → QA ปิด BUG-009/010/011/013 หรือเปิด bug High ใหม่ (hotfix อันดับ 1 S3)
3. **Sprint 3 grooming (session ถัดไป ~21:00) → Planning พฤ. 17 ธ.ค.:** goal ที่เสนอ = ยืนยันยอดก่อนบันทึก + UI refresh + หมวดใหม่ + bug Low · commit ≈ 20 (060a 2, 061 2, 062 2, 058 4, 060b 5, 043 3, 064 2) · stretch 063, 029, 046, 040 · ห้าม commit จนผู้ใช้ยืนยัน
4. Designer: PR เอกสาร OMX-059 (`design/omx-059-audit` `d29c092`) เข้า `main` · Designer + QA เขียน AC G/W/T ของ 060a/060b/061/062/063
5. **ติดตามผู้ใช้:** DQ1–DQ6 (Designer), UQ3 Google Client ID หรือ "Not configured" (B2 ค้างทั้ง S2), UQ10 สลิป SCB/เงินเดือน, นัด session อุปกรณ์จริง (043), OMX-035 เปิดเป็น S4 ไหม

## เอกสารหลัก
- `docs/agile/01-product-backlog.md` (**v12** — FB-019: 065/066a/066b, 003a/b/041 Won't, sync S3 · v11 — S3 commit/stretch/S4 · v10 — ปิด S2, slice 060a–064, §10 S3 candidates · v9: §6, §7 OMX-049/050a/050b + 053–058, OMX-042 Done, §9) · board: `docs/agile/board/` (`data.json`, `board.mjs`)
- `docs/agile/sprints/sprint-2/` (00 agenda, 01 grooming minutes, 02 sprint planning (§9 scope change, §10 resume), 03 daily stand-up, **04 review, 05 retro, 06 sprint report**) ·  `docs/agile/sprints/sprint-3/` (00 agenda, **02 planning, 03 daily**) · `docs/agile/grooming/sprint-2-{design,dev,qa}.md`
- `docs/agile/sprints/sprint-1/` (01–05 + วิดีโอ demo) · `docs/agile/feedback-log.md` (FB-011 สลิปจริง 3 ใบ, **FB-014** สลิปจริง 16 ใบ, **FB-015** คำถามหมวด, **FB-016** อัปโหลดหลายรูป — Closed, **FB-017** live ยอดผิด 4/5 make)
- `docs/qa/` (test plan, test cases, bug report BUG-001…015, summary §7–§9) · `tests/fixtures/real-slips/README.md` · `design/` · `docs/adr/`

## หมายเหตุทางเทคนิค
- React 18.3.1 + TS 5.9 + Vite, HashRouter, base `/spendy-project/` (deploy ใช้ `/<repo-name>/` อัตโนมัติ), Tesseract.js self-host (copy จาก npm ตอน build)
- รันในเครื่อง: `npm ci && npm run dev` (เติม `?ocr=fake` เพื่อข้าม OCR จริง) · ตรวจทั้งหมด: `npm run ci` · e2e: `npm run build && npm run e2e` · e2e บน Pages: `E2E_BASE_URL=https://jaijimjim.github.io/spendy-project/`
- Test hook: `window.__OMX_TEST__ = { now, ocr: 'fake'|'real', storage }` · storage key `omx.v1`
- Parser อยู่ที่ `src/domain/slip/*` (`parties.ts` = payee, `categorize.ts` + `categories.rules.ts` = หมวดหมู่, `keywords.ts` = matcher)
- วิดีโอ demo อัดใหม่ได้ด้วย `scripts/record-demo.cjs` (ต้องเปิด `vite preview` ที่ port 4173 ก่อน)
