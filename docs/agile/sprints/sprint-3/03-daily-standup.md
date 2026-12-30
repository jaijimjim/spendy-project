# Sprint 3 — Daily Stand-up Log

> Timebox: 15 นาที · Facilitator: PO/PM · Format: yesterday / today / blockers · ทบทวน retro ⭐ AI-S2-1/2/3 ทุกวัน
> Sprint Goal: ดู `02-sprint-planning.md` §1 · Committed: **20 pts** (commit line = velocity S2 24 − buffer hotfix ~4) · Stretch: 063, 029, 046, 040 · B2 stretch: 003a/b, 041 · Live: https://jaijimjim.github.io/spendy-project/ · สถานะอ้างจาก Spendy board (`board.mjs`, charter §6.1)
> **สมมติฐานแทนคำตอบผู้ใช้:** planning §2 (A-DQ1…A-U7) — เปลี่ยนได้เมื่อผู้ใช้ตอบ

---

## Day 1 — 2026-12-16 (พุธ) · session 1 · ~08:45 น.

**Attendees:** PO/PM, Designer, Dev, QA

### Planning recap

- Sprint 3 Planning เสร็จ (`02-sprint-planning.md`) — **commit 20 pts:** 061 (2) · 064 (2) · 060a (2, Must High) · 062 (2) · 058 (4) · 060b (5) · 043 (3)
- **ผู้ใช้ยังไม่ตอบ** U1–U7 / DQ1–DQ6 → ใช้สมมติฐาน: ยืนยันยอด**ทุกใบ** (DQ1) · ปุ่มธีม อัตโนมัติ/สว่าง/มืด (DQ2) · ทดสอบ 100% + 200% (DQ3) · icon + tint 6 กลุ่มตาม audit (DQ4/5) · มือเดียว ปุ่มหลักใน footer (DQ6) · Google Photos = **"Not configured"** ใน UAT (UQ3) · re-test 8 สลิป + push approval = **U-1 คืนนี้ ~21:00** · 043 = **U-2 Day 4 ~21:00**
- Board → **Sprint 3** (หัวบอร์ด, ตัวกรอง, commit line 20 / สเกล 24) · backlog → **v11** · HANDOFF อัปเดต

| Role | Yesterday | Today | Blockers |
|---|---|---|---|
| **PO/PM** | ปิด Sprint 2: Review, Retro, Sprint Report, S3 grooming agenda | Planning + สมมติฐาน §2 · board S3 · backlog v11 · HANDOFF · เตรียม **approval pack + คำถาม U-1** (ข้อความเดียว) สำหรับ ~21:00 | คำตอบผู้ใช้ทั้งหมด (U1–U7) |
| **Designer** | OMX-059 audit + mockup (spike Done) | G1 copy 060a TH/EN + G/W/T กับ QA · G2 token §4.1 + tint 6 กลุ่ม · G4 เตรียม PR เอกสาร OMX-059 | push approval (G4) |
| **Dev** | Sprint 2 merge + deploy `f2d6983` | **OMX-061** (BUG-019, reflow 200%) + **OMX-064** (Node 24, e2e guard) ใน worktree `feat/s3-dev-061-064` · WIP 2/2 → 060a เริ่มเมื่อตัวใดตัวหนึ่งส่ง QA | PR/merge ต้องรอ push approval |
| **QA** | Sprint 2 final QA, ตัวเลข Sprint Report | Q1 G/W/T 060a + fixture สังเคราะห์ 4 ใบ · เตรียมแบบฟอร์ม re-test 8 สลิป (ตัวเลขทีละใบ ไม่ส่งรูป) สำหรับ U-1 | ผล re-test ของผู้ใช้ |

### Work started today

| Item | Who | Note |
|---|---|---|
| OMX-061 | Dev | `progress` ตั้งแต่เช้า · e2e 320/360/375 + text 200% (AI-S2-6) |
| OMX-064 | Dev | `progress` ตั้งแต่เช้า |
| 060a G/W/T + copy | Designer + QA | DoR ก่อน Dev เริ่ม Day 2 |

### Session ผู้ใช้คืนนี้ (U-1, ~21:00 น.) — approval pack

1. **อนุมัติ push:** `feat/s2-parser-fixes` (`7a5e310`) + tag `v0.1.0-uat` + `sprint-3` (planning) · **ลบ** `ci/omx-028-failing-proof`
2. **Re-test บน live (S25 Ultra):** FB-017 5 ใบ + FB-011 3 ใบ — ยอด/วันที่/ผู้รับ/หมวด ที่แอปอ่าน vs ในสลิป (ตัวเลขพอ)
3. **ยืนยัน/แก้สมมติฐาน:** DQ1–DQ6 · Google Client ID หรือ "Not configured" · วัน U-2 (เสนอ ส. 19 ธ.ค. ~21:00) + มี iPhone ไหม · goal/commit 20 pts

