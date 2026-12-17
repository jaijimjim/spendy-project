# Sprint 2 — Daily Stand-up Log

> Timebox: 15 นาที · Facilitator: PO/PM · Format: yesterday / today / blockers
> Sprint Goal: ดู `02-sprint-planning.md` §1 (+ เกณฑ์ใหม่ §9.7) · Committed: ~~26~~ → **29 pts** (scope change Day 1, §9) · Stretch (B2): 4 pts · Buffer ~10 · Live: https://jaijimjim.github.io/spendy-project/ · สถานะอ้างจาก Spendy board (`board.mjs`, charter §6.1)

---

## Day 1 — 2026-11-23 (จันทร์)

**Attendees:** PO/PM, Designer, Dev, QA

### Planning recap
- Sprint Planning เสร็จ (`02-sprint-planning.md`) · Sprint Goal ปรับให้สะท้อนว่า **live แล้ว**: ยืนยันบน live → 92 pts Done + tag `v0.1.0-uat` (Day 2) → bundle parser 049/050a/050b deploy Day 3 → ผู้ใช้ re-test Day 4 → UAT entry
- **Commit 26 pts:** 052 (1), 028 (1), 048 (2), 051 (2), 049 (3), 050a (3), 050b (2), 043 (3), 042 (3), 029 (2), 040 (2), 045 (1), 046 (1) · **Stretch:** 003a/b (2) + 041 (2) เมื่อ UQ3 ยืนยัน · 044 conditional
- **B3 ปิดแล้ว:** repo public + `spendy-project`, Pages Source = GitHub Actions · run `45208481550` (commit `6ebe779`) เขียวทุก job รวม Deploy · live ขึ้นหน้า "Home · Spendy Money"
- สมมติฐาน: **UQ1 = synthetic OCR text** (ไม่มีรูปสลิปจริง) · UQ2 ปิด · **UQ3 ยังไม่ยืนยัน** (B2) — re-check conditions ใน planning §6.2
- Backlog → **v7**, HANDOFF อัปเดต

| Role | Yesterday | Today | Blockers |
|---|---|---|---|
| **PO/PM** | Sprint 2 Grooming (minutes, backlog v5), ส่ง UQ1–UQ6, FB-013 → OMX-052 (backlog v6), ติดตาม B3 จนผู้ใช้เปิด Pages | Sprint Planning · backlog v7 + HANDOFF · ร่วม QA ปิด OMX-048 → ย้าย 92 pts (+ 028, 052) เป็น Done เมื่อผลผ่าน · ติดตาม UQ1, UQ3, UQ4–UQ6 · close loop FB-012/FB-013 ใน feedback-log | UQ1/UQ3/UQ4 ยังไม่มีคำตอบ (ไม่ block commitment — ใช้สมมติฐาน) |
| **Designer** | Grooming input D1–D4, a11y A1–A8, copy keys | G1 spec D1 + `review.noPayee` · G2 state table 041 · G3 `transactions.searchPlaceholderShort` · G4 แก้ `design/screens.md` · ตรวจ brand Spendy Money บน live (TH/EN, light/dark) | ไม่มี |
| **Dev** | Spike S1–S4 (grooming), OMX-052 rename, ตรวจ git history ก่อน public (gitleaks full history = 1 false positive) | OMX-028 wrap-up: Pages-check step, README live URL (AC5), PR แรกของ sprint เพื่อยืนยัน PR trigger (TC-138) · G8 CONTRIBUTING · pair QA ทำ OMX-051 · เริ่ม OMX-049 parser จาก seed S1–S4 (logic-only; UI AC6 รอ G1) | ไม่มี |
| **QA** | Day 0 re-run (`test-summary-report.md` §7: Pass 120 / Fail 2 / Blocked 9 / Not run 1), test approach + redaction guideline | **รัน TC ที่เคยติด B3 บน live** (TC-137, 139, 135, 008 ฯลฯ) — บันทึกผล incremental · OMX-048 AC1 e2e `E2E_BASE_URL=https://jaijimjim.github.io/spendy-project/` + ยืนยัน AC ของ 052 บน live · OMX-051 schema + payee ใน `expected.json` · G6 variant/negative lists · G7 synthetic fixtures (option B) เริ่มวันนี้ | ผล live ยังไม่ครบ — จะรายงาน Day 2 |

