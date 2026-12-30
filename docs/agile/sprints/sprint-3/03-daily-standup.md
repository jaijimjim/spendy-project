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
