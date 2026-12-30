# Sprint 3 — Sprint Planning

> Date: 2026-12-16 (พุธ) ~08:45 น. · Timebox: 60 นาที · Facilitator: PO/PM · Attendees: PO/PM, Designer, Dev, QA
> Sprint: **Sprint 3** · วางแผนเป็น **5 session** (retro AI-S2-1), ไม่นับเป็นวันปฏิทิน · Day 1 = พ. 16 ธ.ค. → Day 5 = อา. 20 ธ.ค. 2569 (เสนอ ถ้าผู้ใช้ไม่ว่างวันหยุด → Day 4–5 เลื่อนเป็น จ.–อ. 21–22 ธ.ค., ปิดภายใน ≤ 7 session)
> Inputs: `00-grooming-agenda.md` (S3 prep), `../sprint-2/05-retrospective.md` (AI-S2-1…7), `../sprint-2/06-sprint-report.md` §5 (U1–U7), `01-product-backlog.md` v10 (§7 060a–064, §10), `docs/design/omx-059-ui-audit.md` (branch `design/omx-059-audit` `d29c092` §6–§8), `docs/qa/bug-report.md` Summary, board (`data.json`)
> Output: Sprint Goal, **สมมติฐานแทนคำตอบผู้ใช้ (§2)**, Sprint Backlog (commit **20 pts**), stretch, task breakdown, risks · backlog → **v11** · board → Sprint 3 · `03-daily-standup.md` Day 1
> **⚠️ แผนนี้วางบนสมมติฐาน:** ผู้ใช้สั่ง "ลองทำเพิ่มอีก" หลังปิด Sprint 2 แต่ **ยังไม่ได้ตอบ** คำถามใน Sprint 2 Report §5 (U1–U7) และ grooming agenda §5 (DQ1–DQ6, Q7–Q13) → ทีมเดินหน้าด้วยค่าเริ่มต้นใน §2 ซึ่ง**เปลี่ยนได้ทันทีเมื่อผู้ใช้ตอบ** (คอลัมน์ "ถ้าผู้ใช้ตอบต่าง")

## 0. สถานะก่อน Planning

| เรื่อง | สถานะ ณ 16 ธ.ค. 2569 ~08:45 น. |
|---|---|
| Sprint 2 | **ปิดแล้ว** 15 ธ.ค. · Done 24/29 (83%) · 043 (3) + 029 (2) carry-over · Sprint 1 92 pts → Done |
| Live | `main` = `f2d6983` = https://jaijimjim.github.io/spendy-project/ · post-deploy `49588307837` ✓ |
| Git (local, **ยังไม่ push**) | commit ปิด Sprint 2 `7a5e310` (บน `feat/s2-parser-fixes`) + tag `v0.1.0-uat` · branch `sprint-3` (เอกสารนี้) และ `feat/s3-dev-061-064` (Dev worktree) แตกจาก `7a5e310` · `design/omx-059-audit` (`d29c092`) ยังไม่เข้า `main` · `ci/omx-028-failing-proof` รอผู้ใช้ลบ |
| Dev | **เริ่ม OMX-061 + OMX-064 แล้ว 16 ธ.ค.** (worktree `feat/s3-dev-061-064`) · board = `progress` · WIP 2/2 |
| คำตอบผู้ใช้ | U1 re-test 8 สลิป ✗ · U2 อนุมัติ push + tag ✗ · U3 ลบ branch ✗ · U4 Google Client ID ✗ · U5 DQ1–DQ6 ✗ · U6 นัด session อุปกรณ์ ✗ · U7 ยืนยัน S3 ✗ → **ใช้สมมติฐาน §2** |
| Bug | Critical 0 · High 4 (เปิด 0 — 009/010/011 รอ re-test บน live) · Medium 6 (เปิด 0 — 013 รอ re-test) · Low 11 (เปิด 9) |

**ทำไม Planning วันนี้ ไม่รอ พฤ. 17 ธ.ค. ตาม agenda:** ผู้ใช้สั่งให้ทำต่อ และ Dev เริ่ม 2 ticket ที่ไม่ขึ้นกับคำตอบผู้ใช้แล้ว (061, 064) · ticket ที่ขึ้นกับ DQ (060a/060b/062/058) Dev จะเริ่ม**หลัง** session ผู้ใช้คืนนี้ (~21:00) ตามลำดับงาน (§3.1) → ถ้าผู้ใช้ตอบต่างจากสมมติฐาน ต้นทุน rework ≈ 0

## 1. Sprint Goal

> **ให้ผู้ใช้บันทึกสลิปหลายใบได้โดยยอดไม่ผิดแบบเงียบ:** Review ต้องให้ยืนยันยอดก่อนบันทึก (ไม่ติ๊กใบเสี่ยงไว้ก่อน + ภาพสลิปอยู่ติดกับยอดบนมือถือ), UI อ่านง่ายและเข้าถึงได้บนมือถือจริง (BUG-019, ตัวอักษร 200%, token สี/ธีม, icon ใหม่), มีหมวดบริจาค/ท่องเที่ยว และเก็บ bug Low ด้าน CI — แล้วผู้ใช้ re-test สลิปจริง 8 ใบ และตรวจบน S25 Ultra + TalkBack เพื่อเข้า UAT
>
> *EN:* Let the user save many slips with no silently wrong amount — confirm-before-save Review with the slip image beside the amount on mobile, an accessible UI refresh (BUG-019, 200% text, colour tokens/theme, new icons), Donation/Travel categories and CI tech-debt bugs — then the user re-tests 8 real slips and we verify on the S25 Ultra + TalkBack to reach UAT entry.

**เปลี่ยนจาก agenda:** เพิ่ม "ผู้ใช้ re-test 8 สลิป" เข้า goal ชัด ๆ (AI-S2-3) · ไม่มี Google Photos จริงใน goal (A-UQ3)

### Success measures