### Work started today
| Item | Who | Note |
|---|---|---|
| OMX-048 | QA (+ PO) | smoke e2e บน live วันนี้ → Lighthouse ×3 + HAR Day 2 → PO accept, tag `v0.1.0-uat` |
| OMX-051 | QA + Dev | baseline payee ต้องเสร็จก่อน merge 049 |
| OMX-049 | Dev | parser จาก seed S1–S4; fixture synthetic จาก QA G7 |
| OMX-028 | Dev → QA | deploy เขียวแล้ว · เหลือ AC5 README + ยืนยัน AC1 ด้วย PR |

### Blockers & follow-ups

| # | Blocker | Impact | Owner | Action | Target |
|---|---|---|---|---|---|
| ~~B3~~ | ~~Pages ยังไม่เปิด / repo private~~ | — | — | **ปิดแล้ว 23 พ.ย.** (run `45208481550`, live URL ใช้งานได้) | ✔ |
| B2 | Google Client ID: repo variable `VITE_GOOGLE_CLIENT_ID`, Photos Picker API, test users ยังไม่ยืนยัน (UQ3) | 003a/b + 041 อยู่ใน stretch; TC-015/016/017 Blocked | PO | ติดตามผู้ใช้; ถ้ายืนยัน ≤ Day 3 ดึง stretch, ถ้ายอมรับ "Not configured" บันทึกการตัดสินใจ (AI-6) | Day 3 |
| — | UQ1 ยังไม่ตอบ | ใช้ synthetic (A1) — ความเสี่ยง R1 | PO / QA | QA ทำ G7 synthetic วันนี้; ถ้าผู้ใช้ส่ง text มา → re-check §6.2 | Day 2 |
| — | UQ4 สลิปจริง ≥ 11 ใบ | OMX-042 AC1 | PO | ติดตาม; ถ้าไม่ได้ภายใน Day 3 → report n ที่มี | Day 3 |
| — | UQ5 นัด re-test Day 4 / UQ6 ช่วง UAT | AC8 ของ bundle, แผน UAT | PO | ส่งคำขอพร้อมขั้นตอนสั้น ๆ | Day 3 |

### Board snapshot (end of Day 1 stand-up)

| To Do | In Progress | In Review | QA | Done |
|---|---|---|---|---|
| 050a, 050b, 043, 042, 029, 040, 045, 046 · stretch 003a/b, 041 | OMX-048 (QA) · OMX-051 (QA + Dev) · OMX-049 (Dev, parser) | — | OMX-028 · OMX-052 | — |

**Burndown:** 26 pts remaining (Day 1 of 5) · Sprint 1: 92 pts รอย้ายเป็น Done เมื่อ OMX-048 ผ่าน

---

### Day 1 — Update บ่าย (PO + QA) · 2026-11-23

**สิ่งที่เปลี่ยน:** ผู้ใช้ส่งสลิปจริง **16 ใบ** (UQ4 ปิด — เก็บแบบ local-only, git-ignored ให้ QA ทดสอบ) → QA วัด OMX-042 เสร็จ → PO review + scope change (`02-sprint-planning.md` §9, charter Change Log)