### Blockers & follow-ups

| # | Blocker | Impact | Owner | Action | Target |
|---|---|---|---|---|---|
| B2 | Google Client ID (UQ3) | 003a/b + 041 = stretch Blocked · TC-015/016/017 Blocked | PO | สมมติฐาน "Not configured" · ขอยืนยันใน U-1 แล้วบันทึกใน feedback-log (AI-S2-5) | U-1 |
| — | Push/merge approval | deploy #1 (Day 3) · DoD #1/#3 | PO | approval pack U-1 | U-1 |
| — | Re-test 8 สลิป | S2 · ตัดสิน hotfix (buffer ~4) | PO / QA | U-1 | U-1 |
| — | Slot อุปกรณ์จริง (043) | S5 UAT entry | PO | ขอวัน U-2 ใน U-1 | U-1 |

### Board snapshot (end of Day 1 stand-up)

| To Do | In Progress | QA | Done |
|---|---|---|---|
| 060a (2) · 062 (2) · 058 (4) · 060b (5) · 043 (3) | 061 (2) · 064 (2) | — | — |
| **16** | **4** | **0** | **0 / 20** |

## Day 1 — Dev
*(16 ธ.ค. 69 · branch `feat/s3-dev-061-064` · ยังไม่ push)*
- **เมื่อวาน:** — (Sprint 2 ปิดแล้ว)
- **วันนี้ (เสร็จ):**
  - **OMX-064** `4341ee2` — actions ทุกตัวรัน Node 24 + pin SHA เต็ม (checkout v7.0.1, setup-node v7.2.0, upload-artifact v7.0.2, download-artifact v8.0.2, configure-pages v6.0.0, upload-pages-artifact v5.0.0, deploy-pages v5.0.1, gitleaks-action v3.0.0; SHA ตรวจด้วย `git ls-remote`) · `npm run actions:check` ใน CI · project `live` มีเฉพาะเมื่อตั้ง `E2E_BASE_URL` (BUG-021)
  - **OMX-061** `0b59c68` — BUG-019: คำ "รายจ่าย/รายรับ" ขึ้นบรรทัดใต้ยอด · text 200% ที่ 390 px ไม่ล้นจอทุกหน้า · แถวรายการ wrap 2 บรรทัด · toast อยู่เหนือ action footer · e2e ใหม่ `reflow.spec.ts` (20 เคส)
  - `npm run ci` ✓ · `npx playwright test` ในเครื่อง 114 passed / 26 skipped
- **อุปสรรค:** ยืนยัน "ไม่มี annotation Node 20" (064 AC1) ได้จาก CI run จริงหลัง push เท่านั้น

---

## Day 6 — 2026-12-30 (พุธ) · session resume · PO/PM

**Attendees:** PO/PM, Designer, Dev, QA

### ⚠️ Delay — Sprint 3 ยาวเกินแผน

- แผน: 5 session, Day 1 พ. 16 ธ.ค. → Day 5 อา. 20 ธ.ค. (ปิดภายใน ≤ 7 session) · **วันนี้ 30 ธ.ค. = 14 วันปฏิทินหลัง Planning**
- **สาเหตุ:** (1) session ผู้ใช้ U-1 / U-2 ไม่เกิด → re-test 8 สลิป, DQ1–DQ6, 043 ยังค้าง (2) ทีมหยุดหลัง 17 ธ.ค. · PR #5 (062/058/060b) ทำใน session อื่น, ผู้ใช้ merge เอง 22 ธ.ค. **โดยไม่ผ่าน QA ของทีม** (3) scope change วันนี้ (FB-019)
- **สิ่งที่เกิดขึ้นแล้ว:** ผู้ใช้ merge **PR #4** 17 ธ.ค. (060a, 061, 064 + BUG-022..034 — QA pass ครบก่อน merge) → deploy `50090502343` + post-deploy `50092267414` ✓ · ผู้ใช้ merge **PR #5** 22 ธ.ค. → deploy `50947880917` + post-deploy `50949019990` ✓ · `main` = `68af4a5` = live

### Scope change (FB-019) — ดู planning §9