| # | Measure | Target | วัดโดย / เมื่อไร |
|---|---|---|---|
| S1 | e2e: 4 สลิปสังเคราะห์ (รวมใบที่อ่าน 13.00 แบบ High) บันทึกไม่ได้จนกว่าจะยืนยันยอด | ผ่าน (060a AC4) บน live | QA · Day 3 (deploy #1) |
| S2 | ผู้ใช้ re-test FB-017 5 ใบ + FB-011 3 ใบบน live | ยอดผิดแบบเงียบ **0** · BUG-009/010/011/013 Closed | ผู้ใช้ + QA · session U-1 (Day 1 ~21:00) |
| S3 | สลิปจริง n = 16 ไม่ถอย + หมวดใหม่ | type 16 · amount 15 (ผิดเงียบ 0) · date 16 · payee ≥ 12 · category ≥ **11/16** (r10 donation, r14 travel) | CI `realSlips.test.ts` · ทุก PR |
| S4 | a11y | Lighthouse a11y ≥ 90 บน live · text 200% ที่ 390 px ไม่มี scroll แนวนอน · placeholder ≥ 4.5:1 ทั้ง 2 ธีม · สคริปต์ contrast ใน CI เขียว | post-deploy + QA · Day 3–4 |
| S5 | UAT entry | 043 Done (Android + TalkBack; iOS = known gap ถ้าไม่มีเครื่อง) · Critical/High เปิด = 0 · B2 มีการตัดสินใจเป็นลายลักษณ์อักษร | QA + PO · Day 4–5 |

## 2. สมมติฐานแทนคำตอบผู้ใช้ (ใช้จนกว่าผู้ใช้ตอบ)

หลักการ: DQ1–DQ6 ใช้**ข้อแนะนำของ Designer** ใน audit OMX-059 (§4–§6) เป็นค่าเริ่มต้น · งานที่ต้องใช้ผู้ใช้วางเป็น **slot ~21:00 น.** (AI-S2-2/3) · PO ส่ง **approval pack + คำถามทั้งหมดในข้อความเดียว** ต้น session U-1 คืนนี้

| # | คำถาม (ที่มา) | สมมติฐานที่ใช้ | Ticket ที่กระทบ | ถ้าผู้ใช้ตอบต่าง → เปลี่ยนอะไร |
|---|---|---|---|---|
| **A-DQ1** | ยืนยันยอดทุกใบ หรือเฉพาะใบเสี่ยง | **ยืนยันทุกใบ 1 tap ("ยอดตรง")** — Designer แนะนำ: ใบที่อ่านผิดแบบมั่นใจ (180 → 13.00 High) ไม่มีสัญญาณใด ๆ จึงต้องยืนยันทุกใบ · แก้ยอด = ยืนยัน | 060a AC2, 060b (5 pts) | "เฉพาะใบเสี่ยง" → 060a AC2 นับเฉพาะใบ Low/flag · **060b re-estimate 5 → 3** · ว่าง 2 pts → ดึง stretch 063 (1) + 046 (1) · S1 ปรับเป็น "ใบเสี่ยงบันทึกไม่ได้จนยืนยัน" (ความเสี่ยง 13.00-High ถูกบันทึกใน risk R2) |
| **A-DQ2** | ในร่ม/กลางแจ้ง · dark mode ตลอดไหม · อยากได้ปุ่มธีมไหม | **มีปุ่มธีมใน Settings: อัตโนมัติ (ค่าเริ่ม) / สว่าง / มืด** + ยก token dark (`text-muted`, `border-strong`) ตาม audit §4.1 — Designer: dark เสียคอนทราสต์ใต้แดดมากกว่า light | 062 AC3 | "ไม่ต้องการปุ่มธีม" → ตัด 062 AC3 (คง token + placeholder) · pts คง 2 (AC1/AC2 = งานหลัก) · ถ้า "ใช้ dark กลางแจ้งตลอด" → Designer ยก token dark อีกขั้น (ใน 062 เดิม) |
| **A-DQ3** | ตั้งขนาดตัวอักษร Samsung ใหญ่กว่าปกติไหม | **ทดสอบที่ 100% และ 200% (worst case)** | 061 AC2, 043 | ผู้ใช้ระบุขนาดอื่น → QA เพิ่มขนาดนั้นใน 043 และ e2e ของ 061 · ไม่เปลี่ยน pts |
| **A-DQ4** | icon ใหม่สื่อไหม | **mapping ตาม audit §5:** อาหาร `Soup` · โอนให้คน `UserRound` · บริจาค `HandHeart` · ท่องเที่ยว `Luggage` · อื่น ๆ `CircleEllipsis` (lucide-react เดิม) | 058 AC8 | ไม่ชอบ icon ใด → สลับชื่อ icon ใน lucide (≤ 15 นาที/ตัว) · ไม่เปลี่ยน pts |
| **A-DQ5** | หมวดมีสี 6 กลุ่ม หรือเทาเรียบ | **tint 6 กลุ่ม** (audit §4.3) — สีช่วยกวาดตา ตัวตนหมวด = icon + ชื่อ | 058 AC8, 062 | "เทาเรียบ" → ตัดส่วน tint ของ 058 AC8 (−~0.5 pt, คง 4 เป็น buffer) · คง icon ใหม่ |
| **A-DQ6** | ตรวจสลิปมือเดียว/สองมือ | **มือเดียว ไม่ระบุข้าง** → ปุ่มหลัก ("ยอดตรง", "ข้ามไว้ก่อน") ใน footer เต็มความกว้าง ใช้ได้ทั้งสองมือ | 060b AC3, 063 | "สองมือ" → 063 AC2 ลดความสำคัญ (stretch เดิม) · ระบุมือ → Designer ปรับตำแหน่งปุ่มรอง · ไม่เปลี่ยน pts |
| **A-U1** (Q7) | re-test FB-017 5 ใบ + FB-011 3 ใบบน live | **ยังไม่มีผล** → BUG-009/010/011/013 คง "Fixed รอ re-verify" · นัด **U-1 คืนนี้ ~21:00** (ตัวเลขทีละใบ ไม่ส่งรูป) · **buffer ~4 pts สำรองไว้สำหรับ hotfix** | buffer, S2 | พบยอดผิดแบบเงียบ → PO เปิด **bug High ใหม่** (ไม่ซ่อนใน BUG-011) = **hotfix อันดับ 1** ใช้ buffer · ถ้า hotfix > 4 pts → cut ตาม §4.3 · ผ่านหมด → QA ปิด 4 bug, buffer ว่าง → ดึง stretch |
| **A-U2/U3** (Q8) | อนุมัติ push commit ปิด S2 + tag `v0.1.0-uat` · ลบ `ci/omx-028-failing-proof` | **ยังไม่อนุมัติ** → ทุก commit อยู่ local · ทีมทำงานต่อบน branch ได้ แต่ **merge/deploy ของ S3 ต้องรอ push** | ทุก ticket (DoD #1/#3) | อนุมัติคืนนี้ → push `feat/s2-parser-fixes` + tag + `sprint-3` แล้วเปิด PR 061/064 ได้ Day 2 · ไม่อนุมัติภายใน Day 2 → deploy #1 เลื่อน → risk R3 |
| **A-U4** (Q9, UQ3) | Google Client ID | **UAT ใช้ "Not configured"** (OMX-004 Done) จนกว่าได้ Client ID · 003a/003b/041 = stretch Blocked (B2) · TC-015/016/017 คง Blocked พร้อมเหตุผล · PO บันทึกเป็นการตัดสินใจชั่วคราว (AI-S2-5) | 003a/b, 041, S5 | ผู้ใช้ให้ Client ID ≤ Day 3 → ดึง stretch 4 pts **เฉพาะเมื่อ buffer ไม่ถูกใช้** (ไม่ commit เกิน capacity) · หลัง Day 3 → S4 item แรก |
| **A-U6** (Q11) | session อุปกรณ์จริง · มี iPhone ไหม | **S25 Ultra + TalkBack, ไม่มี iPhone** → iOS/VoiceOver = known gap ที่ต้องให้ผู้ใช้ยอมรับ · นัด **U-2 = Day 4 ~21:00 (เสนอ ส. 19 ธ.ค.)** + smoke 060b ใน Review Day 5 | 043, 029 (stretch) | วันอื่น → เลื่อน U-2 (ต้องหลัง deploy #2) · มี iPhone → เพิ่ม AC iOS ใน session เดียวกัน (+~30 นาที, ไม่เพิ่ม pts) · ไม่มี slot เลย → 043 Delay ครั้งที่ 2 → PO escalate (UAT entry ไม่ผ่าน) |
| A-Q10 | เปิด OMX-035 เป็น S4 ไหม | ไม่อยู่ใน S3 · groom เป็น S4 candidate | 035 (BUG-017/018) | "เปิด" → Designer + Dev spec ใน mid-sprint grooming Day 3 |
| A-Q12 | สลิป SCB/Krungthai/เงินเดือน (UQ10) | ไม่มี → 057 = S4 | 057 | ได้สลิป → QA วัด local-only (redacted) ในเวลา buffer · ไม่เพิ่ม commit |
| **A-U7** (Q13) | ยืนยัน goal + commit ~20 pts | **ใช้ข้อเสนอ agenda §1–§3** (20 pts) | ทั้ง sprint | ผู้ใช้ตัด/เพิ่ม → PO re-plan ทันที (charter §8) ก่อน Dev เริ่ม 060a (Day 2) |

**Re-check ทันทีที่ได้คำตอบ (owner PO):** อัปเดตตารางนี้ (สมมติฐาน → "ยืนยัน" / "เปลี่ยน") · `board.mjs edit` pts/note · backlog version ถัดไป · บันทึก B2 ใน `feedback-log.md` · แจ้งทีมใน daily

## 3. Capacity & Commitment

| Item | Pts |
|---|---|
| Velocity จริง Sprint 2 (Done จาก commit) | **24** (29 commit, 83%) |
| Velocity Sprint 1 (~40, AI-assisted) | ไม่ใช้เป็น baseline (retro S1 AI-3) |
| Buffer: **hotfix BUG-011-type หลังผู้ใช้ re-test** (A-U1) + UAT triage | **~4** |
| **Commit line** | **20** (= 24 − 4) |
| **Committed** | **20** — ไม่เกิน commit line |
| Stretch | ดึงได้เฉพาะเมื่อ commit เสร็จก่อน session 5 **หรือ** buffer ไม่ถูกใช้ (ผู้ใช้ไม่ต้องการ commit เกิน velocity) |
| รูปแบบงาน | 5 session · user slot ~21:00 น. 2 ครั้ง (U-1, U-2) · merge/push ต้องผู้ใช้อนุมัติ (approval pack ต้น session) |

### 3.1 Sprint Backlog (Committed — 20 pts)

| Order | ID | Title | Priority | Pts | Owner (lead / support) | Depends on | Status เริ่ม sprint |
|---|---|---|---|---|---|---|---|
| 1 | **OMX-061** | BUG-019 คำบอกประเภทหาย + reflow ตัวอักษร 200% | Should | 2 | Dev / Designer (design QA), QA | — | **In Progress** (Dev เริ่ม 16 ธ.ค.) |
| 2 | **OMX-064** | Actions Node 24 + e2e `live` เฉพาะเมื่อมี `E2E_BASE_URL` (BUG-020/021) | Should | 2 | Dev / QA | — | **In Progress** (Dev เริ่ม 16 ธ.ค.) |
| 3 | **OMX-060a** | Review: ไม่ pre-select ใบเสี่ยง + ต้องยืนยันยอดก่อนบันทึก | **Must · High** | 2 | Dev / Designer (copy), QA (e2e AC4) | A-DQ1 · U-1 คืนนี้ | To Do → Dev Day 2 |
| 4 | **OMX-062** | Token สี + placeholder contrast + ธีมในแอป (รวม 047) | Should | 2 | Designer (token, copy) / Dev (Settings), QA | A-DQ2 | To Do → Designer Day 1–2, Dev Day 3 |
| 5 | **OMX-058** | หมวดบริจาค/ท่องเที่ยว (taxonomy v2) + icon/tint กลุ่ม | Should | 4 | Dev / Designer (icon/tint/copy), QA (negatives ≥ 10) | 062 (token กลุ่ม) · A-DQ4/5 | To Do → Dev Day 3–4 |
| 6 | **OMX-060b** | Review ทีละใบบนมือถือ + ภาพสลิปติดกับยอด | Should | 5 | Dev / Designer (spec + design QA), QA | **060a** · A-DQ1/6 · mockup `review-card-proposal` | To Do → Dev Day 4–5 |
| 7 | **OMX-043** | อุปกรณ์จริง + screen reader *(carry-over)* | Must | 3 | QA / Designer · ผู้ใช้ (S25 Ultra) | deploy #2 · **U-2** (A-U6) | To Do → U-2 Day 4 ~21:00 |
| | | | | **20** | | | **In Progress 4 · To Do 16** |

**Breakdown:** Must 5 (060a 2 + 043 3) · Should 15 (061 2 + 064 2 + 062 2 + 058 4 + 060b 5) · Could 0
**Bug ที่ปิดได้:** BUG-019 (061) · BUG-020/021 (064) · BUG-009/010/011/013 (re-test U-1) · ลดความเสี่ยงยอดผิดแบบเงียบด้วย 060a/060b

### 3.2 Dependency & ลำดับงาน

```
Day 1 (พ. 16)  Dev: 061 + 064 (WIP 2/2) ─► PR (รอ push approval U-1)
               Des: AC G/W/T 060a + copy · token §4.1 (062) · spec 060b ตาม A-DQ1/6
               ~21:00 U-1: approval pack + re-test 8 สลิป + DQ1–DQ6/UQ3 ─► re-check §2
                                   │ (ยอดผิดเงียบ? → bug High ใหม่ = hotfix อันดับ 1, buffer ~4)
Day 2 (พฤ. 17) 061/064 → QA ─► Dev เริ่ม 060a (ลำดับแรกหลัง 061/064 ตาม audit §7)
Day 3 (ศ. 18)  060a → QA ─► merge 061+064+060a → deploy #1 ─► post-deploy (S1)
               Dev: 062 (Settings ธีม + ::placeholder) ─► 058 (ids, keywords, icon, tint)
               mid-sprint grooming (S4: 035/039/056/057)
Day 4 (ส. 19)  062 + 058 → QA ─► deploy #2 ─► ~21:00 U-2: 043 (+ 029 stretch) บน S25 Ultra + TalkBack
               Dev: 060b (ต่อจาก 060a, ใช้ token 062) [+ 063 stretch คู่กัน]
Day 5 (อา. 20) 060b → QA ─► deploy #3 ─► Review/Demo (ผู้ใช้ smoke 060b + TalkBack 15 นาที) ─► Retro (Sailboat)
```

**ลำดับงาน Dev ถัดจาก 061/064:** **060a → 062 → 058 → 060b** (→ stretch 063 คู่ 060b → 046 → 040) — ตามคำแนะนำ Designer (audit §7: 060a → 061 → 062 → 058+ → 060b → 063)
**กฎ:** WIP ≤ 2 (charter §6) — 060a เริ่มเมื่อ 061 หรือ 064 ส่ง QA · 060b เริ่มหลัง 060a merge (ใช้ state confirm เดียวกัน) · 058 ใช้ token กลุ่มจาก 062 (Designer ส่ง token Day 2 แม้ Dev ยังไม่ implement Settings) · hotfix จาก U-1 แซงทุกอย่างยกเว้นงานที่อยู่ใน QA

### 3.3 DoR (charter §3)

| ID | #1 Story | #2 AC G/W/T | #3 MoSCoW/dep | #4 UI/copy | #5 ≤ 8 | #6 No blocking OQ / test data | #7 Env | **Ready?** |
|---|---|---|---|---|---|---|---|---|
| OMX-061 | ✓ | ✓ (AC1–AC4 testable) | ✓ | ✓ (ไม่มี copy ใหม่) | ✓ 2 | ✓ (A-DQ3 กระทบเฉพาะขนาดทดสอบ) | ✓ | **✓** (เริ่มแล้ว) |
| OMX-064 | ✓ | ✓ | ✓ | n/a | ✓ 2 | ✓ | ✓ | **✓** (เริ่มแล้ว) |
| OMX-060a | ✓ | ◐ ร่างจาก audit → Designer + QA เขียน G/W/T เต็ม **Day 1** (G1/Q1) | ✓ | ◐ copy เตือน TH/EN Day 1 (G1) | ✓ 2 | ✓ **(A-DQ1)** · fixture สังเคราะห์ 4 ใบ (รวม 13.00-High) | ✓ | **✓ (A-DQ1)** — ก่อน Dev เริ่ม Day 2 |
| OMX-062 | ✓ | ◐ G/W/T Day 2 | ✓ | ◐ token §4.1 มีแล้ว · copy ธีม 3 ค่า Day 2 | ✓ 2 | ✓ **(A-DQ2)** | ✓ | **✓ (A-DQ2)** |
| OMX-058 | ✓ | ✓ AC1–AC8 | ✓ (062) | ✓ copy AC2 · icon §5 · tint §4.3 | ✓ 4 | ✓ **(A-DQ4/5)** · r10/r14 redacted มีแล้ว · negatives ≥ 10 (QA Q4) | ✓ | **✓ (A-DQ4/5)** |
| OMX-060b | ✓ | ◐ G/W/T Day 2–3 | ✓ (060a) | ✓ mockup light/dark · ◐ copy "ใบที่ x จาก n" Day 2 | ✓ 5 | ✓ **(A-DQ1/6)** | ✓ | **✓ (A-DQ1/6)** |
| OMX-043 | ✓ | ✓ | ✓ | n/a | ✓ 3 | ✓ device list (A-U6) | ◐ **อุปกรณ์ผู้ใช้** — owner PO, slot U-2 Day 4 (DoR #7: owner + วันที่) | **◐ conditional (A-U6)** |
| *Stretch* 063 | ✓ | ✓ | ✓ | ✓ | ✓ 1 | ✓ (A-DQ6) | ✓ | ✓ |
| *Stretch* 029 | ✓ | ✓ | ✓ | n/a | ✓ 2 | ✓ | ◐ อุปกรณ์ (U-2) | ◐ |
| *Stretch* 046 / 040 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 2 | ✓ | ✓ | ✓ |
| 003a/b, 041 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ **B2 (A-U4)** | **✗** |

**(A-xx)** = Ready ภายใต้สมมติฐาน §2 · ถ้าผู้ใช้ตอบต่าง → ทำ re-check ตามคอลัมน์ขวาของ §2 ก่อน Dev เริ่ม ticket นั้น

## 4. Stretch & Not in Sprint

### 4.1 Stretch (ดึงตามลำดับ)

| # | ID | Pts | เงื่อนไข | หมายเหตุ |
|---|---|---|---|---|
| 1 | OMX-063 Touch 44 px + โซนนิ้วโป้ง | 1 | commit เสร็จก่อน session 5 **หรือ** A-DQ1 เปลี่ยนเป็น "เฉพาะใบเสี่ยง" (060b → 3) | ทำคู่ 060b (footer) |
| 2 | OMX-029 Performance AC3/AC5 | 2 | ทำใน U-2 ถ้ามีเวลาหลัง 043 | AC1 ✓ แล้ว (LCP 0.76 s) |
| 3 | OMX-046 Search placeholder 320 px | 1 | buffer ไม่ถูกใช้ | ทำคู่ 061 ได้ |
| 4 | OMX-040 เลขไทยในยอด (BUG-007) | 2 | buffer ไม่ถูกใช้ | — |
| — | OMX-003a/b + 041 | 4 | B2 ปิด ≤ Day 3 **และ** buffer ไม่ถูกใช้ | A-U4 |

### 4.2 Not taken into Sprint 3 (→ S4 candidate)

| ID | เหตุผล |
|---|---|
| OMX-056 secondary fields (3) | Low bug (015/014 r12) · ไม่ช่วย goal |
| OMX-039 รายรับ/โอนเข้าบัญชีตัวเอง (3) | ต้อง spec Settings (Designer M) |
| OMX-057 สลิปจริงรอบ 2 (2) | ไม่มีสลิป (A-Q12) |
| OMX-055 spike re-OCR (2), OMX-045 salary date (1) | Could · ไม่ช่วย goal |
| OMX-035 จำหมวดจากการแก้ (Won't) | รอผู้ใช้ (A-Q10) → groom Day 3 |
| วันที่/เวลาแบบไทย (audit #11, M) · perf Review 20 ใบ (audit #15) | S4 candidate ตาม audit §7 |

### 4.3 Cut order (last-in first-out)

**060b ลดเหลือ AC1–AC3 → 058 AC8 tint (คง icon) → 062 AC3 ธีม → 064 (ถ้ายังไม่ merge)** · **ห้ามตัด 060a และ 043** · 064 เริ่มแล้วและเล็ก จึงย้ายไปท้าย cut order (agenda เดิมให้ตัดก่อน) · ถ้า hotfix จาก U-1 > buffer หรือ agent หยุด > 2 วัน → PO re-plan ตาม cut order ใน session แรกที่กลับมา (AI-S2-1)

## 5. Task Breakdown per Role

### 5.1 Dev

| Task | Item | Day |
|---|---|---|
| V1 `.amount` wrap + `.typeWord { flex: none }` · TransactionRow 2 แถวเมื่อแคบ · ปุ่ม `white-space: normal` · toast เหนือ CTA · e2e 320/360/375 + ยอด 7 หลัก + text 200% (AI-S2-6) | 061 | 1–2 |
| V2 actions checkout/setup-node/upload-artifact/gitleaks → รุ่น Node 24 + pin SHA ใน `ci.yml`/`deploy.yml`/`post-deploy.yml` · Playwright project `live` เฉพาะเมื่อมี `E2E_BASE_URL` | 064 | 1–2 |
| V3 060a: ไม่ pre-select ใบ Low/`noAmount`/`amountUnusual`/`amountFallback` (`queueStore.ts`) · state `amountConfirmed` ต่อใบ · ปุ่มบันทึกนับเฉพาะใบที่ยืนยัน · แก้ยอด = ยืนยัน · copy เตือนใส่ค่ายอดจริง · e2e AC4 | 060a | 2–3 |
| V4 merge 061+064+060a → deploy #1 → ตรวจ post-deploy | — | 3 |
| V5 062: Settings → ธีม (อัตโนมัติ/สว่าง/มืด) ผ่าน `data-theme` · `::placeholder` · token จาก Designer · `scripts/check-contrast.mjs` ใน CI · focus ring forced-colors | 062 | 3 |
| V6 058: `donation`/`travel` ids + copy + keywords (fuzzy ≥ 5) + icon mapping + tint กลุ่ม · ยก `BASELINE` (r10/r14) · backup compat AC6 | 058 | 3–4 |
| V7 merge 062+058 → deploy #2 (ก่อน U-2) | — | 4 |
| V8 060b: ทีละใบ < 1024 px · ภาพสลิป fit-width เหนือกล่อง verify · footer "ยอดตรง"/"ข้ามไว้ก่อน" ≥ 48 px · `aria-live` "ใบที่ x จาก n" · สรุป "ยืนยันแล้ว x · ข้าม y" [+ 063 stretch] | 060b | 4–5 |
| V9 hotfix จาก U-1 (ถ้ามี — แซงคิว) · fixes จาก QA/U-2 | buffer | 1–5 |

### 5.2 QA

| Task | Item | Day |
|---|---|---|
| Q1 G/W/T เต็มของ 060a (กับ Designer) + fixture สังเคราะห์ 4 ใบ (รวม 13.00-High, 1,200,000 Low) | 060a | 1 |
| Q2 U-1: รับผล re-test 8 สลิปจากผู้ใช้ (ตัวเลขทีละใบ: ยอด/วันที่/ผู้รับ/หมวด) → ปิด BUG-009/010/011/013 หรือเปิด bug High ใหม่ + fixture redacted (local-only ตาม README) | buffer | 1 |
| Q3 Test 061 ที่ 320/360/375/390 + text 200% · 064: run ไม่มี annotation Node 20, `npm run e2e` เขียวในเครื่อง (TC-191) | 061, 064 | 2 |
| Q4 060a AC1–AC4 + axe · 058 negatives ≥ 10 + real-slip gate (S3) · 062 contrast ทั้ง 2 ธีม | 060a, 058, 062 | 2–4 |
| Q5 post-deploy ทุก deploy (#1–#3) | — | 3–5 |
| Q6 U-2: 043 journeys 1–7 บน S25 Ultra + TalkBack (A-DQ3: 100% + 200%) · [029 AC3/AC5 stretch] · iOS = known gap | 043 | 4 |
| Q7 060b AC1–AC5 · Sprint Report §5.1 ตัวเลข bug | 060b | 5 |

### 5.3 Designer

| Task | Item | Day |
|---|---|---|
| G1 copy 060a (เตือนยอดพร้อมค่าจริง, "ยอดตรง", ปุ่มบันทึก N) TH/EN ใน `design/copy-deck.json` + G/W/T กับ QA | 060a | 1 |
| G2 token §4.1 + tint 6 กลุ่ม §4.3 เป็นไฟล์ token · copy ธีม 3 ค่า | 062, 058 | 1–2 |
| G3 spec 060b ตาม A-DQ1/A-DQ6 (≤ 8 ใบ = แถบสถานะ, 20 ใบ = "ใบที่ x จาก n · ต้องตรวจ y") + copy | 060b | 2–3 |
| G4 PR เอกสาร OMX-059 เข้า `main` (ตรวจภาพเป็น synthetic) — AI-S2-7 · รอ push approval | — | 1–2 |
| G5 design QA ต่อ story ก่อนส่ง QA (AI-S2-6): 061, 060a, 062, 058, 060b | ทุก UI | 2–5 |
| G6 U-2 ร่วม QA: screen-reader review ของ Review card + ขนาดตัวอักษร | 043 | 4 |

### 5.4 PO/PM

| Task | Day |
|---|---|
| P1 Planning, board S3, backlog v11, HANDOFF, daily Day 1 | 1 |
| P2 **Approval pack + คำถาม U-1 (ข้อความเดียว, ~21:00):** push `feat/s2-parser-fixes` + tag `v0.1.0-uat` + `sprint-3` · ลบ `ci/omx-028-failing-proof` · re-test 8 สลิป · DQ1–DQ6 · Client ID หรือ "Not configured" · วัน U-2 · ยืนยัน goal/commit | 1 |
| P3 Re-check §2 ทันทีที่ได้คำตอบ · ตัดสิน hotfix (bug High ใหม่) · บันทึก B2 ใน feedback-log (AI-S2-5) | 1–2 |
| P4 Approval pack ต้นทุก session (PR + CI link) — AI-S2-2 | 2–5 |
| P5 mid-sprint grooming Day 3 (S4: 035, 039, 056, 057, วันที่แบบไทย) · accept story ตามที่ถึง DoD · burndown | 3–5 |
| P6 Review/Demo + Retro (Sailboat) + Sprint Report (charter §5.1) | 5 |

## 6. Risks

| # | Risk | L / I | Mitigation | Owner |
|---|---|---|---|---|
| R1 | **re-test U-1 พบยอดผิดแบบเงียบ** → hotfix เกิน buffer 4 | M / H | hotfix อันดับ 1 · fixture redacted ก่อนแก้ (fixture-first) · เกิน 4 → cut order §4.3 · 060a เป็น safety net อยู่แล้ว | PO / Dev / QA |
| R2 | ผู้ใช้ตอบต่างจากสมมติฐาน (โดยเฉพาะ DQ1) หลัง Dev เริ่ม | M / M | 060a เริ่ม Day 2 (หลัง U-1), 060b Day 4 · ตาราง §2 บอกผลล่วงหน้า · "เฉพาะใบเสี่ยง" = ใบ 13.00-High หลุดได้ → PO บันทึกเป็น risk ที่ผู้ใช้ยอมรับ | PO / Designer |
| R3 | **Push/merge ไม่ได้อนุมัติ** (sandbox) → deploy #1 ช้า → 043/S1/S4 วัดบน live ไม่ได้ | M / H | approval pack คืนนี้ · ทุก PR มีลิงก์ CI · ทีมทำงานต่อบน branch ได้ | PO / Dev |
| R4 | ผู้ใช้ไม่มี slot U-2 → 043 Delay ครั้งที่ 2 | M / H | เสนอ 2 วัน (Day 4 หรือ Day 5) · checklist 45 นาที · iOS = known gap | PO / QA |
| R5 | 060b (5) อยู่ท้าย sprint | M / M | spec Designer Day 2–3 · cut เหลือ AC1–AC3 · desktop คง layout เดิม | Dev / PO |
| R6 | 058 keyword "วัด"/"โรงแรม" false positive · backup compat | M / M | ≥ 10 negatives · longest/merchant precedence · AC6 ไม่ migrate | Dev / QA |
| R7 | 062 เปลี่ยน token → regression สี | L / M | สคริปต์ contrast ใน CI · design QA ทั้ง 2 ธีม | Designer / Dev |
| R8 | Agent หยุดยาวอีก (ลิมิต) | M / M | checkpoint commit ทุก session + HANDOFF 3 บรรทัด · หยุด > 2 วัน → re-plan (AI-S2-1) | PO |
| R9 | ข้อมูลส่วนตัวหลุดจาก re-test (repo public) | L / **Critical** | ผู้ใช้รายงานเป็นตัวเลข · ไม่ส่งรูปเข้า sandbox/chat · fixture ใหม่ = redacted text + denylist grep 0 | QA |

## 7. Definition of Done

ทุก item ผ่าน **DoD charter §4** (PR + review, CI เขียว, QA ผ่านบน **live** หลัง deploy, TH+EN, a11y, ไม่มี Critical/High ค้าง, ไม่มีข้อมูลออกนอก browser, docs, PO accept) และเพิ่มสำหรับ Sprint 3:

- [ ] UI story: e2e 320/360/375 + ยอด 7 หลัก + text 200% + design QA ของ Designer ก่อนส่ง QA (AI-S2-6)
- [ ] 060a/058: gate สลิปจริง `realSlips.test.ts` ไม่ถอย (S3) · `BASELINE` ยกใน PR เดียวกัน
- [ ] ไม่มีไฟล์รูปสลิปจริงใน diff + gitleaks ผ่าน
- [ ] board อัปเดตใน commit เดียวกับงาน (AI-S2-4)

## 8. Sprint Board (end of Planning)

| To Do | In Progress | QA | Done |
|---|---|---|---|
| OMX-060a Confirm amount (2) — Must High | OMX-061 BUG-019 + 200% (2) — Dev | | |
| OMX-062 Token + theme (2) | OMX-064 Node 24 + e2e guard (2) — Dev | | |
| OMX-058 Donation/Travel + icon (4) | | | |
| OMX-060b One-at-a-time Review (5) | | | |
| OMX-043 Devices/TalkBack (3) — U-2 | | | |
| *Stretch:* 063 (1), 029 (2), 046 (1), 040 (2) · *B2:* 003a/b (2), 041 (2) | | | |
| **20 pts committed** | **4** | **0** | **0** |

> สถานะจริง: `docs/agile/board/data.json` (`board.mjs`) · หัวบอร์ด = Sprint 3, commit line 20, สเกล velocity 24 · daily: `03-daily-standup.md`

## 9. Scope change — 30 ธ.ค. 2569 (FB-019: เลิก Google Photos + sync จากเครื่อง)

> Owner: PO/PM · ทำตาม charter §8 (re-plan เมื่อผู้ใช้เปลี่ยน scope) · backlog → **v12** · board อัปเดตใน commit เดียวกัน

### 9.1 การตัดสินใจของผู้ใช้

1. **"ไม่เอา Google Photos แล้ว แต่จะให้อ่านจากในโทรศัพท์เลย"** → เลิก Google Photos Picker ทั้งหมด · **UQ3 / B2 ปิด** (ไม่ต้องใช้ Google Client ID) · A-U4 ใน §2 = ไม่ใช้อีก
2. ความหมายของ "อ่านจากในโทรศัพท์" — คำตอบสุดท้าย: **"ไม่เลือก แต่ sync รูปเองเลย"** (คำตอบแรก "เลือกรูปจากแกลเลอรีในหน้า Add แบบที่ใช้อยู่" ถูกเปลี่ยนทันที) → ให้แอปดึงสลิปจากเครื่องเอง · ปุ่มเลือกรูปเดิมคงไว้เป็นทางสำรอง
3. ข้อจำกัดที่ PO แจ้ง: เว็บอ่านแกลเลอรีทั้งเครื่องเองไม่ได้ และทำงานเบื้องหลังตอนปิดแอปไม่ได้ → ทางที่เป็นไปได้ = เลือกโฟลเดอร์สลิปครั้งเดียว (`showDirectoryPicker`) แล้วสแกนรูปใหม่ทุกครั้งที่เปิดแอป · ต้องพิสูจน์บน S25 Ultra ก่อน (OMX-066a) · ทางสำรอง = แอป Android native (ผู้ใช้ตัดสิน — ยังไม่ commit)

### 9.2 Scope change

| เปลี่ยน | ID | Pts | เหตุผล |
|---|---|---|---|
| **+ commit** | **OMX-065** ถอด Google Photos (UI, services, CSP, env/CI, docs) | 2 | Must · Dev เริ่มแล้ว 30 ธ.ค. · ลดพื้นผิว privacy (OMX-030) + bundle |
| **+ commit** | **OMX-066a** Spike sync โฟลเดอร์ในเครื่อง — พิสูจน์บน S25 | 2 (timebox) | Must · gate ของ 066b · device check ทำใน session เดียวกับ 043 |
| − stretch | OMX-003a / 003b / 041 | (4) | → **Won't (removed by user decision)** |
| → S4 | **OMX-066b** ฟีเจอร์ sync | 5 (PO est.) | ขึ้นกับผล 066a · ไม่ commit ใน S3 เพราะ sprint เลยแผนแล้ว |

### 9.3 Capacity

| | Pts |
|---|---|
| Commit เดิม | 20 (commit line 20 = velocity S2 24 − buffer hotfix ~4) |
| + 065 + 066a | **+4** → ใช้ buffer hotfix ~4 ซึ่งไม่ถูกใช้ (ผู้ใช้ยังไม่ re-test 8 สลิป → ยังไม่มี hotfix) |
| **Commit ใหม่** | **24** = velocity S2 พอดี · **buffer = 0** |
| ถ้า re-test พบยอดผิดเงียบ (bug High) | hotfix แซงคิว → **cut order ใหม่:** **066a → S4** ก่อน → 060b (ถ้า QA ไม่ผ่าน ลดเหลือ AC1–AC3) → 058 tint · **ห้ามตัด 043, 065** (065 เริ่มแล้วและ Must) |
| Stretch | 063, 029, 046, 040 — ดึงไม่ได้ใน S3 (buffer 0) → ทบทวนตอนปิด sprint |

### 9.4 สถานะ ณ 30 ธ.ค. (sync กับความจริง — board)

| Item | Pts | สถานะ | หลักฐาน |
|---|---|---|---|
| 060a · 061 · 064 | 6 | **Done** | QA pass ก่อน merge (`docs/qa/test-summary-report.md` §17–§18, CI `49872982282`) · PR #4 merge 17 ธ.ค. (`d301fc5`) → Deploy `50090502343` ✓ → post-deploy `50092267414` ✓ · PO accept 30 ธ.ค. (demo ใน Review) |
| 062 · 058 · 060b | 11 | **QA** | PR #5 merge 22 ธ.ค. (`68af4a5`, ทำใน session อื่น — CI ✓ แต่ไม่ผ่าน QA ของทีม, ไม่มี screenshot) → Deploy `50947880917` ✓ → post-deploy `50949019990` ✓ · QA ตรวจบน live 30 ธ.ค. |
| 065 | 2 | **In Progress** | Dev worktree แยก |
| 043 · 066a | 5 | **To Do** | ต้องใช้ผู้ใช้ (S25 Ultra + TalkBack) |
| **รวม** | **24** | Done 6 (25%) · QA 11 · Progress 2 · To Do 5 | |

## 10. ผล QA ของ PR #5 และแผน bug — 30 ธ.ค. 2569

> ที่มา: branch `s3-qa-wt` @ `2326219` (`docs/qa/test-summary-report.md` §19, BUG-036–039) · ตรวจบน `68af4a5` = commit เดียวกับเว็บจริง

### 10.1 การรับงานของ PO

| Ticket | AC | DoD ที่ยังขาด | ตัดสิน |
|---|---|---|---|
| **062** (2) | ครบ 4/4 | **#1** PR #5 ไม่มี review · **#3** QA ตรวจบน build ในเครื่อง ส่วน e2e บนเว็บจริงไม่มีเคสธีม | **รับ AC** · ยังไม่นับ Done จนปิด #1 และ #3 |
| **058** (4) | ผ่าน 6/8 — **AC4 ไม่ครบ:** คำในคำอื่นถูกจับ (ทัวร์นาเมนต์, ที่พักใจ, นามสกุล "วัด…") แบบ High | #1, #3 เหมือน 062 · AC7 รอ design QA ของ Designer | **ยังไม่รับ** จนแก้ BUG-039 · ไม่ต้อง revert (ยอดเงินไม่ผิด) |
| **060b** (5) | **AC2 ไม่ผ่าน** (BUG-036 High) | #6 | **ไม่รับ** · Dev 2 แก้ |

- **ปิด #1:** Dev ที่ไม่ได้เขียน review PR #5 ย้อนหลัง · **ปิด #3:** ตรวจธีมและหมวดใหม่บนเว็บจริง (sandbox เข้า github.io ไม่ได้ → เพิ่ม e2e ใน post-deploy หรือดูใน session S25)
- **แก้บันทึกเดิม:** 060a/061/064 ที่ PO รับเป็น Done วันนี้ก็ไม่มี review บน GitHub ใน PR #4 เช่นกัน · e2e ของ PR นั้นรันบนเว็บจริงแล้ว (#3) → คง Done แต่ต้อง review ย้อนหลังพร้อม PR #5 ก่อนปิด sprint
- **BUG-036 อยู่บนเว็บจริงแล้ว** → แจ้งผู้ใช้ให้เลื่อนดู "ยอดที่อ่านได้" ก่อนกด "ยอดตรง" จนกว่าจะแก้

### 10.2 แผน bug

| Bug | Severity | Sprint | Owner | Effort | แผน |
|---|---|---|---|---|---|
| **036** | High | S3 — อันดับ 1 | Dev 2 (Designer ตรวจ) | ใน 060b | ยอดต้องเห็นพร้อมปุ่ม "ยอดตรง" ที่ 320/390 และ 200% + e2e |
| **037** | Low | S3 | Dev 2 | S, ใน 060b (0 pt เพิ่ม) | ไฟล์ `ReviewPage.tsx` เดียวกับ 036 → แก้พร้อมกัน · e2e เปิด Review ระหว่าง OCR |
| **039** | Medium | S3 | Dev 1 (หลังส่ง 066a) | S, ใน 058 (0 pt เพิ่ม) | กันชื่อบุคคลและคำที่ยาวกว่า + negative fixtures ของ QA · สลิปจริงต้องไม่ต่ำกว่า 11/16 |
| **038** | Low | S4 | Dev 2 | 1 pt | มีมาก่อน PR #5 · ให้บรรทัดหมวด/วันที่ขึ้นบรรทัดใหม่ที่ 200% + เพิ่มใน `reflow.spec.ts` |

- **Commit S3 คง 24** เพราะ 036/037/039 เป็นงานค้างของ ticket เดิม แต่ buffer = 0 → ถ้าไม่ทัน ส. 2 ม.ค. ให้ 058 ยกไป S4 ก่อน ส่วน 036 ห้ามเลื่อน
- **057:** QA เริ่มวัดสลิปใหม่แล้ววันนี้ ก่อนแผน S4 → นับเป็นงานนอก commit S3

### 10.3 งานบอร์ดทำขนาน นอก commit (30 ธ.ค.)

- ผู้ใช้อนุมัติแบบบอร์ด 4 แท็บแล้วและให้เริ่มเลย → OMX-068–074 (19 pts) **ไม่นับใน commit 24 pts** และไม่เลื่อนวันปิด sprint
- Dev 2 ทำ bug High ของแอปก่อน · bug High ใหม่แซงงานบอร์ด · บอร์ดไม่เสร็จก่อนปิด S3 ก็ทำต่อใน S4 แบบแยกนับ