| Role | Done (Day 1) | Next | Blockers |
|---|---|---|---|
| **QA** | Live verification §8: TC-137 Pass, 028 AC2–AC5 ✓ (AC1 ขาด failing PR), 048 smoke ✓ แต่ AC1–AC3 รันไม่ได้ (proxy บล็อก `github.io`) · **OMX-042 n = 16** (§9): type 16/16 · amount 13/16 (**ผิดแบบเงียบ 2**) · date 13/16 · time 16/16 · **payee 0/16** · category 2/16 (ใบชัด 0/9) · redacted fixtures + `realSlips.test.ts` (ratchet) · BUG-011…015 + scope BUG-009/010 · 042 → `qa` | อัปเดต `expected.json` ตาม UQ7/UQ8 เมื่อผู้ใช้ตอบ (r08 payee ว่าง = ผ่าน ตาม 049 AC10) · review artifact ของ `post-deploy.yml` → 048 · 051 baseline · 043 รอบแรก | 048 AC1–AC3 รอ `post-deploy.yml` (Dev) |
| **PO/PM** | **OMX-042 → Done** (accept: n = 16 ≥ 11; bank mix = 3 แอปที่ผู้ใช้ใช้จริง; AC4 + bank mix → OMX-057) · triage: **OMX-053** (BUG-011 High, 2, S2) · **OMX-054** (BUG-013, 1, S2) · OMX-055/056/057 (S3) · 049 3→5, 050b 2→3 (+Rabbit), 048 2→3 · เลื่อน 040/045/046 → S3 · **commit 26 → 29** · gate สลิปจริง §9.3 · ตัดสิน **028 AC1** = draft PR ล้มโดยตั้งใจ + `workflow_dispatch` deploy.yml บน branch → build/deploy skipped · แผน **048** = `post-deploy.yml` · FB-014/015/016 · UQ7–UQ10 · board (`board.mjs` set/add/edit) | ส่ง UQ7 (หมวด 7 ใบ), UQ8 (หมวดบริจาค), UQ9 (เครื่อง/เบราว์เซอร์ FB-016) ให้ผู้ใช้ · Daily Day 2: ให้ Dev ยืนยัน estimate 049 (5), 050b (3), 053 (2), 054 (1), 048 (+1) | รอคำตอบผู้ใช้ (ไม่ block งาน Dev) |

**Dev — ลำดับงานที่ปรับแล้ว (มีผลทันที):**
1. 028 AC1 failing-gate proof (≈ 15–20 นาที; ห้าม merge/push เข้า `main`)
2. 048 `post-deploy.yml` (e2e-live, lighthouse-live ×3, har-live synthetic) → ปลด 92 pts Done + tag `v0.1.0-uat` + ผล 029
3. 051 pair → **049** (5, ทุกแอป, gate payee ≥ 12/16)
4. **053** amount (High) ระหว่างรอ review 049
5. 050a → 050b (+Rabbit) → 054
6. Bundle merge + deploy **Day 3 EOD** (post-deploy.yml รันต่ออัตโนมัติ) · ทุก PR ยก `BASELINE` ใน `realSlips.test.ts`
7. Buffer: ตรวจว่าเลือกไฟล์รอบสอง **append หรือ replace** คิว (FB-016, ≤ 30 นาที) — รายงานใน Daily Day 2
- **ยกเลิกจาก sprint:** 040, 045, 046 (→ S3) · Checkpoint Day 2 บ่าย: ถ้า 049 ยังไม่ PR → ตัด 054 (cut order §9.4)

### Board snapshot (end of Day 1)

| Backlog (เลื่อน S3) | To Do | In Progress | QA | Done |
|---|---|---|---|---|
| 040, 045, 046 · ใหม่ 055, 056, 057 | 049 (5) · 053 (2, High) · 050a (3) · 050b (3) · 054 (1) · 051 (2) · 043 (3) · 029 (2) · stretch 003a/b, 041 (blocked B2) | 028 (1) · 048 (3) | — | 052 (1) · **042 (3)** |

**Burndown:** commit 29 · Done 4 · **remaining 25** (Day 1 of 5) · Sprint 1: 92 pts ยังรอ 048

### Day 1 — Update ค่ำ (Dev · parser) · 2026-11-23