- ผู้ใช้**เลิก Google Photos** → 003a/003b/041 = Won't · **OMX-065** ถอด Google Photos (2, Dev เริ่มแล้ว) · ปุ่มเลือกรูปหลายรูปคงไว้
- ผู้ใช้ต้องการ **"ไม่เลือก แต่ sync รูปเองเลย"** → **OMX-066a** spike `showDirectoryPicker` บน S25 (2, S3) → **OMX-066b** ฟีเจอร์ sync (5, S4 candidate #1)
- **Commit 20 → 24** (ใช้ buffer hotfix ~4 หมด) · Done **6/24**

| Role | Yesterday (ตั้งแต่ 17 ธ.ค.) | Today | Blockers |
|---|---|---|---|
| **PO/PM** | — (หยุด) | sync board/backlog v12/HANDOFF ให้ตรงความจริง · FB-019 · OMX-065/066a/066b · PO accept 060a/061/064 · เสนอวันปิด S3 | คำตอบผู้ใช้ (ด้านล่าง) |
| **Designer** | — | flow + copy "เชื่อมโฟลเดอร์สลิป" สำหรับ 066a/066b · ตรวจ copy ที่หายไปใน 065 (TH/EN) · design QA ย้อนหลังของ 062/058/060b บน live | — |
| **Dev** | PR #5 (062/058/060b) ใน session อื่น | **OMX-065** (worktree แยก) → PR · แล้ว prototype 066a บน Chrome desktop | merge/push ต้องผู้ใช้อนุมัติ |
| **QA** | — | QA ย้อนหลัง **062/058/060b** บน live `68af4a5` (contrast 2 ธีม, หมวดใหม่ + negatives, ทีละใบบนมือถือ 320/390 + 200% + axe) | ไม่มี screenshot ใน PR #5 |

### แผนปิด Sprint 3 (เสนอ)

| วัน | งาน | ต้องใช้ผู้ใช้? |
|---|---|---|
| พ. 30 – พฤ. 31 ธ.ค. | QA 062/058/060b บน live → pass = Done / bug → fix · Dev 065 → QA (HAR ไม่มี `*.google.com`) | — |
| พฤ. 31 ธ.ค. | PR 065 พร้อม merge → **ผู้ใช้ merge** → deploy + post-deploy | ✓ merge |
| พฤ. 31 ธ.ค. – ศ. 1 ม.ค. | Dev prototype 066a (Chrome desktop) | — |
| **ศ. 1 ม.ค. 70 ~21:00** (สำรอง ส. 2 ม.ค.) | **Session U-2 (~60 นาที):** 043 บน S25 Ultra + TalkBack · 066a Q1–Q3 (สิทธิ์ถาวร, Samsung Internet, โฟลเดอร์สลิป) · re-test 8 สลิปบน live | ✓ |
| **ส. 2 ม.ค. 70** | **Sprint Review/Demo + Retro + Sprint Report** (`06-sprint-report.md`, charter §5.1) → **ปิด Sprint 3** | ✓ Review |

- ถ้า U-2 ไม่เกิดภายใน ส. 2 ม.ค. → ปิด sprint ตามวันเดิม · 043 = **Delay ครั้งที่ 2** → carry-over S4 + PO escalate (UAT entry ไม่ผ่าน) · 066a → S4
- Stretch (063, 029, 046, 040) ไม่ดึงใน S3 (buffer 0)

### Blockers & follow-ups

| # | Blocker | Impact | Owner | Action | Target |
|---|---|---|---|---|---|
| — | Session ผู้ใช้ U-2 | 043, 066a, re-test (S2/S5 UAT entry) | PO | ขอวันในข้อความถึงผู้ใช้ | 1–2 ม.ค. |
| — | Merge PR 065 | Done ของ 065 | PO | approval pack พร้อม CI link | 31 ธ.ค. |
| — | PR #5 ไม่ผ่าน QA ทีม | 062/058/060b อาจมี bug บน live | QA | QA ย้อนหลัง · bug High → hotfix (cut 066a ก่อน) | 31 ธ.ค. |
| ~~B2~~ | ~~Google Client ID~~ | — | — | **ปิด** (FB-019) | — |
| — | ค้างจากผู้ใช้ | tag `v0.1.0-uat`, ลบ `ci/omx-028-failing-proof` (ยังอยู่บน remote), DQ1–DQ6 | PO | รวมในข้อความเดียว | U-2 |

### Board snapshot (end of Day 6)

| To Do | In Progress | QA | Done |
|---|---|---|---|
| 043 (3) · 066a (2) | 065 (2) | 062 (2) · 058 (4) · 060b (5) | 060a (2) · 061 (2) · 064 (2) |
| **5** | **2** | **11** | **6 / 24** |
