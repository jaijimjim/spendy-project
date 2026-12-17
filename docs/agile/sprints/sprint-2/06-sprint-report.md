# Sprint 2 — Sprint Report (charter §5.1)

> เจ้าของ: PO (รวบรวม) · QA (ตัวเลข bug/คุณภาพ — จาก `docs/qa/bug-report.md` Summary + `test-summary-report.md` §13 + `test-cases.md` Execution totals 2026-12-15) · Dev/Designer (สถานะงานของตัวเอง — จาก board)
> วันที่: 2026-12-15 ~23:30 น. (ปิด sprint คืนนี้ — เร็วกว่าแผน 16 ธ.ค. ใน `02-sprint-planning.md` §10 หนึ่งวัน เพราะ merge + deploy + post-deploy ครบแล้ว) · Sprint 2: Day 1 = 23 พ.ย. 69 · **หยุด 23 พ.ย. → 14 ธ.ค.** (ลิมิตการใช้งาน agent) · resume 14–15 ธ.ค. · วันทำงานจริง ≈ 3 session
> แหล่งข้อมูล: `docs/agile/board/data.json` (อัปเดต 15 ธ.ค. ด้วย `board.mjs`), `docs/qa/bug-report.md`, `docs/qa/test-summary-report.md` §13, GitHub Actions runs ด้านล่าง
> Build ที่รายงาน: `main` = **`f2d6983`** (PR #3 merge, ผู้ใช้อนุมัติ 15 ธ.ค.) · Live: https://jaijimjim.github.io/spendy-project/ · tag **`v0.1.0-uat`** → `f2d6983` (สร้าง local แล้ว รอ push พร้อม commit นี้)

## 1. สรุป 3 บรรทัด

- **Sprint goal: บรรลุบางส่วน.** ส่วนที่ผ่าน: ยืนยันบน live ครบ (post-deploy ✓ → งาน Sprint 1 92 pts เป็น Done) และแก้การอ่านสลิปจริงจนผ่านทุก gate บน n = 16 (payee 0 → 12/16, ยอดผิดแบบเงียบ 2 → 0, date 13 → 16/16, category 9/14) แล้ว deploy แล้ว · ส่วนที่ไม่ผ่าน: ตรวจอุปกรณ์จริง/screen reader (OMX-043) ยังไม่ทำ, ผู้ใช้ยังไม่ re-test บน live, ยังไม่เข้า UAT · และช้ากว่าแผน ~3 สัปดาห์ปฏิทินเพราะงานหยุด
- **Commitment: 29 pts · Done 24 pts (83%) · ยกไป Sprint 3: 5 pts** (OMX-043 3 + OMX-029 2 — ยังไม่เริ่มทั้งคู่) · งานนอก commit: OMX-059 spike (Designer) Done — ไม่นับ velocity
- **ความเสี่ยงหลักที่ต้องให้ผู้ใช้ตัดสิน:** (1) ยอดเงินผิดแบบเงียบบนสลิปที่ไม่อยู่ในชุด 16 ใบ (FB-017 ยังไม่ได้ re-test บน build ใหม่) → ขอ re-test 5 + 3 สลิปบน S25 Ultra และเลือกแบบ "ยืนยันยอด" ของ OMX-060a/060b (DQ1) · (2) Google Photos (B2) เปิดค้างทั้ง sprint — ตั้ง Client ID หรือยอมรับ UAT แบบ "Not configured" · (3) อนุมัติ push commit นี้ + tag และลบ branch `ci/omx-028-failing-proof`

## 2. Progress ราย ticket

สถานะ: **Done** = ผ่าน DoD + PO accept · **On track** = ยังไม่เสร็จแต่จะทันตามแผน · **Delay** = เลยแผนหรือติด blocker

### 2.1 Committed (29 pts)

| Ticket | งาน | Owner | pts | สถานะ | หลักฐาน / หมายเหตุ | แผนต่อ (ถ้า Delay) / follow-up |
| ------ | --- | ----- | --- | ----- | ------------------ | ------------------------------ |
| OMX-052 | Rename → Spendy Money / `spendy-project` | Dev | 1 | **Done** (23 พ.ย.) | deploy แล้ว · backup เก่ายังนำเข้าได้ · ยืนยัน brand บน live ผ่าน 048 | — |
| OMX-042 | Real-slip accuracy (Layer C), n = 16 | QA | 3 | **Done** (23 พ.ย.) | `test-summary-report.md` §9 · bank mix + AC4 แยกเป็น OMX-057 | — |
| OMX-028 | Deploy ผ่าน GitHub Actions | Dev/QA | 1 | **Done** (15 ธ.ค.) | AC1 failing-gate proof run `45218667703` (Build/Deploy skipped) · Deploy `49586718209` ✓ บน `f2d6983` | ผู้ใช้ลบ branch `ci/omx-028-failing-proof` |
| OMX-048 | Post-deploy verification (DoD closure) | QA/Dev | 3 | **Done** (15 ธ.ค.) | `post-deploy.yml` run **`49588307837`** ✓ บน `f2d6983`: live up · E2E on live **87 passed** · HAR upload → OCR → save 1 passed · Lighthouse mobile ×3 `/` LCP median **0.76 s** (828/756/753 ms) a11y 100 perf 100 · `#/add` **0.76 s** (795/755/753) a11y 100 perf 100 · AC4: Sprint 1 **92 pts → Done** บน board + tag `v0.1.0-uat` | push tag |
| OMX-051 | Payee measurement (enabler) | QA/Dev | 2 | **Done** (15 ธ.ค.) | payee ใน Layer A/B + benchmark (Layer B payee 20/31, CER 0.283 — report) | — |
| OMX-049 | Payee ทุกแอป (↓/masked account) + D1 | Dev | 5 | **Done** (15 ธ.ค.) | สลิปจริง payee **12/16** (gate ≥ 12), ชื่อผู้โอนเป็น payee **0/16** · `realSlips.test.ts` ใน CI บน `main` | **Follow-up:** AC8 ผู้ใช้ re-test FB-011 3 ใบบน live → QA ปิด BUG-009 · payee r05/r09/r15/r16 (OCR เพี้ยนในชื่อร้าน) → S3+ |
| OMX-050a | Category precedence + คำอาหารไทย + D2 | Dev | 3 | **Done** (15 ธ.ค.) | category หมวดที่ผู้ใช้ยืนยัน **9/14** (gate ≥ 9/14 — ผ่านพอดี ไม่มี margin) · K PLUS "จ่ายบิล" → bills 4/4 → 0/4 | **Follow-up:** AC8 ผู้ใช้ re-test → ปิด BUG-010 · r10/r14 → OMX-058 · r06/r09/r11 → OMX-035 |
| OMX-050b | Fuzzy Lazada/Shopee + Rabbit | Dev | 3 | **Done** (15 ธ.ค.) | Rabbit r05/r16 → transport · negatives ≥ 20 ผ่าน | — |
| OMX-053 | Amount robustness (BUG-011 High) | Dev | 2 | **Done** (15 ธ.ค.) | amount **15/16**, ยอดผิดแบบเงียบ **0/16** (r14 ว่าง = BUG-012) | **Follow-up (สำคัญ):** FB-017 5 สลิป make ยังไม่ได้วัดกับ parser ใหม่ (UQ11 ไม่ได้รูป) → ผู้ใช้ re-test บน live · ถ้ายังผิดแบบเงียบ → bug High ใหม่ = hotfix อันดับ 1 ของ S3 (BUG-011 คงสถานะ "รอ re-verify" จนกว่าจะได้ผล) |
| OMX-054 | เดือน `w.g.` → พ.ย. (BUG-013) | Dev | 1 | **Done** (15 ธ.ค.) | date **16/16** | ปิด BUG-013 หลังผู้ใช้ re-test |
| OMX-043 | อุปกรณ์จริง + screen reader | QA/Designer | 3 | **Delay** — ยังไม่เริ่ม | ต้องใช้ S25 Ultra + TalkBack ของผู้ใช้ (sandbox ไม่มีอุปกรณ์จริง) และรอ build ที่มี Review card ใหม่ (deploy 15 ธ.ค.) · TC-008/135/141/118 ยัง Blocked | **ยกไป S3** — นัด session กับผู้ใช้ ~21:00 น. · iPhone/VoiceOver ถ้าไม่มีเครื่อง → บันทึกเป็น known gap |
| OMX-029 | Performance budget | QA/Dev | 2 | **Delay** — ยังไม่เริ่ม (AC1 ได้ผลแล้วจาก 048) | AC1 LCP 0.76 s ≤ 2.5 s ✓ (post-deploy) · AC3 OCR time + AC5 1,000 rows ต้องวัดบนอุปกรณ์อ้างอิง | **ยกไป S3** (2 pts) — วัดใน session เดียวกับ 043 |
| **รวม** | | | **29** | **Done 24 · Delay 5** | | |

### 2.2 นอก commitment

| Ticket | งาน | Owner | pts | สถานะ | หมายเหตุ |
| ------ | --- | ----- | --- | ----- | -------- |
| Sprint 1 (29 items) | งานที่ "Accepted (pending deploy)" | ทีม | 92 | **Done** (15 ธ.ค.) | ผ่าน OMX-048 → นับเป็นผลของ **Sprint 1** (planning §3) ไม่บวก velocity S2 |
| OMX-059 | Spike: UI/UX audit (Impeccable) | Designer | (5) | **Done** — spike | คำขอผู้ใช้ 14 ธ.ค. (FB-018) · รายงาน 15 ข้อ (P0 2 · P1 5 · P2 6 · P3 2), health 14/20, mockup · **เอกสารอยู่บน branch `design/omx-059-audit` (`d29c092`) ยังไม่เข้า `main`** · แตกเป็น 060a/060b/061/062/063 + 058+ (~13 pts) — ไม่นับ velocity |
| OMX-003a/003b, 041 | Google Photos จริง (stretch) | Dev | 4 | **Blocked (B2)** | UQ3 ไม่ได้คำตอบทั้ง sprint · AI-6 ของ Sprint 1 ยังไม่ปิด |

## 3. Bug summary

นับจาก `docs/qa/bug-report.md` (Totals 2026-12-15): **21 bugs · Critical 0 · High 4 · Medium 6 · Low 11** · Closed 8 · Fixed in PR #3 รอ re-verify บน live 4 · ยังเปิด 9 (Low ทั้งหมด)
"แก้ใน sprint นี้" = แก้แล้วใน Sprint 2 (merge + deploy `f2d6983`) · "ยกไป" = เปิดอยู่และมี ticket ใน backlog S3/S4

| Severity | เปิด | แก้ใน sprint นี้ | ยกไป | หมายเหตุ |
| -------- | ---- | --------------- | ---- | -------- |
| Critical | 0 | 0 | 0 | — |
| High | **0** | **3** — BUG-009, 010, 011 | 0 | deploy แล้ว (`f2d6983`) · สถานะ QA = "Fixed, รอ re-verify บน live" → Closed เมื่อผู้ใช้ re-test สลิปจริงบน S25 Ultra · BUG-002 (High) ปิดตั้งแต่ S1 |
| Medium | **0** | **1** — BUG-013 | 0 | deploy แล้ว รอ re-verify เหมือน High · 001/003/004/005/006 ปิดตั้งแต่ S1 · BUG-014, 017 ถูกลดเป็น Low ระหว่าง sprint (นับใน Low) |
| Low | **9** | **1** Closed (BUG-016) + **4 partially fixed** (014, 015, 017, 018 — ยังนับเปิด) | **9** | เปิด: 007, 012, 014*, 015*, 017*, 018*, 019, 020, 021 (* = partially fixed) · BUG-008 ปิดตั้งแต่ S1 · ใหม่ใน S2: 011–021 (11 ตัว) |

**DoD #6 (ไม่มี Critical/High ค้าง): ผ่าน** — High ทั้ง 3 ตัวแก้และ deploy แล้ว; เงื่อนไขคือผล re-test ของผู้ใช้ ถ้าพบยอดผิดแบบเงียบอีก PO จะเปิด bug High ใหม่ (ไม่ซ่อนใน BUG-011)

### แผนแก้ bug ที่ยังเปิด (ทุกตัว)

| Bug | Severity | อาการสั้นๆ | Ticket | แผนแก้ (วิธี) | Sprint / วันที่เป้า | Effort |
| --- | -------- | ---------- | ------ | ------------- | ------------------- | ------ |
| BUG-009 | High (fixed, รอ live) | payee ว่างบนสลิป KBank/K PLUS/Krungthai | OMX-049 (Done) | ผู้ใช้ re-test FB-011 3 ใบบน live (นับผล ไม่ส่งรูป) → QA ปิด | S3 Day 1 (~17 ธ.ค.) | QA 0.5 ชม. |
| BUG-010 | High (fixed, รอ live) | "จ่ายบิล" ชนะชื่อร้าน → หมวดผิด | OMX-050a/b (Done) | เหมือนข้างบน | S3 Day 1 | รวมข้างบน |
| BUG-011 | High (fixed, รอ live) | ยอดเงินผิดแบบไม่ว่าง | OMX-053 (Done) | ผู้ใช้ re-test FB-017 5 ใบบน live · ถ้าผิด → bug High ใหม่ + hotfix (fixture redacted ตาม README) · safety net: OMX-060a | S3 Day 1; hotfix ภายใน S3 | QA 0.5 ชม. · hotfix ใช้ buffer ~4 pts |
| BUG-013 | Medium (fixed, รอ live) | "พ.ย." → `w.g.` วันที่ผิด | OMX-054 (Done) | re-test พร้อม FB-017 | S3 Day 1 | — |
| BUG-007 | Low | เลขไทยในยอด → ว่าง | OMX-040 | normalize ตัวเลขไทย/อารบิกปน + เลือก candidate 2 ทศนิยม | S3 stretch / S4 | 2 pts |
| BUG-012 | Low | ยอดแตกหลายบรรทัด → ว่าง (r14) | OMX-055 (spike) | re-OCR crop บริเวณยอด · ห้ามเดาต่อตัวเลข · ระหว่างนี้ = known limitation (ช่องยอดว่าง + flag) | S4 candidate | 2 pts |
| BUG-014 | Low (partial) | r08 โอนเข้าบัญชีตัวเองไม่เป็น transfer | OMX-039 AC5 | ชื่อ/เลขบัญชีเจ้าของใน Settings → ตรวจรายรับ/โอนตัวเอง | S3 candidate (ไม่อยู่ใน commit ที่เสนอ) / S4 | 3 pts |
| BUG-015 | Low (partial) | disclaimer K PLUS เป็น memo, bank = null, type confidence Low | OMX-056 | กรอง "หมายเหตุ:" ของธนาคาร, bank id จาก header/logo text, rule "เติมเงิน" | S3 stretch / S4 | 3 pts |
| BUG-017 | Low (partial) | "Siam Paragon" → shopping (Medium + highlight) แต่ผู้ใช้ว่า other | OMX-035 | จำหมวดจากการแก้ของผู้ใช้ (merchant → category, local) · ตอนนี้ไม่ผิดแบบเงียบแล้ว (highlight) | S4 — ต้องเปลี่ยน priority จาก Won't (ถามผู้ใช้) | ยังไม่ estimate (groom S3) |
| BUG-018 | Low (partial) | r06/r09 ร้านไม่มีคำบอกประเภท → other Low | OMX-035 | เหมือน BUG-017 | S4 | (รวมข้างบน) |
| BUG-019 | Low | คำ "รายจ่าย" หายที่ 320px / ยอด 7 หลัก | **OMX-061** | `.amount` wrap + `.typeWord` `flex: none` + reflow 200% | **S3 (commit)** | 2 pts |
| BUG-020 | Low | Actions target Node 20 (deprecated) | **OMX-064** | อัปเดต checkout/setup-node/upload-artifact/gitleaks เป็นรุ่น Node 24 + pin SHA | **S3 (commit)** | 2 pts (รวม 021) |
| BUG-021 | Low | `npm run e2e` ในเครื่องล้มที่ project `live` | **OMX-064** | รัน project `live` เฉพาะเมื่อมี `E2E_BASE_URL` | **S3 (commit)** | (รวมข้างบน) |

## 4. ตัวเลขคุณภาพ

- **Test cases (154):** Pass **144** · Fail **2** (TC-045 BUG-007 · TC-191 BUG-021 — Low ทั้งคู่) · Blocked **7** (B2: TC-015/016/017 · อุปกรณ์จริง: TC-008, 135, 141 · partial TC-118 Excel) · Not run **1** (TC-142)
- **Automated (PR #3 @ `2999f61`, QA §13.1):** Vitest **464/464**, coverage lines 98.72% / branches 91.45% · CI E2E **92 passed / 6 skipped** · initial JS **173.1 KB gz** (≤ 300) · หลัง merge: CI `49585354094`, `49585339300` ✓
- **สลิปจริง (n = 16, redacted ใน CI = OCR ดิบ local):** type **16/16** · amount **15/16** (ยอดผิดแบบเงียบ **0**) · date **16/16** · time **16/16** · payee **12/16** (ชื่อผู้โอน **0**) · category **9/14** (หมวดที่ผู้ใช้ยืนยันและมีในแอป; r10/r14 รอ OMX-058) — baseline ต้น sprint: amount 13, date 13, payee 0, category ใบชัด 0/9
- **Synthetic Layer B (31 ภาพ, real OCR):** type 100 · amount 96.8 · category 100 · date 100 · time 100 (%) — ไม่ถอย
- **Live (post-deploy `49588307837`, `f2d6983`):** E2E on live **87 passed** · HAR 1 passed (ไม่มี request นอก origin) · Lighthouse mobile ×3: `/` LCP **0.76 s**, a11y **100**, perf **100** · `#/add` LCP **0.76 s**, a11y **100**, perf **100**

## 5. สิ่งที่ต้องการจากผู้ใช้

| # | ขอ | ใช้กับ | เมื่อไร |
| - | --- | ------ | ------- |
| U1 | **Re-test บน live (S25 Ultra):** สลิป make 5 ใบของ FB-017 + 3 ใบของ FB-011 — แจ้ง "ยอด/วันที่/ผู้รับ/หมวด ที่แอปอ่านได้ vs ในสลิป" ทีละใบ (ตัวเลขพอ ไม่ต้องส่งรูป) | ปิด BUG-009/010/011/013 · ตัดสิน hotfix | ก่อน S3 Planning |
| U2 | **อนุมัติ push** commit ปิด sprint นี้ + tag `v0.1.0-uat` | DoD/AC4 ของ 048 | คืนนี้/พรุ่งนี้ |
| U3 | **ลบ branch** `ci/omx-028-failing-proof` (หลักฐาน 028 เก็บใน run แล้ว) | ความสะอาด repo | เมื่อสะดวก |
| U4 | **Google Client ID (UQ3)** — ตั้ง `VITE_GOOGLE_CLIENT_ID` + Photos Picker API + test users **หรือ** ยืนยันเป็นลายลักษณ์อักษรว่า UAT ใช้โหมด "Not configured" | B2, 003a/b/041 | ก่อน S3 Planning |
| U5 | ตอบคำถาม Designer DQ1–DQ6 (ยืนยันยอดทุกใบ vs เฉพาะใบเสี่ยง, ธีม, ขนาดตัวอักษร, icon, สีหมวด, มือเดียว) — ดู `../sprint-3/00-grooming-agenda.md` §5 | OMX-060a/060b/062/058/063 | ก่อน S3 Planning |
| U6 | นัด session ~21:00 น. ใช้ S25 Ultra + TalkBack (และ iPhone ถ้ามี) | OMX-043, OMX-029 AC3/AC5 | ใน S3 |
| U7 | ยืนยัน Sprint 3 goal/commit ที่เสนอ (~20 pts) | Sprint 3 Planning | 17 ธ.ค. |

## 6. Retro action items (สรุป — รายละเอียด `05-retrospective.md`)

| # | Action | Owner | Due |
| - | ------ | ----- | --- |
| AI-S2-1 ⭐ | Sprint ผูกกับ "session ทำงานกลางคืน" ไม่ใช่วันปฏิทิน: ทุก session จบด้วย checkpoint commit + HANDOFF; หยุดเกิน 2 วัน → PO re-plan (cut) ทันทีที่ resume | PO | S3 Planning |
| AI-S2-2 ⭐ | **Approval pack** ต้น session (~21:00): รวม PR/branch/tag ที่ต้องให้ผู้ใช้อนุมัติ merge/push/ลบ ในข้อความเดียว พร้อมลิงก์ CI | PO + Dev | ทุก session S3 |
| AI-S2-3 ⭐ | Real-slip first: story parser/Review ต้องมี gate สลิปจริง redacted + นัดผู้ใช้ re-test ภายใน 1 session หลัง deploy · ทำ OMX-060a (ยืนยันยอด) เป็น safety net | QA (+ PO) | S3 Day 1 |
| AI-S2-4 | Board rule: อัปเดตใน commit เดียวกับงาน · PO ตรวจ board vs เอกสารทุกครั้งที่ปิด sprint | ทุก role / PO | ต่อเนื่อง |
| AI-S2-5 | ปิด B2 หรือบันทึกการตัดสินใจ "Not configured" (ค้างจาก AI-6 ของ S1) | PO | S3 Planning |