| Role | Done | Next | Blockers |
|---|---|---|---|
| **Dev (parser)** | ส่ง `qa` ครบ 6 ticket ตามลำดับ (commit ในเครื่องบน `main`, ยังไม่ push): **051** `23f00d6` — payee ใน Layer A schema + Layer B `expected.payee` 27 ใบ + benchmark payee exact/CER (report) + `layerBRecorded.test.ts` (gate type/category/date 100%, amount ≥ 26/27 บน OCR text ที่บันทึกไว้, ทุก PR) · baseline Layer B payee **17/27 (63.0%, CER 0.322)** · **049** `10e2593` — masked-account anchor + junk skip + left column + fuzzy sender guard + merchant 2 บรรทัด (`payeeExtra`) + D1 UI · **053** `aaa662b` — label lookahead ≤ 3 บรรทัด, บาท OCR (`vn/um/vm/unm`), ไม่มียอดผิดแบบเงียบ · **050a** `874e141` — `TX_PHRASES` weak tier + precedence + คำอาหารไทย + D2 · **050b** `a9625c5` — `fold()` + fuzzy Lazada/Shopee + Rabbit/บางกอก สมาร์ทการ์ด → transport + fuzzy `ชําระเจิน` · **054** — `w.g.` → พ.ย. (เฉพาะรูปแบบเต็ม) | QA ตรวจ bundle · bundle PR/merge + deploy ตาม V9 (orchestrator push) · QA Q7: Layer B template ภาพใหม่ (arrow ×2, restaurant FOOD, marketplace) ต้อง gen ด้วย Playwright — Dev ทำในเครื่องไม่ได้ | ไม่มี |

**`realSlips.test.ts` (n = 16) ก่อน → หลัง:** payee **0 → 12/16** (make 7/9 · K PLUS 4/6 · Krungthai 1/1 · ชื่อผู้โอน 0/16 · r08 ว่าง = ผ่านตาม AC10) · category ใบชัด **0 → 6/9** (= gate; K PLUS จ่ายบิลเป็น bills 4/4 → 0/4) · amount **13 → 15/16**, ผิดแบบเงียบ **2 → 0** (r14 = BUG-012 ว่างตามเดิม) · date **13 → 16/16** · type/time 16/16 คงเดิม · `BASELINE` ยกครบใน commit ของแต่ละ ticket

**ไม่ถึง target / ข้อจำกัด (ไม่ได้ปรับ expected):** payee ✗ r05/r16 (OCR "ซิสแทม"/"ซัส เทม" ≠ "ซิสเทม"), r09 (โลโก้ SCB อ่านเป็น "5008"), r15 ("ลูกช์แปลา") → ต้อง re-OCR/fuzzy compare (S3) · category ✗ r08 (โอนเข้าบัญชีตัวเอง → OMX-039), r12 (memo ไม่มีป้าย → OMX-056), r15 (ชื่อร้าน OCR เพี้ยน) → target 7/9 ไม่ถึง · ใบ pending UQ7 ไม่ได้ปรับ rule ให้ตรง

**Estimate ยืนยัน (Dev):** 049 = 5 · 053 = 2 · 050a = 3 · 050b = 3 · 054 = 1 (ตาม PO prelim)

### Update 2026-12-14 (Dev · parser) — แก้ตาม QA PR #3 §11

| Role | Done | Next | Blockers |
|---|---|---|---|
| **Dev (parser)** | บน `feat/s2-parser-fixes` (ยังไม่ push): **049** `37a77e0` — `templates/arrow.html` + b19 (arrow base) + d25 (degraded: rotate/blur/JPEG q45) → real-OCR payee ถูกทั้งคู่ · AC11 สลิปจริงครบ 16 ใบใน `qaGolden` (หมวด pending ไม่ assert; r08/r12/r14/r15 = `knownBug`) · r08 ว่าง = ผ่าน ตามผู้ใช้ยืนยัน 24 พ.ย. 69 · **050a** `ca79e2c` — b20 จ่ายบิล + ไก่ย่าง + "TESTGRILL FOOD" → food (payee OCR "ไก่ข่าง") · **050b** `82094ca` — b21 marketplace e-wallet → shopping · benchmark 31 ใบ: type/category/date/time 100%, amount 96.8% (b16 = BUG-007), payee 20/31 · **BUG-016** แก้ (ปุ่มยุบการ์ดไม่ถูกบีบที่ 320px) · `npm run ci` ✓ · e2e ในเครื่อง (system Chrome) 94 passed / 6 skipped | QA re-verify 049/050a/050b + BUG-016 | ไม่มี |

---

## Resume — 2026-12-14 (จันทร์) · PO update

> **งานหยุดตั้งแต่ 23 พ.ย. (Day 1) ถึง 14 ธ.ค.** เพราะลิมิตการใช้งานของ agent — ไม่มีงานเกิดขึ้นระหว่างนั้น (ยกเว้นผู้ใช้ตอบ r08 วันที่ 24 พ.ย.) · Sprint 2 (วางไว้ 23–27 พ.ย.) ยืดเกินกำหนด → แผนปิด `02-sprint-planning.md` §10

### สรุปสิ่งที่เกิดขึ้น (23 พ.ย. → 14 ธ.ค.)
- **Dev** ทำ parser bundle ครบบน `feat/s2-parser-fixes` (**PR #3**): 051, 049, 053, 050a, 050b, 054 · สลิปจริง n = 16: payee 0 → 12/16 · category ใบชัด 0 → 6/9 · amount 13 → 15/16 (ยอดผิดแบบเงียบ 2 → 0) · date 13 → 16/16 · 14 ธ.ค. เพิ่ม Layer B template b19/d25/b20/b21 + สลิปจริงครบ 16 ใบใน `qaGolden` ตาม QA §11 + แก้ BUG-016 (Low)
- **Dev** ทำ OMX-048 `post-deploy.yml` + main-only guard ใน `deploy.yml` (**PR #2**, branch `ci/omx-028-048`) — QA review ✅ พร้อม merge
- **OMX-028 AC1** พิสูจน์แล้ว: draft PR #1 (closed, ไม่ merge) + `workflow_dispatch` run `45218667703` บน `ci/omx-028-failing-proof` → Build for Pages / Deploy = **skipped** → QA pass ทุก AC
- **QA** (§11): 051/053/054 pass · 049/050a/050b functional ผ่าน แต่ขาด Layer B template/promote fixture → Dev แก้แล้ว 14 ธ.ค. → รอ re-verify

| Role | Done | Next | Blockers |
|---|---|---|---|
| **PO/PM** | บันทึกคำตอบผู้ใช้: **UQ7/UQ8 ปิด** (FB-015 Closed) — r04 housing, r06 food, r07 other, r09 food, r11 other, r13 other, r10 → **บริจาค**, r14 → **ท่องเที่ยว** · หมวดใหม่ → **OMX-058** (3, S3 — Sprint 2 เต็ม 29, ไม่ตัด 029/043 เพื่อเพิ่มฟีเจอร์) · gate category ขยายเป็น **≥ 9/14** (ห้าม overfit ชื่อร้านรายใบ) · **r08** payee ว่าง = ยืนยัน (049 AC10) · **FB-016 Closed** (S25 Ultra อัปโหลด 5 รูปพร้อมกันได้, UQ9 ปิด) · **FB-017** ใหม่: live (ก่อน PR #3) ยอดผิด 4/5 สลิป make + หมวด Other ทั้งหมด → merge เข้า 053/050a/050b · ขอสลิป 5 ใบ (UQ11) · backlog **v9** · เสนอปิด Sprint 2 **16 ธ.ค.** | accept 028 (QA pass) · หลัง QA re-verify + deploy: accept 049/050a/050b/051/053/054 · 048 ผ่าน → 92 pts Done + tag `v0.1.0-uat` · ติดตาม UQ11, UQ3 (B2), UQ5 (re-test) | ผู้ใช้: merge PR #2/#3 (orchestrator/ผู้ใช้ push) · ลบ branch `ci/omx-028-failing-proof` |
| **QA** | §11 PR #3 verification + PR #2 review | re-verify 049/050a/050b + BUG-016 · อัปเดต `expected.json` ตาม UQ7 (gate x/14) และรายงาน strict payee (11/16) คู่กับ gate (12/16) · วัดสลิป FB-017 เมื่อได้ (local-only) · post-deploy checklist §11.6 | — |
| **Dev** | ดูข้างบน | แก้ตามผล re-verify · รอ merge | — |

### Board snapshot (14 ธ.ค.)

| Backlog (S3) | To Do | In Progress | QA | Done |
|---|---|---|---|---|
| 040, 045, 046, 055, 056, 057, **058** | 043 (3) · 029 (2) | 048 (3) | 028 · 049 · 050a · 050b · 051 · 053 · 054 | 052 · 042 |

**Burndown:** commit 29 · Done 4 · ใน QA 19 · remaining (ยังไม่ถึง QA) 8 = 048, 043, 029 · Sprint 1: 92 pts รอ 048

---

## Day สุดท้าย — 2026-12-15 (อังคาร) · ปิด Sprint 2

> PR #3 merge เข้า `main` (`f2d6983`, ผู้ใช้อนุมัติ) → CI `49585354094`, `49585339300` ✓ → Deploy `49586718209` ✓ → **Post-deploy verification `49588307837` ✓** (live up · E2E on live 87 passed · HAR 1 passed · Lighthouse mobile ×3 `/` LCP 0.76 s, `#/add` 0.76 s, a11y 100, perf 100) · ปิด sprint คืนนี้ (แผนเดิม 16 ธ.ค.)

| Role | Done | Next | Blockers |
|---|---|---|---|
| **PO/PM** | **Accept → Done:** 028, 048, 051, 049, 050a, 050b, 053, 054 (049/050a/053/054 มี follow-up ผู้ใช้ re-test) · Sprint 1 **92 pts → Done** (048 AC4) · tag `v0.1.0-uat` → `f2d6983` (local) · 043/029 → S3 carry-over · OMX-059 = spike Done → add 060a/060b/061/062/063 + 064, 058 3 → 4, 047 → 062 · Sprint Report `06-sprint-report.md`, Review `04`, Retro `05`, S3 grooming agenda · backlog **v10** | ส่ง approval pack + คำถาม DQ1–DQ6/Q7–Q13 ให้ผู้ใช้ · S3 grooming + Planning 17 ธ.ค. | push commit + tag ต้องให้ผู้ใช้อนุมัติ |
| **QA** | Final QA §13: TC 144 / 2 / 7 / 1 (154) · bug totals Critical 0 · High 4 (เปิด 0) · Medium 6 (เปิด 0) · Low 11 (เปิด 9) | ปิด BUG-009/010/011/013 เมื่อได้ผล re-test ของผู้ใช้ (8 สลิปบน S25 Ultra) | รอผู้ใช้ |
| **Dev** | Bundle parser อยู่บน live · ไม่มีงานค้างใน S2 | S3: 060a เป็น item แรก (หลัง Planning) · hotfix ถ้า re-test พบยอดผิด | — |
| **Designer** | OMX-059 audit + mockup (branch `design/omx-059-audit` `d29c092`) | PR เอกสาร audit เข้า `main` · เตรียม spec 060a/060b หลังคำตอบ DQ1/DQ6 | รอคำตอบผู้ใช้ |

### Board snapshot (ปิด Sprint 2)

| Backlog (S3 candidates) | To Do | In Progress | QA | Done (S2) |
|---|---|---|---|---|
| 060a (2, High) · 060b (5) · 061 (2) · 062 (2) · 063 (1) · 064 (2) · 058 (4) · 043 (3) · 029 (2) · 040, 045, 046, 055, 056, 057 | — | — | — | 052 · 042 · 028 · 048 · 051 · 049 · 050a · 050b · 053 · 054 (= **24 pts**) · + OMX-059 spike · + Sprint 1 92 pts |

**Burndown (final):** commit 29 · **Done 24 (83%)** · carry-over 5 (043, 029) · Blocked (stretch B2) 4
