# Test Cases — Omnitrix Money MVP_0001 (Sprint 1)

> Owner: QA · Version 1.2 · Execution run: **2026-11-13** (Sprint 1 Day 4) + re-test หลัง Dev fix BUG-003/006/008 (`a1249eb..8c779d0`) บน local `vite preview` + Chromium 1243, TZ Asia/Bangkok
> **v1.2 (2026-11-23, Sprint 2 Day 0):** re-run 12 TC ที่ Blocked — หลักฐาน: GitHub Actions run `43827185503` (commit `e17c62e`), URL live (404), Lighthouse **local interim** บน `vite preview` (Lighthouse 13.6.0, HeadlessChrome 153), ผลสลิปจริง 3 ใบของผู้ใช้ (FB-011, 14 พ.ย.) · สรุปใน [`test-summary-report.md` §7](test-summary-report.md#7-sprint-2-day-0--blocked-re-run-2026-11-23)
> **v1.3 (2026-11-23, Sprint 2 Day 1):** live verification บน `https://jaijimjim.github.io/spendy-project/` (หลักฐานจาก orchestrator ที่ตรวจด้วยเบราว์เซอร์จริง — sandbox เข้า github.io ไม่ได้เพราะ proxy) + GitHub Actions run `45208481550` (commit `6ebe779`) · OMX-042 Layer C บนสลิปจริง **n = 16** (redacted OCR text) → TC-126, 137, 139, 149, 163, 008, 135 · สรุปใน [`test-summary-report.md` §8–§9](test-summary-report.md#8-sprint-2-day-1--live-verification-2026-11-23)
> **v1.4 (2026-11-23, Sprint 2 Day 1 ค่ำ — PR #3 verification):** QA ตรวจ PR #3 `feat/s2-parser-fixes` (OMX-051, 049, 053, 050a, 050b, 054) — CI run `45223158558` (pull_request) ✓ ทุก job · local `npm run ci` ✓ (Vitest 414/414) · e2e local ด้วย system Chrome (`PW_CHROMIUM_PATH=/usr/bin/google-chrome`, ไม่แก้ config): mobile + desktop 89 passed / 5 skipped, real-ocr 2 passed · สลิปจริง: OCR ดิบ (มีชื่อจริง, local-only) → `parseSlip` เทียบ `expected.local.json` · OMX-028 AC1 จาก run `45218667703` → TC-137, 138, 163, TC-170…184 · สรุปใน [`test-summary-report.md` §11](test-summary-report.md#11-sprint-2--pr-3-verification-2026-11-23)
> **v1.5 (2026-12-14 — PR #3 re-test):** Dev แก้ตาม §11 (`37a77e0`, `ca79e2c`, `82094ca`, `b562566`) · ผู้ใช้ยืนยันหมวดสลิปจริงทั้ง 16 ใบ (FB-015) → ground truth ใหม่ · หลักฐาน live ก่อน PR #3 จากผู้ใช้ (S25 Ultra) → TC-008, 163, 175, 176, 180, 185 · สรุป [`test-summary-report.md` §12](test-summary-report.md#12-pr-3-re-test-และหมวดที่ผู้ใช้ยืนยัน-2026-12-14)
> **v1.6 (2026-12-15 — Sprint 2 final QA):** PR #3 @ `2999f61` (050a re-test `857f356`) + OMX-048 บน live (post-deploy run `49238028553`) → TC-135 (Lighthouse Pages), 139, 163, 180 อัปเดต · ใหม่ TC-186–191 · สรุป [`test-summary-report.md` §13](test-summary-report.md#13-sprint-2--final-qa-15-ธค)
> **v1.7 (2026-12-16 — Sprint 3 Day 1):** QA ตรวจ `feat/s3-dev-061-064` @ `76a1766` (OMX-061 `0b59c68`, OMX-064 `4341ee2`) + CI run `49699995586` → TC-191 Fail → **Pass** · ใหม่ TC-192–201 · สรุป [`test-summary-report.md` §14](test-summary-report.md#14-sprint-3-day-1--061064)
> **v2.1 (2026-12-30 — QA ของ PR #5: OMX-062/058/060b):** `main` @ `68af4a5` (merge + deploy แล้ว 22 ธ.ค. แต่ยังไม่ผ่าน QA ของทีม) → ใหม่ TC-243–259 · TC-249 → BUG-039 (Medium), TC-252 → **BUG-036 (High)**, TC-255 → BUG-037 (Low), TC-258 → BUG-038 (Low) · สรุป [`test-summary-report.md` §19](test-summary-report.md#19-sprint-3--qa-ของ-pr-5-062058060b)
> **v2.0 (2026-12-17 — ยืนยัน BUG-033/034):** `feat/s3-dev-061-064` @ `3af5ff0` (BUG-033 `49fe89a`, BUG-034 `3af5ff0`) + CI run `49872982282` → TC-236, 237 Fail → **Pass** · ใหม่ TC-241 (Pass), TC-242 (→ BUG-035 Low, มีก่อนแล้ว) · สรุป [`test-summary-report.md` §18](test-summary-report.md#18-sprint-3--ยืนยัน-bug-033034)
> **v1.9 (2026-12-16 ดึก — Sprint 3 final QA before merge):** `feat/s3-dev-061-064` @ `523cece` (BUG-031 `c54ff40`, BUG-032 `11ebf0c`, BUG-023 `81c262b`, BUG-030 `523cece`) + CI run `49864934371` → TC-194, 224, 225, 226 Fail → **Pass** · ใหม่ TC-231–240 (TC-236 → BUG-033, TC-237 → BUG-034) · สรุป [`test-summary-report.md` §17](test-summary-report.md#17-sprint-3--final-qa-before-merge)
> ครอบคลุม: ทุก **Must** story + **Should** ที่ Dev ทำเสร็จ (002, 009, 011, 015, 019, 020, 022, 023, 029 บางส่วน, 031)
> Test plan: [`test-plan.md`](test-plan.md) · Bugs: [`bug-report.md`](bug-report.md) · Summary: [`test-summary-report.md`](test-summary-report.md)

## Legend

**Type:** unit · component · e2e · manual (manual = รันด้วย Playwright script แบบ exploratory หรือ checklist มือ)
**Priority:** P1 (Must AC / data / money) · P2 (Should หรือ edge) · P3 (cosmetic)
**Result:** Pass · Fail (→ BUG) · Blocked (→ B1 push/Pages, B2 Google Client ID, B3 Pages ยังไม่เปิด, DEV = ต้องใช้อุปกรณ์จริง) · Not run
**Blocker IDs (สถานะ 2026-11-23, Day 1: B3 ปิดแล้ว):** **B1** push access / CI บน GitHub — *ปิดแล้ว* (CI รันบน GitHub ครบทุก job) · **B2** Google Client ID — ผู้ใช้สร้าง OAuth Client แล้ว แต่ยังไม่ได้ยืนยัน repo variable `VITE_GOOGLE_CLIENT_ID` / Photos Picker API / test users และ origin `https://jaijimjim.github.io` ยังไม่ live (ดู B3) · **B3** *(ปิดแล้ว Day 1 — repo public, Pages live)* GitHub Pages ยังไม่เปิด (repo private, Pages Source ≠ GitHub Actions → `configure-pages` ล้ม, URL ตอบ 404) — impediment ด้าน config ที่ repo owner ต้องแก้ ไม่ใช่ product bug (FB-012) · **DEV** อุปกรณ์จริง/เครื่องมือที่ sandbox ไม่มี

**Automated spec (link codes):**
| Code | File |
|---|---|
| A | [`tests/e2e/app.spec.ts`](../../tests/e2e/app.spec.ts) (Dev e2e, mobile 375 + desktop 1280, fake OCR) |
| Q | [`tests/e2e/qa.spec.ts`](../../tests/e2e/qa.spec.ts) (QA e2e edge cases + defect regressions) |
| X | [`tests/e2e/qa-explore.spec.ts`](../../tests/e2e/qa-explore.spec.ts) (QA matrix 375/1280 × TH/EN × light/dark) |
| BM | [`tests/e2e/benchmark.real-ocr.spec.ts`](../../tests/e2e/benchmark.real-ocr.spec.ts) (Layer B real-OCR benchmark, 27 images) |
| RO | [`tests/e2e/real-ocr.spec.ts`](../../tests/e2e/real-ocr.spec.ts) (Dev real-OCR smoke) |
| RS | [`src/domain/slip/realSlips.test.ts`](../../src/domain/slip/realSlips.test.ts) + [`tests/fixtures/real-slips/`](../../tests/fixtures/real-slips/README.md) (OMX-042 Layer C, 16 redacted real-slip OCR texts — report + ratchet) |
| G | [`src/domain/slip/qaGolden.test.ts`](../../src/domain/slip/qaGolden.test.ts) + [`__fixtures__/qaGolden.ts`](../../src/domain/slip/__fixtures__/qaGolden.ts) (QA Layer A, 35 fixtures) |
| P | `src/domain/slip/{parseSlip,amount,slipDate,typeAndCategory}.test.ts` (Dev parser unit) |
| D | [`src/domain/domain.test.ts`](../../src/domain/domain.test.ts) (money, date, csv, schema, duplicates, file checks) |
| S | `src/services/storage.test.ts`, `src/store/{appStore,queueStore}.test.ts` |
| M | Manual/exploratory Playwright script on `vite preview` (ad-hoc, run 2026-11-13; ไม่ commit) |

---

## E1 — Slip Import

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-001 | OMX-001 | Upload หลายรูปผ่าน picker → เข้าคิวและเริ่ม OCR | App เปิดที่ `#/add` | เลือก 2 รูป PNG (`slip-food`, `slip-bill`) | ทั้ง 2 รายการเข้า queue, progress แสดง, ปุ่ม "ตรวจรายการ (2)" | P1 | e2e | A "upload → OCR → review → save" | Pass | 2026-11-13 |
| TC-002 | OMX-001 | ตรวจชนิดไฟล์จาก signature ไม่ใช่นามสกุล | — | อัปโหลดไฟล์ `.png` ที่ข้างในเป็น GIF / text | ถูก skip ว่าไม่ใช่ชนิดที่รองรับ | P1 | e2e | Q TC-002/003/004/006 | Pass | 2026-11-13 |
| TC-003 | OMX-001 | ไฟล์ 0 byte | — | อัปโหลดไฟล์ว่าง | ถูก skip | P2 | e2e | Q TC-002/003/004/006 | Pass | 2026-11-13 |
| TC-004 | OMX-001 | Boundary 10 MiB (= ผ่าน, +1 byte = skip) | — | อัปโหลด PNG ขนาด 10,485,760 และ 10,485,761 bytes | ไฟล์แรกเข้าคิว ไฟล์สองถูก skip | P1 | e2e | Q TC-002/003/004/006 | Pass | 2026-11-13 |
| TC-005 | OMX-001 | Queue limit 20 | — | อัปโหลด 21 รูป | รับ 20, รูปที่ 21 ถูก skip และแจ้ง | P1 | e2e | Q TC-005 | Pass | 2026-11-13 |
| TC-006 | OMX-001 | สรุปไฟล์ที่ข้ามเป็นข้อความเดียว | — | อัปโหลดไฟล์ผิดหลายแบบพร้อมกัน | แสดง summary message เดียว (ไม่ใช่ toast หลายอัน) | P2 | e2e | Q TC-002/003/004/006 | Pass | 2026-11-13 |
| TC-007 | OMX-001, 011 | รูปซ้ำใน batch เดียวกัน | — | อัปโหลดรูปเดียวกัน 2 ครั้งใน batch | รูปที่สองถูก skip + summary | P2 | e2e | A "duplicate image in same batch" | Pass | 2026-11-13 |
| TC-008 | OMX-001 | Native picker/กล้องบนมือถือจริง (AC5) | Android Chrome / iOS Safari | เปิด picker จากมือถือ เลือกจาก gallery/กล้อง | เลือกได้หลายรูป, accept image types | P2 | manual | — | Blocked (DEV — ต้องมีมือถือจริง Android Chrome/iOS Safari; B3 ปิดแล้ว URL Pages live → OMX-043) · **หลักฐานบางส่วน 2026-12-14:** ผู้ใช้อัปโหลด 5 สลิปพร้อมกันบน Samsung S25 Ultra (Android, live ก่อน PR #3) สำเร็จ — multi-select ใช้ได้ (FB-016) · iOS Safari / กล้อง ยังไม่ได้ทดสอบ | 2026-12-14 |
| TC-010 | OMX-002 | Drag & drop รูปลง dropzone | `#/add` desktop | Drop 1 PNG + 1 .txt | PNG เข้าคิว, .txt ถูก skip | P2 | manual | M (DataTransfer drop) | Pass | 2026-11-13 |
| TC-013 | OMX-004 | Google Photos "not configured" | ไม่มี `VITE_GOOGLE_CLIENT_ID` | เปิด `#/add` | ปุ่ม disabled + ข้อความ "ยังไม่ได้ตั้งค่า Google Photos — ใช้การอัปโหลดแทน" | P1 | e2e | A "Google Photos shows not configured" | **Obsolete** (OMX-065, ถอด Google Photos) · *เดิม:* Pass | 2026-11-13 |
| TC-014 | OMX-003a/b | Google Photos flow ผ่าน stub wrapper: consent → picker → download → queue | stub wrapper | กดนำเข้า → เลือกรูป | รูปที่เลือกเข้าคิวและ OCR | P1 | e2e | A "Google Photos import via stubbed wrapper" | **Obsolete** (OMX-065, ถอด Google Photos) · *เดิม:* Pass | 2026-11-13 |
| TC-015 | OMX-003a | Real Google OAuth + Picker (Testing mode) | Client ID + test user | Sign-in → เลือกรูปจริง | Picker เปิด, scope ขั้นต่ำ | P1 | manual | — | **Obsolete** (OMX-065, ถอด Google Photos) · *เดิม:* Blocked (B2 — ยังไม่ยืนยัน `VITE_GOOGLE_CLIENT_ID` + Picker API + test users; รอ B3 สำหรับ origin Pages; ทดสอบผ่าน localhost:4173 ได้ทันทีเมื่อได้ Client ID) | 2026-11-23 |
| TC-016 | OMX-003b | Download failure ของรูปจาก Google → แจ้งเป็นรายรูป + Retry | Client ID | ทำให้ download ล้ม | แสดง Failed + Retry (K1: ตอนนี้นับรวม) | P2 | manual | — | **Obsolete** (OMX-065, ถอด Google Photos) · *เดิม:* Blocked (B2) — คาดว่าเมื่อปลด B2 จะ Fail ตาม K1 จนกว่า OMX-041 (per-item Retry) เสร็จ | 2026-11-23 |
| TC-017 | OMX-004 | Auth error / user cancel consent | Client ID | Cancel ที่ consent | ข้อความ error ที่เข้าใจได้, กลับสู่สถานะเดิม | P1 | manual | — | **Obsolete** (OMX-065, ถอด Google Photos) · *เดิม:* Blocked (B2 — เหมือน TC-015) | 2026-11-23 |

## E2 — OCR & Smart Extraction

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-025 | OMX-005 | Real Tesseract โหลด worker/core/`tha`+`eng` จาก origin ตัวเอง | built app | อัปโหลดสลิปสังเคราะห์ด้วย real OCR | อ่านยอด 245.00 ได้, request ทั้งหมดเป็น same-origin | P1 | e2e | RO | Pass | 2026-11-13 |
| TC-026 | OMX-005 | Progress ต่อรายการ + สถานะ อ่านไม่สำเร็จ | fake OCR | อัปโหลด `corrupt-slip.png` + สลิปปกติ | รายการเสียแสดง "อ่านไม่สำเร็จ" + Retry/Remove, อื่นทำต่อ | P1 | e2e | A, screens capture | Pass | 2026-11-13 |
| TC-027 | OMX-005, 029 | Downscale รูป long edge > 2000px | — | unit: computeDownscale | target 2000px | P2 | unit | D "computes downscale target" | Pass | 2026-11-13 |
| TC-028 | OMX-005 | ประสิทธิภาพ real OCR บน 27 รูป | real OCR, sandbox CPU | BM | ~1.4 s/รูป (sandbox) | P2 | e2e | BM | Pass | 2026-11-13 |
| TC-031 | OMX-006 | Transfer สำเร็จ → Expense | — | parse สลิป "โอนเงินสำเร็จ" | type = expense | P1 | unit | P, G | Pass | 2026-11-13 |
| TC-032 | OMX-006 | "ได้รับเงินโอน" / "Money received" → Income | — | parse b07 / b15 | type = income, category = other_income | P1 | unit + e2e | G `qa-received-income`, BM b07/b15 | Pass | 2026-11-13 |
| TC-033 | OMX-006 | **Keyword conflict:** สลิปเงินเดือนที่มี "โอนเงินสำเร็จ เข้าบัญชี" | — | parse `qa-salary-vs-transfer-conflict` | income / salary (salary strong keyword ชนะ) | P1 | unit | G | Pass | 2026-11-13 |
| TC-034 | OMX-006 | **Keyword conflict:** สลิปโอนที่ memo มีคำว่า "ค่าแรง/เงินเดือน" | — | parse `qa-transfer-memo-mentions-salary` | expense / transfer (memo ไม่ทำให้เป็น salary) | P1 | unit | G | Pass | 2026-11-13 |
| TC-035 | OMX-006 | Salary slip มีคำว่า "โบนัส" | — | BM b13, d24 | income / salary (ไม่ใช่ other_income) | P2 | e2e | BM | Pass | 2026-11-13 |
| TC-036 | OMX-006 | Received slip ที่หน้าตาเหมือนสลิปผู้โอน (K6 / AC8 limitation) | — | BM b08 | type = expense (documented limitation → OMX-039) | P2 | e2e | BM, G `rec-b08` | Pass (as designed) | 2026-11-13 |
| TC-037 | OMX-006 | Type ไม่ชัด → แสดง "ไม่แน่ใจว่าเป็นรายรับหรือรายจ่าย" | fake `slip-noamount` | เปิด Review | Low confidence + hint | P2 | manual | M | Pass | 2026-11-13 |
| TC-040 | OMX-007 | ยอดจาก label "จำนวนเงิน/ยอดชำระ/Amount" | — | P/G/BM | amount ถูกต้อง (integer satang) | P1 | unit + e2e | P, G, BM | Pass | 2026-11-13 |
| TC-041 | OMX-007 | Salary ใช้ net ไม่ใช่ gross | — | b10/b11/b13/b14 | net (46,200.00 / 49,350.75 / 31,069.50 / 38,125.00) | P1 | unit + e2e | G, BM | Pass | 2026-11-13 |
| TC-042 | OMX-007 | ไม่เอา balance / fee / เลขอ้างอิง 10 หลัก | — | `qa-balance-and-fee-excluded`, b02, b05 | amount = ยอดรายการจริง | P1 | unit + e2e | G, BM | Pass | 2026-11-13 |
| TC-043 | OMX-007 | Satang rounding: `1,250.50`, `0.10 + 0.20` | — | parse / dashboard | 125050 satang; total 0.30 (ไม่มี float error) | P1 | unit + e2e | P, Q TC-101 | Pass | 2026-11-13 |
| TC-044 | OMX-007 | เลขไทยใน text สะอาด | — | `qa-thai-digits-amount` | อ่านเป็นเลขอารบิกถูก | P2 | unit | G | Pass | 2026-11-13 |
| TC-045 | OMX-007 | เลขไทยบนรูปจริง (real OCR) | — | BM b16 | 352.50 | P3 | e2e | BM | **Fail → BUG-007 (Low)** | 2026-11-13 |
| TC-046 | OMX-007 | ไม่พบยอด → field ว่าง + "ไม่พบยอดเงินในสลิป" | fake `slip-noamount` | Review | amount ว่าง, ต้องกรอกก่อน save | P1 | manual + e2e | M, A | Pass | 2026-11-13 |
| TC-050 | OMX-008 | วันที่ไทย `13 พ.ย. 69`, `13 พ.ย. 2569`, `13 พฤศจิกายน 2569` | — | P | 2026-11-13 (BE → CE) | P1 | unit | P | Pass | 2026-11-13 |
| TC-051 | OMX-008 | **dd/mm ไม่ใช่ mm/dd**: `01/11/2569`, `06/11/2569` | — | `qa-ddmm-not-mmdd`, BM b06/b17 | 1 พ.ย. / 6 พ.ย. 2026 | P1 | unit + e2e | G, BM | Pass | 2026-11-13 |
| TC-052 | OMX-008 | **BE vs CE**: `02/11/2026` (CE), `11/11/2569` (BE) | — | BM b18, b04 | 2026-11-02 / 2026-11-11 | P1 | unit + e2e | P, BM | Pass | 2026-11-13 |
| TC-053 | OMX-008 | EN date `10 Nov 2026` | — | BM b03 | 2026-11-10 | P1 | e2e | BM | Pass | 2026-11-13 |
| TC-054 | OMX-008 | **Thai OCR quirk**: เดือน "พุย." / "พ.ุย." (จุดถูกอ่านเป็นสระ ุ) | — | `qa-ocr-month-*`, `rec-*` | อ่านเป็น พ.ย. | P1 | unit + e2e | G, BM | Pass (after BUG-001 fix) | 2026-11-13 |
| TC-055 | OMX-008 | Thai OCR quirk: สระ "ำ" แตกเป็น "ํา" (`จํานวนเงิน`, `สําเร็จ`) | — | `rec-*` fixtures | label ยังถูก match, amount/type ถูก | P1 | unit | G `rec-b01..b12` | Pass | 2026-11-13 |
| TC-056 | OMX-008 | วันที่เป็นไปไม่ได้ `31/11/2569`; leap `29 ก.พ. 2567` | — | G | reject / 2024-02-29 | P1 | unit | G `qa-impossible-date-31-11`, `qa-leap-day-2567` | Pass | 2026-11-13 |
| TC-057 | OMX-008 | วันที่อนาคต / เก่ากว่า 5 ปี → fallback วันนี้ + hint | — | G; BM b14 (สิ้นงวด 30 พ.ย. > today) | today (Asia/Bangkok) + highlight | P1 | unit + e2e | G `qa-future-date-falls-back`, `qa-older-than-5y-falls-back`, BM b14 | Pass | 2026-11-13 |
| TC-058 | OMX-008 | Salary: pay-date label ก่อน, ไม่มี → วันสุดท้ายของงวด | — | b10 (25/10/2569), b11 (October 2026) | 2026-10-25 / 2026-10-31 | P1 | unit + e2e | G, BM | Pass | 2026-11-13 |
| TC-059 | OMX-008 | **Month boundary + timezone**: `31/10/2569 23:59` บนเครื่อง TZ America/Los_Angeles | TZ LA | import + save | อยู่เดือนตุลาคม 2026 | P1 | e2e | Q TC-059 | Pass | 2026-11-13 |
| TC-060 | OMX-008 | เวลา `14:35`, ไม่มีเวลา → ว่าง (ไม่ใช่ 00:00) | — | P, BM salary rows | time ถูก / null | P1 | unit + e2e | P, BM | Pass | 2026-11-13 |
| TC-061 | OMX-009 | ดึง payee / bank / ref / memo | fake `slip-transfer` | Review | Payee "น.ส. สมใจ ใจดี", ref, bank แสดง | P2 | unit + manual | P, M | Pass | 2026-11-13 |
| TC-062 | OMX-009 | บริษัทไม่ถูกจัดเป็นบุคคล | — | `qa-company-never-person`, b09 | category ≠ transfer (housing) | P2 | unit + e2e | G, BM | Pass | 2026-11-13 |
| TC-065 | OMX-010 | **Grab vs GrabFood** (longest match wins) | — | `qa-grab-ride-not-food`, `qa-grab-food-spaced`, b02/b03 | Grab = transport, GrabFood / "Grab Food" = food | P1 | unit + e2e | G, BM | Pass | 2026-11-13 |
| TC-066 | OMX-010 | Café Amazon (สาขา PTT) ชนะ PTT | — | `qa-cafe-amazon-beats-ptt`, b04 | food | P1 | unit + e2e | G, BM | Pass | 2026-11-13 |
| TC-067 | OMX-010 | Bills / Housing / Shopping / Entertainment keyword | — | b05, b06, b09, b16, b17, b18 | bills/bills/housing/bills/shopping/entertainment | P1 | e2e | BM | Pass | 2026-11-13 |
| TC-068 | OMX-010 | โอนให้บุคคล (คำนำหน้า นาย/น.ส./MR.) → transfer | — | b01, d15 | transfer | P1 | e2e | BM | Pass | 2026-11-13 |
| TC-069 | OMX-010 | โอนให้บุคคลที่ OCR มี noise หน้าคำนำหน้า ("แนายข") | — | b08, b12, `qa-ocr-prefix-noise-nai` + guards "นาขวัญ ฟาร์มสุข", "สวนนายเฒ่า" | transfer (และไม่ false-positive) | P2 | unit + e2e | G, P, BM | Pass (after BUG-006 fix, re-test) | 2026-11-13 |
| TC-070 | OMX-010 | Category accuracy gates | — | Layer A / Layer B | A: type/amount ≥ 95%; B: category ≥ 60% | P1 | unit + e2e | G, BM | Pass (A 100/100, B category 100%) | 2026-11-13 |
| TC-073 | OMX-011 | Import slip ที่บันทึกแล้ว → "อาจซ้ำ" + unchecked | saved slip | import รูปเดิม | flagged Duplicate, ไม่ถูกเลือก | P2 | e2e | A "re-importing a saved slip" | Pass | 2026-11-13 |
| TC-074 | OMX-011 | Possible duplicate โดย ref / amount+date+time±1+payee | — | unit | flagged possible | P2 | unit | D duplicates | Pass | 2026-11-13 |

## E3 — Review & Manual Entry

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-076 | OMX-012a | Review → แก้ → save → ไป dashboard พร้อมยอด | fake OCR | upload → review → save | รายการบันทึก, dashboard อัปเดต | P1 | e2e | A "upload → OCR → review → save" | Pass | 2026-11-13 |
| TC-077 | OMX-012a | Validation: ไม่มี amount/category → save ไม่ได้ + ข้อความ | `slip-noamount` | Save | error ต่อ field, focus field แรก | P1 | e2e + manual | A, M | Pass | 2026-11-13 |
| TC-078 | OMX-012a | Save atomically (storage fail → ไม่มีรายการครึ่ง ๆ) | storage broken | Save | banner, memory ไม่เปลี่ยน | P1 | unit + e2e | S appStore rollback, A "failed storage write" | Pass | 2026-11-13 |
| TC-079 | OMX-012a | เปลี่ยน type → category ที่ไม่ valid ถูก reset | Expense/food | สลับเป็น Income | category = other_income | P1 | e2e | Q TC-079 | Pass | 2026-11-13 |
| TC-080 | OMX-012a | Discard รายการใน Review (confirm) | — | Discard | รายการออกจาก queue | P2 | e2e | A | Pass | 2026-11-13 |
| TC-081 | OMX-012a | queue → transaction mapping (hash, ref, confidence, raw text ตัด) | — | unit | fields ครบ | P1 | unit | S queueStore | Pass | 2026-11-13 |
| TC-083 | OMX-012b | OCR raw text เป็น plain text (XSS) | `slip-xss` | Review → เปิด OCR text | ไม่มี script ทำงาน | P1 | e2e | A "OCR text is rendered as plain text" | Pass | 2026-11-13 |
| TC-084 | OMX-012b | Flags: Low confidence / No date / Incomplete แสดงบน card | `slip-noamount` | Review | badge + hint ต่อ field | P1 | manual | M | Pass | 2026-11-13 |
| TC-085 | OMX-012b | Leave guard เมื่อมีรายการค้าง | 1 item in Review | คลิก Home | dialog "Unsaved items", Keep reviewing คงรายการ | P1 | e2e | Q TC-085 (desktop; mobile ไม่มี nav บน Review by design) | Pass | 2026-11-13 |
| TC-086 | OMX-012b | axe บน Review | — | axe scan | 0 critical/serious | P1 | e2e | A "axe: review screen" | Pass | 2026-11-13 |
| TC-088 | OMX-013 | **Double-click Save** สร้างรายการเดียว | form valid | dblclick Save | 1 transaction | P1 | e2e | Q TC-088 | Pass (after BUG-002 fix) | 2026-11-13 |
| TC-089 | OMX-013 | Amount: ทศนิยม > 2 ตำแหน่ง / เกินค่าสูงสุด / 0 | — | กรอก `1.234`, `100000000`, `0` | error ถูกต้อง | P1 | e2e | Q TC-089/090 | Pass | 2026-11-13 |
| TC-090 | OMX-013 | วันที่อนาคต → อนุญาตแต่เตือน (Q11) | — | เลือกวันพรุ่งนี้ | warning, save ได้ | P2 | e2e | Q TC-089/090 | Pass | 2026-11-13 |
| TC-091 | OMX-013 | Add / edit / delete + undo | — | ตาม flow | ข้อมูลถูกต้อง, undo คืนรายการ | P1 | e2e | A "add, edit and delete with undo" | Pass | 2026-11-13 |
| TC-092 | OMX-013, R2 | **Timezone "today"**: default date ของฟอร์มเมื่อเครื่องอยู่ Honolulu แต่ Bangkok เป็น 13 พ.ย. 01:30 | TZ Pacific/Honolulu | เปิดฟอร์ม | default = 2026-11-13 (Asia/Bangkok) | P1 | unit + manual | D "today in Bangkok regardless of device timezone", M | Pass | 2026-11-13 |

## E4 — Transaction Management

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-093 | OMX-014 | ยอด 1,000,000.00 ไม่ล้นที่ 360px | seed | `#/transactions` 360px | ไม่มี overflow | P2 | e2e | Q TC-093/103 | Pass | 2026-11-13 |
| TC-094 | OMX-014 | Group ตามวันที่ ใหม่สุดก่อน, ไม่มีเวลาอยู่ท้าย | seed | unit + ดูหน้า | ลำดับถูก, ยอดรวมต่อวัน | P1 | unit | D "groups by date newest first" | Pass | 2026-11-13 |
| TC-095 | OMX-015, 025 | Placeholder ช่องค้นหา EN อ่านได้ที่ 375px | EN, 375px | ดู `#/transactions` | placeholder ไม่ถูกตัด | P3 | manual | X screenshot | Pass (after BUG-008 fix, re-test) | 2026-11-13 |
| TC-096 | OMX-015 | Filter type/category + search (comma, regex chars) | seed | ค้นหา `1,385` / `(` | ผลถูก, ไม่ crash | P2 | unit + e2e | D, A "filters & search" | Pass | 2026-11-13 |
| TC-097 | OMX-015 | Filter คงอยู่เมื่อเปลี่ยนเดือน | filter active | เปลี่ยนเดือน | filter ยังอยู่ | P2 | e2e | Q TC-097 | Pass | 2026-11-13 |
| TC-098 | OMX-016 | แก้ไขแล้ว list/total อัปเดต | seed | edit amount | ยอดใหม่ | P1 | e2e | A | Pass | 2026-11-13 |
| TC-099 | OMX-016 | แก้วันที่ข้ามเดือน → ย้ายรายการ + ยอดทั้งสองเดือน | seed | edit date → ต.ค. | พ.ย. ลด, ต.ค. เพิ่ม | P1 | e2e | Q TC-099 | Pass | 2026-11-13 |

## E5 — Dashboard & Insights

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-100 | OMX-017 | Month selector: next disabled ที่เดือนปัจจุบัน, ม.ค. 2570 → ธ.ค. 2569, "เดือนนี้" | — | คลิก prev/next | ตามที่คาด | P1 | e2e | Q TC-100 | Pass | 2026-11-13 |
| TC-101 | OMX-018 | **Satang**: 0.10 + 0.20 = 0.30; balance 0 → 0.00 | seed | dashboard | ยอดถูกต้อง | P1 | e2e | Q TC-101 | Pass | 2026-11-13 |
| TC-102 | OMX-018 | Summary income/expense/balance ของเดือน | seed | dashboard | 46,200.00 / 16,536.00 / 29,664.00 | P1 | unit + manual | D "summarizes a month", X | Pass | 2026-11-13 |
| TC-103 | OMX-018 | Totals 99,999,999.99 ไม่ล้นที่ 360px | seed | dashboard 360px | ไม่มี overflow | P2 | e2e | Q TC-093/103 | Pass | 2026-11-13 |
| TC-104 | OMX-019 | Category breakdown % + เรียงมากไปน้อย | seed | dashboard | Housing 51.4%, Food 26.0%, … | P2 | unit + manual | D, M | Pass | 2026-11-13 |
| TC-105 | OMX-019 | แตะหมวด → Transactions กรองตามหมวด | seed | คลิก "Food & Drink" | `#/transactions` filter Food, 3 results, −4,305.00 | P2 | manual | M | Pass | 2026-11-13 |
| TC-106 | OMX-019/020 | "ดูเป็นตาราง" สำหรับกราฟ (a11y alternative) | seed | กด View as table | แสดง `<table>` | P2 | manual | M | Pass | 2026-11-13 |
| TC-107 | OMX-020 | Trend 6 เดือน, เดือนว่าง = 0 | seed | unit + ดูกราฟ | 6 แท่งคู่, label เดือน | P2 | unit + manual | D "trend has zeros", X | Pass | 2026-11-13 |

## E6 — Data & Persistence

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-108 | OMX-021 | Persist across reload + deep link | data saved | reload `#/transactions` | ข้อมูลยังอยู่ | P1 | e2e | A "data persists across reload" | Pass | 2026-11-13 |
| TC-109 | OMX-021 | localStorage ใช้ไม่ได้ → memory mode + banner | storage unavailable | เปิด app | render ได้ + banner | P1 | e2e | Q TC-109 | Pass | 2026-11-13 |
| TC-110 | OMX-021 | **Multi-tab**: save ใน tab A ไม่ถูก tab B เขียนทับ | 2 tabs | save A แล้ว save B | มีทั้งสองรายการ | P1 | e2e | Q TC-110 | Pass | 2026-11-13 |
| TC-115 | OMX-021 | Corrupt storage → recovery banner + backup `omx.v1.corrupt.*` | corrupt JSON | เปิด app | banner, backup key | P1 | unit + e2e | S, A "corrupt storage" | Pass | 2026-11-13 |
| TC-111 | OMX-022 | JSON export ชื่อไฟล์ใช้วันที่ Bangkok | — | Export JSON | `omnitrix-money-backup-YYYYMMDD.json` (Bangkok) | P2 | e2e | Q TC-111 | Pass | 2026-11-13 |
| TC-112 | OMX-022 | Import backup ซ้ำ (Merge) → "นำเข้า 0" | backup | import 2 ครั้ง | ครั้งที่ 2 = 0 | P2 | e2e | Q TC-112/113 | Pass | 2026-11-13 |
| TC-113 | OMX-022, 031 | Import non-JSON / schema ผิด → reject (zod) | — | import ไฟล์ผิด | error ชัดเจน, ข้อมูลเดิมไม่เปลี่ยน | P1 | unit + e2e | D schema, Q TC-112/113 | Pass | 2026-11-13 |
| TC-114 | OMX-023 | CSV: category เป็นชื่อตามภาษา UI | TH UI | Export CSV | `อาหารและเครื่องดื่ม` | P2 | e2e | Q TC-114 | Pass (after BUG-004 fix) | 2026-11-13 |
| TC-116 | OMX-023 | CSV: BOM, header, RFC 4180 escape | — | Export | BOM + `date,time,type,category,amount,payee,note,source` | P2 | unit + e2e | D csv, A "CSV export" | Pass | 2026-11-13 |
| TC-117 | OMX-023 | **CSV formula injection** (`=`, `+`, `-`, `@`) | payee `@evil`, `=1+1` | Export | prefixed `'` | P1 | unit + e2e | D, A "CSV export escapes formulas" | Pass | 2026-11-13 |
| TC-118 | OMX-023 | เปิด CSV ใน Excel / Google Sheets ภาษาไทยถูก (AC5) | — | เปิดไฟล์ | ไทยไม่เพี้ยน | P3 | manual | D "writes BOM, header and rows", A "CSV export escapes formulas and has BOM" | Partial: UTF-8 BOM Pass (`src/domain/csv.ts` prepend U+FEFF; e2e อ่านไฟล์ที่ download จริงแล้ว byte แรก = 0xFEFF, Blob `text/csv;charset=utf-8`; ผ่านใน CI run `43827185503`) · เปิดใน Excel/Google Sheets จริง Blocked (DEV — ไม่มี Excel ใน sandbox) | 2026-11-23 |

## E7 — Platform, i18n & UX Quality

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-119 | OMX-024 | สลับภาษาทันที + persist + `<html lang>` | — | สลับ TH↔EN, reload | ข้อความเปลี่ยน, lang attr ถูก | P1 | e2e | A "language switch" | Pass | 2026-11-13 |
| TC-121 | OMX-024 | TH/EN key parity, ไม่มี raw key | — | `npm run i18n:check` + X | 345 keys parity; ไม่มี raw key ทุกหน้า | P1 | unit + e2e | `scripts/check-i18n-keys.mjs`, X | Pass | 2026-11-13 |
| TC-122 | OMX-024 | EN UI ไม่มีข้อความไทยหลงเหลือ (ยกเว้น "ไทย" ในปุ่มภาษา) | EN | X ทุกหน้า | ไม่มี | P2 | e2e | X | Pass | 2026-11-13 |
| TC-120 | OMX-025 | ไม่มี horizontal scroll ที่ **320px** | 320×640 | `#/transactions`, `#/transactions/new` | scrollWidth ≤ 320 | P2 | e2e | Q TC-120 | Pass (after BUG-003 fix, re-test) | 2026-11-13 |
| TC-124 | OMX-025 | ไม่มี horizontal scroll ที่ 375 / 1280 ทุกหน้า (TH/EN, light/dark) | — | X matrix | ผ่านทุกหน้า | P1 | e2e | X | Pass | 2026-11-13 |
| TC-125 | OMX-025 | Bottom nav (mobile) / side nav (≥1024) + Add action sheet | — | ดู 375 / 1280 | ลำดับ Home·Transactions·Add·Settings, sheet 3 ตัวเลือก | P1 | e2e + manual | screens, X, M | Pass | 2026-11-13 |
| TC-126 | OMX-025 | HashRouter deep link ทุกหน้า | — | เปิด URL ตรง | โหลดได้ ไม่ 404 | P1 | e2e + manual | A, X, live check | **Pass (local + Pages)** — live: `#/transactions`, `#/transactions/new`, `#/settings` โหลดได้และ `<title>` ถูก · route ไม่รู้จัก `#/dashboard` → redirect Home (ตรวจด้วยเบราว์เซอร์จริงโดย orchestrator) | 2026-11-23 |
| TC-127 | OMX-025 | Font self-hosted, ไม่มี request Google Fonts | — | network allowlist | same-origin only | P1 | e2e | A "network allowlist" | Pass | 2026-11-13 |
| TC-128 | OMX-026 | Empty state first-use (Dashboard, Transactions) | no data | เปิดหน้า | "เริ่มจากสลิปแรก" + Upload / Add manually | P1 | manual | M | Pass | 2026-11-13 |
| TC-129 | OMX-026 | ErrorBoundary แสดงหน้า error แทนจอขาว | — | component test | fallback UI | P1 | component | `src/app/ErrorBoundary.test.tsx` | Pass | 2026-11-13 |
| TC-130 | OMX-026 | Dark mode (`prefers-color-scheme: dark`) ทุกหน้า | dark | X matrix | พื้นหลังเข้ม, อ่านได้ | P2 | e2e | X, screens "dark EN" | Pass | 2026-11-13 |
| TC-131 | OMX-027 | axe 0 critical/serious บน 6 หน้าหลัก | — | axe | 0 | P1 | e2e | A accessibility | Pass | 2026-11-13 |
| TC-132 | OMX-027 | Touch target ปุ่ม TH/EN ≥ 44×44 | — | วัด box + hit area | ≥ 44 | P2 | e2e | Q TC-132 | Pass (after BUG-005 fix) | 2026-11-13 |
| TC-133 | OMX-027 | Skip link + focus ไป heading เมื่อเปลี่ยน route; Esc ปิด sheet แล้ว focus กลับ | — | keyboard | ตามที่คาด | P1 | e2e + manual | A "skip link and focus", M | Pass | 2026-11-13 |
| TC-134 | OMX-027 | `prefers-reduced-motion` ปิด animation | reduce | ดู transition | 0s | P2 | manual | M | Pass | 2026-11-13 |
| TC-135 | OMX-027 | Screen reader (NVDA/VoiceOver/TalkBack), Lighthouse a11y ≥ 90, 200% zoom | อุปกรณ์จริง / Pages | ตาม AC3/AC5/AC6 | ใช้งานได้ | P1 | manual | — | Blocked (DEV — screen reader จริง + 200% zoom บนอุปกรณ์ยังไม่ได้ทำ → OMX-043) · **Lighthouse a11y บน Pages ✅ 2026-12-15:** post-deploy run `49238028553` (mobile ×3, Lighthouse 13.6.0) median a11y **100** ทั้ง `/` และ `#/add` (≥ 90 ✓, `lhci assert` ผ่าน) · *เดิม local interim 100/100/100* | 2026-12-15 |
| TC-136 | OMX-028 | Production build + bundle budget | — | `npm run build && npm run size:check` | สำเร็จ; initial JS 170 KB gz ≤ 300 | P1 | e2e (CI step) | `scripts/check-bundle-size.mjs` | Pass | 2026-11-13 |
| TC-137 | OMX-028 | Deploy GitHub Pages ผ่าน Actions + post-deploy smoke | push access | push `main` | URL ใช้งานได้ | P1 | manual | `.github/workflows/deploy.yml`, live check | **Pass** — run `45208481550` (commit `6ebe779`) ทุก job ✓: Secret scan · Lint·typecheck·unit · Build ×2 · E2E · Build for Pages · Deploy · `https://jaijimjim.github.io/spendy-project/` HTTP 200, title "Home · Spendy Money" · asset ทั้งหมด (JS, CSS, IBM Plex Sans Thai, Tesseract worker/core + `tha` 896,631 B / `eng` 2,952,873 B) มาจาก origin เดียว, ไม่มี third-party request · CSP meta อยู่ · console: ไม่มี error ของแอป (404 ที่เห็นมาจาก HEAD probe ผิด path ของผู้ตรวจเอง) · *ยังไม่ได้:* e2e บน Pages (→ OMX-048 AC1), OCR จริงบน live · **AC1 (failing gate blocks deploy) → TC-184 Pass** | 2026-11-23 |
| TC-138 | OMX-028 | CI (`ci.yml`) เขียวบน PR | push access | เปิด PR | ทุก job ผ่าน | P1 | manual | `.github/workflows/ci.yml` | **Pass (PR trigger ยืนยันแล้ว)** — PR #3 run `45223158558` (event `pull_request`, 2026-11-23): Secret scan ✓ · Lint·typecheck·unit ✓ · Build without/with-google ✓ · E2E (mobile + desktop + real-ocr รวม Layer B benchmark) ✓ 91 passed · PR #2 run `45220797909` (pull_request) ✓ เช่นกัน · *เดิม:* Pass on push run `43827185503` | 2026-11-23 |

## E8 — Non-functional

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-139 | OMX-029 | LCP ≤ 2.5 s (Lighthouse mobile, Pages) | Pages URL | Lighthouse × 3 | median ≤ 2.5 s | P2 | manual | — | **Pass (2026-12-15, Pages)** — post-deploy run `49238028553` job `lighthouse-live` (Lighthouse CI 0.16.1 / Lighthouse 13.6.0, mobile preset: simulated Slow 4G + CPU ×4, 3 runs/URL, build `2046e55`): `/` median LCP **0.76 s** (842 / 754 / 755 ms), perf 100 · `#/add` median LCP **0.76 s** (835 / 754 / 756 ms), perf 100 → ≤ 2.5 s ✓ (OMX-029 AC1, OMX-048 AC2) · ข้อกังวลเดิม (desktop ไม่ throttle 2,208 ms) ไม่เกิดกับ Lighthouse — ค่าเดิมเป็นการวัดครั้งเดียวรวม font/cold cache | 2026-12-15 |
| TC-141 | OMX-029 | OCR ≤ 15 s/รูปบน reference devices | อุปกรณ์จริง | 5 รูป 1080×2400 | median ≤ 15 s | P2 | manual | — | Blocked (DEV — ต้องมี reference device จริง; ยังไม่มีอุปกรณ์/ผลจากผู้ใช้) | 2026-11-23 |
| TC-142 | OMX-029 | 1,000 รายการ render ≤ 1 s | อุปกรณ์จริง | seed 1,000 | ≤ 1 s | P2 | manual | — | Not run (K4: ไม่มี virtualization) | — |
| TC-140 | OMX-030 | Delete all data ลบ `omx.v1` + `omx.v1.corrupt.*` + queue | data + backups | Settings → Delete all (default focus Cancel) | storage ว่าง | P1 | e2e | A "delete all data", Q TC-140 | Pass | 2026-11-13 |
| TC-143 | OMX-030 | Network allowlist: same-origin เท่านั้นระหว่าง slip flow | — | upload → OCR → save | 0 request ไป origin อื่น | P1 | e2e | A "network allowlist", RO | Pass | 2026-11-13 |
| TC-144 | OMX-030 | CSP meta อนุญาตเฉพาะ self | — | ตรวจ `dist/index.html` | ไม่มี origin ภายนอก (`connect-src 'self' blob: data:`) | P1 | manual + e2e | app.spec "CSP allows no Google origins" | **Pass** (ปรับเกณฑ์ตาม OMX-065) | 2026-12-30 |
| TC-145 | OMX-030 | ไม่เก็บรูปเต็ม (เฉพาะ derived fields + hash) | saved slip | ตรวจ localStorage | ไม่มี image data | P1 | unit + manual | S queueStore, M | Pass | 2026-11-13 |
| TC-146 | OMX-030 | Trust message + ลิงก์ Privacy บนหน้า Add (TH/EN) | — | เปิด `#/add` | "รูปของคุณไม่ถูกส่งออกจากเครื่อง" + ลิงก์ | P1 | manual | M, X screenshot | Pass | 2026-11-13 |
| TC-147 | OMX-031 | XSS ใน OCR text / payee / backup JSON ไม่ทำงาน | `slip-xss`, b12 | import + render | text only | P1 | e2e | A, BM b12 | Pass | 2026-11-13 |
| TC-148 | OMX-031 | ESLint `react/no-danger` = error; lint ผ่าน | — | `npm run lint` | 0 warnings | P2 | unit | eslint | Pass | 2026-11-13 |
| TC-149 | OMX-031 | gitleaks ใน CI; ไม่มี token ใน storage | — | CI / ตรวจ storage | 0 secret; storage keys = `omx.v1` เท่านั้น | P2 | manual | M (storage), CI job "Secret scan (gitleaks)", live check | **Pass** — gitleaks ✓ ใน run `45208481550` (หลัง repo เป็น public) และ `43827185503` · live: localStorage **ว่าง** ก่อนใช้งาน (ไม่มี token) · storage Pass (2026-11-13) | 2026-11-23 |

## Exploratory matrix & OCR benchmark

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-150 | 024–027 | Matrix TH light (375 + 1280, 5 routes) | seed | X | no overflow, no raw key, lang=th, no console error | P1 | e2e | X | Pass | 2026-11-13 |
| TC-151 | 024–027 | Matrix TH dark | seed | X | + dark bg | P2 | e2e | X | Pass | 2026-11-13 |
| TC-152 | 024–027 | Matrix EN light | seed | X | + ไม่มีไทยใน UI chrome | P1 | e2e | X | Pass | 2026-11-13 |
| TC-153 | 024–027 | Matrix EN dark | seed | X | ตามข้างต้น | P2 | e2e | X | Pass | 2026-11-13 |
| TC-160 | 006–010 | Layer A golden OCR-text (32 fixtures) | — | `npm test` | type/amount ≥ 95% | P1 | unit | G | Pass (35 fixtures: type/amount/date/category 100%) | 2026-11-13 |
| TC-161 | 006–010 | Layer B real-OCR benchmark (27 images: 18 base + 9 degraded) | built app | BM | type ≥ 90, amount ≥ 80, category ≥ 60 | P1 | e2e | BM | Pass (type 100 / amount 96.3 / category 100; date 100) | 2026-11-13 |
| TC-162 | 006–010 | Robustness: JPEG q35–55 low-res, blur, rotate 2°, dark theme | — | BM d13–d24 | ผลเท่ากับ base | P2 | e2e | BM | Pass (9/9 all fields) | 2026-11-13 |
| TC-163 | 006–010 | Real-world accuracy (Layer C / customer slips) | สลิปจริง | วัด accuracy | ตาม MVP metrics / gate ของ OMX-049 AC10 + 050a AC10c | P1 | unit (report + ratchet) + local raw | RS | **Pass (re-test 2026-12-15, PR #3 @ `2999f61`)** — n = 16 (redacted CI = raw local): type 16/16 · amount 15/16 (r14 = BUG-012) · ยอดผิดแบบเงียบ 0 · date 16/16 · time 16/16 · payee 12/16 (r08 ว่าง = ผ่าน, ผู้ใช้ยืนยัน) · ชื่อผู้โอนเป็น payee **0/16** · **category (หมวดที่มีในแอป, n = 14) 9/14 (64.3%) ≥ gate 9/14 ✅** (+r04 housing, +r12 shopping จาก memo ไม่มีป้ายของ make) · ✗ r06, r09 (BUG-018), r11 (BUG-017 — Medium + highlight แล้ว), r08 (OMX-039), r15 (re-OCR) · r10 `donation` / r14 `travel` → OMX-058 รายงานแยก · *เดิม 14 ธ.ค.:* Fail 7/14 · หลักฐาน live ก่อน PR #3 (FB-017, make 5 ใบ ยอดถูก 1/5) ยังรอรูปจากผู้ใช้ (UQ11) | 2026-12-15 |


## Sprint 2 — Real-slip parser fixes (PR #3) + OMX-028 AC1

> Code เพิ่ม: **RAW** = OCR ดิบของสลิปจริง (`ocr-raw.local.json`, git-ignored) → `parseSlip` → เทียบ `expected.local.json` ด้วย test ชั่วคราวใน `src/` ที่ลบทิ้งหลังรัน (ไม่ commit) · **C** = component test (`ReviewCard.test.tsx`) · **E320** = ad-hoc Playwright 320px TH/EN (system Chrome, ไม่ commit) · **LB** = `layerBRecorded.test.ts`

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-170 | OMX-051 AC1/AC4 | Layer A วัด payee (`expected.payee?` หลัง `normalizePayee`) | — | `qaGolden.test.ts` | fixture ที่มี payee ผ่าน, fixture เดิมไม่เปลี่ยน | P1 | unit | G | Pass — 10/10 fixture ที่ระบุ payee · type/amount/date/category ยัง 100% | 2026-11-23 |
| TC-171 | OMX-051 AC2/AC3 | Layer B payee exact % + CER (report only) + baseline | built app | BM + LB | `summary.payee` ใน benchmark, baseline ใน summary report §10 | P2 | e2e + unit | BM, LB | Pass — CI run `45223158558`: payee 17/27 (63.0%), CER 0.322 = baseline · type 100 / amount 96.3 / category 100 / date 100 ไม่เปลี่ยน | 2026-11-23 |
| TC-172 | OMX-049 AC1/AC3/AC10 | Payee ใต้ลูกศรบนสลิปจริง make / K PLUS / Krungthai | redacted + raw | RS + RAW | ≥ 12/16, ≥ 1 ต่อแอป, merchant 2 บรรทัด → `payeeExtra` | P1 | unit + local | RS, RAW, `arrowPayee.test.ts` | Pass — 12/16 ทั้ง redacted และ raw (make 7/9 · K PLUS 4/6 · KTB 1/1) · r08 ว่าง = ผ่านตาม AC10 (รอ PO) | 2026-11-23 |
| TC-173 | OMX-049 AC2/AC4/AC5 | Noise (junk ลูกศร, mask เพี้ยน) · ไม่คืนชื่อผู้โอน · ไม่เดา · label layout ไม่เปลี่ยน | — | RS + RAW + unit + G | sender = payee 0/16, received/salary ว่าง, b01/b08/b12/d15 ยัง transfer | P1 | unit + local | RS, RAW, `arrowPayee.test.ts`, LB | Pass — **ชื่อเจ้าของบัญชีจริงไม่หลุดเป็น payee ใบใดเลย (raw 0/16)** · Layer B category 100% | 2026-11-23 |
| TC-174 | OMX-049 AC6 (D1) | Payee empty state: helper `review.noPayee` + Info icon + placeholder + `aria-describedby`; หายเมื่อพิมพ์; card "ไม่ระบุผู้รับ / No payee"; ไม่ block Save | expense ไม่มี payee | E320 TH/EN + C | ตาม AC6, ไม่มี horizontal scroll ที่ 320px | P1 | component + e2e (ad-hoc) | C, E320 | Pass — TH "ไม่พบชื่อผู้รับในสลิป — แตะเพื่อกรอก" / EN "No recipient found on the slip — tap to add" ผูก `aria-describedby=…-payee-msg` · พิมพ์แล้ว `aria-describedby` = null · `scrollWidth` 320 · (Low: ปุ่ม X ที่หัวการ์ดทับคำว่า "รายจ่าย" ที่ 320px → BUG-016) | 2026-11-23 |
| TC-175 | OMX-049 AC7 · 050a AC7 · 050b AC6 | Layer B template ภาพใหม่: arrow ×2 (base + degraded), restaurant bill "…FOOD" ×1, marketplace e-wallet ×1 | `generate.mjs` | BM | template ใหม่อยู่ใน `cases.json`/`expected.json`/images และ benchmark ผ่าน | P2 | e2e | BM | **Pass (re-test 2026-12-14)** — b19 (arrow บุคคล) + d25 (b19 degraded) payee ถูก `payeeSource = arrow` · b20 (บิลร้านอาหาร "TESTGRILL FOOD") → `food`, `payeeExtra` ถูก (payee ✗ เพราะ OCR "ไก่ข่าง" — ยอมรับ, AC ไม่บังคับ payee ของ b20) · b21 (Lazada wallet) → `shopping`, payee ถูก · ภาพเป็นสลิปสังเคราะห์ (ธนาคาร/ชื่อสมมติ) · benchmark 31 ภาพ: type 100 / amount 96.8 / category 100 / date 100 · payee 20/31 · `layerBRecorded.test.ts` gate รายใบ | 2026-12-14 |
| TC-176 | OMX-049 AC11 | สลิปจริงที่แก้แล้วเข้า `qaGolden.ts` เป็น `real-redacted-rNN` | — | G | ทุกใบที่ story นี้แก้ | P2 | unit | G | **Pass (re-test 2026-12-14)** — `real-redacted-r01…r16` ครบ 16 ใบ · QA เพิ่ม category ที่ผู้ใช้ยืนยัน (r04, r06, r07, r09, r11, r13) — r04/r06/r09/r11 เป็น `knownBug` (BUG-017/018), r14 `travel` ไม่ assert (ไม่มีในแอป) · Layer A n = 51: type 51/51, amount 50/51, date 51/51 | 2026-12-14 |
| TC-177 | OMX-050a AC1–AC5/AC10a-b | Merchant/biller > "จ่ายบิล" · weak tier `TX_PHRASES` · คำอาหารไทย + ก๋วยเตี๋ยว/ก๋วยเตียว/ลูกชิ้น · บิลจริงยัง bills | — | unit + RS + RAW | K PLUS จ่ายบิล 0/4 เป็น bills, r03 food, r10 other, "จ่ายบิล" เดี่ยว = bills Medium | P1 | unit + local | `categoryPrecedence.test.ts`, RS, RAW, LB | Pass — 0/4 bills · r03 food · r10 other · Layer B b05/b06/b16/b09/b17/b18 ไม่เปลี่ยน · BUG-006 guards ผ่าน | 2026-11-23 |
| TC-178 | OMX-050a AC6 (D2) | Category Medium (text/weak) → highlight + `review.checkField` + `CategoryPicker aria-describedby` | "จ่ายบิล" ไม่มี biller | E320 TH/EN + C | class `controlWarn`, describedby ชี้ข้อความ | P1 | component + e2e (ad-hoc) | C, E320 | Pass — `aria-describedby=…-cat-msg` = "ตรวจสอบช่องนี้" / "Check this field" · การ์ดนับเป็น needs review | 2026-11-23 |
| TC-179 | OMX-050b AC1–AC5 | Fuzzy Lazada/Shopee (fold) · ≥ 20 negatives 0 FP · "ชําระเจิน" → expense High · noise invariance | — | unit + LB | ตาม AC | P1 | unit | `fuzzyKeywords.test.ts`, LB | Pass — negatives 25 ตัว 0 FP · 27 Layer B texts ไม่มี fuzzy match · ShopeeFood/GrabFood/LINE MAN ยัง food | 2026-11-23 |
| TC-180 | OMX-050b AC8 + 050a AC10c | Rabbit/บางกอก สมาร์ทการ์ด/BTS/MRT → transport · bundle gate category ใบชัด ≥ 6/9 | — | RS + RAW | r05, r16 transport, ≥ 5 negatives, ใบชัด ≥ 6/9 | P1 | unit + local | `fuzzyKeywords.test.ts`, RS, RAW | **Pass (re-test 2026-12-15)** — r05/r16 transport ✅ (050b AC8) · bundle gate 050a AC10c **9/14 ≥ 9/14** (redacted + raw) — เกณฑ์พอดี ไม่มี margin · ได้จาก rule ทั่วไป (memo make + คำบริการ/เสื้อผ้า) ไม่ใช่ชื่อร้าน · *เดิม 14 ธ.ค.:* Fail 7/14 | 2026-12-15 |
| TC-181 | OMX-053 AC1–AC5 | ยอดเงิน make: junk ใต้ label, "บาท" OCR (`vn/um/vm/unm`), ไม่มียอดผิดแบบเงียบ | — | unit + RS + RAW + G | amount ≥ 15/16, wrong 0/16, r04 = 120000, r05 = 20000 | P1 | unit + local | `amount.test.ts`, RS, RAW, G | Pass — 15/16, wrong 0/16 (redacted + raw) · `qa-balance-and-fee-excluded` ผ่าน · Layer B 26/27 | 2026-11-23 |
| TC-182 | OMX-054 AC1–AC3 | "w.g." → พ.ย. เฉพาะรูปแบบเต็ม `dd w.g. 25xx hh:mm` | — | unit + RS + RAW | r08/r14/r15 = 2026-11-16/03/03, date 16/16, negatives ไม่เปลี่ยน | P2 | unit + local | `slipDate.test.ts`, RS, RAW | Pass — 16/16 · 4 negatives (free text, ไม่มีปี/เวลา, ปี ค.ศ.) · BUG-001 variants ยังผ่าน | 2026-11-23 |
| TC-183 | OMX-049/050a/050b AC9 · 053 AC5 | Privacy ของ PR #3 | — | `git diff --stat main...HEAD` + denylist ชื่อ/เลขจริง 60 token (เก็บนอก repo) + gitleaks | ไม่มีรูป/ชื่อจริงใน diff | P1 | manual + CI | — | Pass — ไม่มีไฟล์ `.png/.jpg/.heic` ใน diff · denylist 0 match · Secret scan ✓ · ไฟล์ temp ของ QA ลบแล้ว (`git status` สะอาด) | 2026-11-23 |
| TC-184 | OMX-028 AC1 | Failing test ต้องหยุด deploy (TC-138 แบบตั้งใจให้แดง) | draft PR #1 (closed, not merged) | `workflow_dispatch` `deploy.yml` บน `ci/omx-028-failing-proof` | ci แดง → Build for Pages / Deploy = skipped | P1 | manual | run `45218667703` | **Pass** — `ci / Lint·typecheck·unit` failure (test:coverage) · `ci / Secret scan` failure · Build ×2, E2E, **Build for Pages, Deploy = skipped** · PR #1 state closed, merged = false | 2026-11-23 |
| TC-185 | OMX-012a / 025 (BUG-016) | Review card ที่ 320/360/375px: ปุ่ม ย่อ/ขยาย ไม่ทับยอดเงิน/คำบอกประเภท | fake OCR, ยอด 100.00 และ 1,234,567.89 | ad-hoc Playwright TH/EN + `qa.spec.ts` BUG-016 | ปุ่ม ≥ 44px, ไม่ทับข้อความ, ไม่มีข้อมูลหาย | P3 | e2e | Q "BUG-016" | **Pass (overlap หาย) → BUG-019 (Low)** — ปุ่ม 44px ไม่ทับแล้ว แต่คำว่า "รายจ่าย/Expense" ถูก ellipsis จน **กว้าง 0px** ที่ 320px (TH ทุกยอด, EN ยอด 7 หลัก) และที่ 360/375px เมื่อยอด 7 หลัก · ยังสื่อประเภทด้วยเครื่องหมาย "−" สีแดง และไอคอนลูกศร · ข้อความยังอยู่ใน DOM (screen reader อ่านได้) | 2026-12-14 |
| TC-186 | OMX-048 AC1 | E2E ทุก journey ที่ไม่ใช่ Google บน Pages | deploy run `49237386459` ✓ (`main` @ `2046e55`) | `post-deploy.yml` job `e2e-live` (`E2E_BASE_URL`, mobile + desktop + real-ocr, `--grep-invert "Google Photos\|Layer B"`) | ทุก journey ผ่าน | P1 | e2e (CI) | `post-deploy.yml` | **Pass** — run `49238028553` (`workflow_run` อัตโนมัติ) job `151477549424`: **86 passed / 5 skipped** (skip = by design ตาม spec เดิม) / 0 failed · job `live-ready` ✓ (title Spendy Money, Tesseract worker + `tha`/`eng` ตอบ 200) | 2026-12-15 |
| TC-187 | OMX-048 AC2 · OMX-029 AC1 | Lighthouse mobile ×3 บน Pages: a11y ≥ 90 + บันทึก LCP | Pages URL | job `lighthouse-live` (`/`, `#/add`) | median a11y ≥ 90, LCP recorded | P1 | CI | `lighthouserc.json`, `scripts/lhci-summary.mjs` | **Pass** — `/`: LCP median 0.76 s (842/754/755 ms), a11y 100, perf 100 · `#/add`: LCP 0.76 s (835/754/756 ms), a11y 100, perf 100 · `lhci assert` ผ่าน (ดูจาก job log — artifact download ถูก proxy บล็อก) | 2026-12-15 |
| TC-188 | OMX-048 AC3 · OMX-030 AC1 | HAR upload → real OCR → save บน Pages (สลิปสังเคราะห์) | Pages URL | job `har-live` (`live-har.spec.ts`) | 0 request นอก origin · Tesseract จาก origin เรา · visit 2 ไม่โหลดซ้ำ | P1 | e2e (CI) | `tests/e2e/live-har.spec.ts` | **Pass** — 1 passed · summary: origin `https://jaijimjim.github.io`, 32 requests, `foreign: []` · visit 1 worker / core wasm.js / `tha` / `eng` = 200 จาก `/spendy-project/tesseract/…` · visit 2 `fromCache: true`, `transferBytes: 0` | 2026-12-15 |
| TC-189 | OMX-050a AC10c (re-test `857f356`) · BUG-015 | memo ไม่มีป้ายของ make by KBank (บรรทัดล่างหลังเลขอ้างอิง) — อ่านถูกและไม่หยิบขยะ | raw + redacted | RS + RAW + probe ชั่วคราว (ต่อท้าย r01 redacted ด้วยบรรทัดขยะ) | memo = ข้อความผู้ใช้เท่านั้น, ขยะการ์ตูน/QR/เลขอ้างอิง → null, payee ≠ ผู้โอน | P1 | unit + local | `categoryGeneric.test.ts`, RS, RAW | **Pass** — make 9 ใบ: memo ถูก **4/4** (r04 ล้างแอร์, r08, r12 ค่ากางเกง, r14 ตรง ground truth) · อีก 5 ใบ memo = null (**ขยะ 0/5**) · K PLUS/Krungthai ไม่ใช้ rule นี้ (ไม่มี "สแกนเพื่อตรวจสอบ") · ชื่อ/token จริงใน memo 0 · payee เป็นชื่อผู้โอน 0/16 · probe: ขยะคอลัมน์ขวา, ละติน (`Zh =a`), `[EE`, บล็อก QR, เลขอ้างอิง, ตัวเดียว, > 3 บรรทัด → null ✓ · *ข้อสังเกต:* บรรทัดขยะที่ดูเป็นคำไทย (`รกบไม้`) ในคอลัมน์ซ้ายหลังเลขอ้างอิงจะถูกอ่านเป็น memo — ไม่พบในสลิปจริง 9 ใบ, ผลแค่ note ที่ผู้ใช้แก้ได้ → เพิ่ม negative fixture ใน S3 (OMX-056) · disclaimer "หมายเหตุ:" ของ K PLUS r10 ยังถูกอ่านเป็น memo (เดิม, BUG-015) | 2026-12-15 |
| TC-190 | BUG-017 · OMX-050a AC6 | ชื่อห้าง (Central, Siam Paragon, The Mall, Robinson, ห้างสรรพสินค้า) → confidence Medium + highlight; keyword เจาะจงกว่ายังชนะ | — | unit + RS + RAW | r11 ไม่เป็น High เงียบ, Café Amazon ในห้าง = food High, Shopee/Uniqlo High | P2 | unit + local | `categoryGeneric.test.ts`, RS, RAW | **Pass (ส่วน "ผิดแบบเงียบ")** — r11 → `shopping` **Medium**, `field: payee`, `broad: true`, `categoryNeedsCheck = true` (raw = redacted) · negatives Airport Rail Link / แอร์พอร์ต / ซ่อมรถ / เสือ / ค่าแรงแม่บ้าน ไม่ match ✓ · qaGolden + Layer B category 100% ไม่เปลี่ยน · หมวด r11 ยังไม่ตรงที่ผู้ใช้ยืนยัน (`other`) → BUG-017 คงเปิด **Low** | 2026-12-15 |
| TC-191 | OMX-048 (test infra) | `npm run e2e` (ทุก project) ในเครื่องผ่าน | build local | `PW_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` | ทุก project ผ่าน หรือ skip เมื่อไม่ใช่ live | P3 | e2e (local) | `playwright.config.ts` project `live` | **Pass (re-test 2026-12-16, `feat/s3-dev-061-064`)** — OMX-064 AC2: project `live` มีเฉพาะเมื่อตั้ง `E2E_BASE_URL` (`--list` 0 / 1) · full local run 114 passed / 26 skipped (รอบแรก 1 flaky = BUG-025 ไม่เกี่ยว) · *เดิม 2026-12-15: Fail → BUG-021 —*  — mobile + desktop + real-ocr **94 passed / 6 skipped** ✓ (benchmark 31 ภาพ = CI) แต่ project `live` บน `vite preview` ล้ม 2 รอบติด: visit 2 โหลด `worker.min.js` + `tesseract-core-…wasm.js` ซ้ำ (200, ไม่ใช่ cache) — CI ใช้ `--project` 3 ตัวจึงไม่เจอ, บน Pages ผ่าน (TC-188) | 2026-12-16 |

---

## Sprint 3 — OMX-061 (reflow / BUG-019) + OMX-064 (Actions Node 24 / BUG-020, 021)

> Code เพิ่ม: **RF** = [`tests/e2e/reflow.spec.ts`](../../tests/e2e/reflow.spec.ts) (Dev, mobile project, 20 เคส) · **V** = QA visual check: Playwright + system Chrome บน `vite preview` (build ของ branch) เทียบ baseline `sprint-3` — ข้อมูลสังเคราะห์ (`ocr: 'fake'` + seed localStorage), **ไม่ใช้สลิปจริง**, script อยู่นอก repo · 200% = root `font-size: 200%` เหมือน RF

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-192 | OMX-061 AC1 · BUG-019 | Review card 320/360/375px ยอด 7 หลัก: คำ "รายจ่าย/Expense" มองเห็นครบ | fake OCR 1,234,567.89 | RF AC1 (12 เคส) + V 320/390/1280 × light/dark × TH/EN | คำบอกประเภทกว้างเต็มคำ, ไม่ล้น, ปุ่ม 44px ไม่ทับยอด | P2 | e2e + visual | RF | **Pass** — คำบอกประเภทขึ้นบรรทัดใต้ยอด (มือถือ), อยู่บรรทัดเดียวกับยอดที่ 1280 · ยอดตัดหลัง comma ที่ 320px ("−1,234,⏎567.89") ตามที่ Dev ออกแบบ · BUG-016 ไม่กลับมา | 2026-12-16 |
| TC-193 | OMX-061 AC2 (TH) | Text 200% ที่ 390px ไม่มี scroll แนวนอน ทุกหน้า — ภาษาไทย | seed 1,234,567.89 + payee ยาว | RF AC2 (6 เคส) + V/probe: Home, Transactions, ฟอร์ม, Add (+คิว 1 รูป), Settings, Review (ยุบ/ขยาย) | `scrollWidth` ≤ 390, layout viewport ไม่ขยาย | P2 | e2e + visual | RF | **Pass** — ทุก route = 390 (baseline `sprint-3`: Home 557, Add 554, Transactions 410) | 2026-12-16 |
| TC-194 | OMX-061 AC2 (EN) | Text 200% ที่ 390px ไม่มี scroll แนวนอน ทุกหน้า — ภาษาอังกฤษ | เหมือน TC-193, ภาษา EN | probe ทุก route + ภาพ | เหมือน TC-193 | P2 | visual | — (RF รันแค่ TH) | ~~Fail → BUG-023~~ → **Pass** (final QA 16 ธ.ค. ดึก @ `523cece` / `81c262b`: Add ระหว่างอ่านสลิป EN/TH 200% = 390 ✓ (`reflow.spec` AC2) · matrix 320/390 × TH/EN × 200% ทุก route ไม่มี h-scroll) · re-test ก่อนหน้า: — re-test 16 ธ.ค. ค่ำ @ `786d22e`: ทุก route = 390 ✓ (Settings, Transactions, nav ✓) · Add ระหว่างอ่านสลิป EN = **415** (การ์ด "Reading slips") · เดิม: — Settings 485 · Add (มีคิว) 417 · Transactions 392 · bottom nav "Settings" 393 ทุกหน้า · Home/ฟอร์ม = 390 | 2026-12-16 |
| TC-195 | OMX-061 AC3 | แถวรายการ wrap 2 บรรทัดแทน ellipsis กลางคำไทย | payee ไทยยาว | RF AC3 + V Transactions/Home 320/390/1280 | ชื่อ/บรรทัดรอง ≤ 2 บรรทัด ไม่ตัดกลางคำ, ยอดไม่ล้น | P2 | e2e + visual | RF | **Pass** — ชื่อยาว 2 บรรทัด (clamp + "…" หลังบรรทัด 2), ที่ 320px ยอดย้ายลงใต้ชื่อเมื่อไม่พอ · แถวสูงขึ้นเมื่อ wrap (ยอมรับได้, ไม่มีอะไรทับกัน) | 2026-12-16 |
| TC-196 | OMX-061 AC4 | Toast ไม่บังปุ่มหลัก: Add, Review (บันทึก 1 ใน 2), ฟอร์ม ("บันทึกและเพิ่มอีก") | fake OCR / seed | RF AC4 (Add 390) + V 320/390 × ปกติ/200% วัด bounding box | toast อยู่เหนือ footer, ไม่ซ้อนปุ่ม | P1 | e2e + visual | RF | **Pass** — Review 320: toast 632–709 / ปุ่ม 740+ · ฟอร์ม 320: toast 632–684 / ปุ่ม 684+ (baseline ซ้อน: toast 687 > ปุ่ม 684) · 200%: toast อยู่เหนือ footer ทุกกรณี · หมายเหตุ: e2e AC4 มีแค่ Add 390 — ยังไม่ครอบ 3 ความกว้างตามข้อความ AC4 | 2026-12-16 |
| TC-197 | OMX-061 (regression) | หน้าตาที่ขนาดตัวอักษรปกติไม่แย่ลง — Review / Transactions / Home | seed ยอด 7–8 หลัก | V 320/390/1280 × light/dark × TH/EN เทียบ `sprint-3` | ไม่ล้น, ไม่มีอะไรทับกัน, ตัวเลขไม่ถูกตัดกลาง | P2 | visual | — | ~~Fail → BUG-022~~ → **Pass** (re-test 16 ธ.ค. ค่ำ @ `786d22e` — ไทล์ตัดหลัง comma เท่านั้น 320–412 light/dark) · เดิม: — ไทล์รายรับ/รายจ่าย Home ตัดกลางตัวเลข (7 หลักที่ ≤ 360px, 8 หลักที่ ≤ 390px) · อื่น ๆ ✓: ไม่มี h-scroll ทุกภาพ, dark/light ไม่มีปัญหาสี, 1280 ไม่เปลี่ยน · ข้อสังเกต (มีอยู่ก่อนแล้ว): บรรทัดวันที่ใน Review card ที่ 320px ตัดเวลา "· 10:00" ออก | 2026-12-16 |
| TC-198 | OMX-064 AC1 · BUG-020 | ทุก action ใน `ci.yml`/`deploy.yml`/`post-deploy.yml` เป็นรุ่น Node 24 + pin SHA, run ไม่มี annotation Node 20 | branch pushed | `gh run view 49699995586` + `gh api …/check-runs/<id>/annotations` ทุก job · อ่าน `action.yml` ที่ SHA (gitleaks) | ทุก job ✓, ไม่มี annotation Node 20 | P2 | CI | `actions:check` | **Pass** — 5 job ✓ (Lint/unit, Secret scan, Build ×2, E2E 112 passed / 26 skipped) · annotations มีแค่ Playwright summary · gitleaks v3 `runs.using: node24` · 26 `uses:` pin SHA | 2026-12-16 |
| TC-199 | OMX-064 AC1 | `npm run actions:check` จับ tag ลอย / รุ่น Node 20 (negative test) | — | แก้ `ci.yml` ชั่วคราว 9 แบบแล้ว revert | exit 1 ทุกแบบที่ไม่ pin | P2 | manual | `scripts/check-actions-pinned.mjs` | **Pass** (re-test 16 ธ.ค. ค่ำ @ `786d22e`: BUG-024 แก้แล้ว — comment หลายคำ/flow mapping/`@main # x y` → exit 1) · เดิม: Pass (มีช่องโหว่ → BUG-024 Low) — `@v4`/`@v7`/quoted/CRLF/SHA v4 + `# v4.4.0`/action ไม่รู้จัก → exit 1 ✓ · comment หลายคำ และ flow mapping → ถูกข้าม (exit 0) · SHA ↔ comment ไม่ตรวจ (by design) | 2026-12-16 |
| TC-200 | OMX-064 AC1 | Breaking changes ของรุ่นใหม่ + permissions + gitleaks license | — | อ่าน release notes upload-artifact v5–v7, download-artifact v5–v8, README gitleaks ที่ `e0c47f4` · diff `permissions:` | ไม่มีผลกับ workflow ที่ใช้, permissions ไม่กว้างขึ้น, ไม่ต้องใช้ secret ใหม่ | P2 | manual | — | **Pass** — upload v7: `archive` default true (zip เหมือนเดิม) · download v8: `digest-mismatch: error` + ไม่ unzip ไฟล์ที่ไม่ใช่ zip — เราใช้ by name + zip → OK (E2E job โหลด `dist` ได้) · permissions ไม่เปลี่ยน (ci/post-deploy `contents: read`, deploy `pages`/`id-token: write` เดิม) · gitleaks v3 = v2 + Node 24 ("no changes to inputs, outputs, or behavior"), `GITLEAKS_LICENSE` จำเป็นเฉพาะ org — repo user ไม่ต้อง (log: "individual user. No license key is required") | 2026-12-16 |
| TC-201 | OMX-064 AC1 | `deploy.yml` + `post-deploy.yml` บน Node 24 หลัง merge (configure-pages v6, upload-pages-artifact v5, deploy-pages v5) | merge เข้า `main` | ดู Deploy + Post-deploy run และ annotations | ✓ ทุก job, ไม่มี Node 20, live site 200 | P1 | CI | — | **Not run** — รอ merge (job เหล่านี้รันเฉพาะ `main`) | — |


## Sprint 3 — OMX-060a (ไม่ติ๊กใบเสี่ยงไว้ก่อน + ยืนยันยอดก่อนบันทึก)

> Build `feat/s3-dev-061-064` @ `3f044e9` · **RC** = [`tests/e2e/review-confirm.spec.ts`](../../tests/e2e/review-confirm.spec.ts) (Dev) · **X** = QA exploratory: Playwright + system Chrome บน `vite preview :4176` — fake OCR สังเคราะห์แบบ FB-017 (13.00 High · 1.00 · 1.00 · ไม่มียอด) + 245.00 ซ้ำกับ seed + 1,200,000.00 · **ไม่ใช้สลิปจริง** · script นอก repo · สมมติฐาน **A-DQ1 = ยืนยันทุกใบ**

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-202 | OMX-060a AC1 | ใบ Low / `noAmount` / `amountUnusual` / `amountFallback` เริ่มแบบไม่ติ๊ก | 6 สลิปสังเคราะห์ | X: อัป → ตรวจรายการ → อ่าน checkbox ทุกใบ | ใบเสี่ยงไม่ติ๊ก · ใบซ้ำไม่ติ๊ก | P1 | e2e + exploratory | RC AC1 | **Pass** — ไม่มียอด (Low) ไม่ติ๊ก, ใบซ้ำไม่ติ๊ก · ใบ High (13.00, 1.00 ×2, 1,200,000.00 — ไม่ถึงเกณฑ์ unusual 10 ล้าน) ติ๊กไว้แต่บันทึกไม่ได้จนยืนยัน (A-DQ1) · Dev ใช้เกณฑ์เข้มกว่า AC (ไม่ใช่ High = เสี่ยง) *(โมเดลเดิมมี checkbox — ใช้ไม่ได้แล้วหลัง `786d22e`, แทนด้วย TC-218–221)* | 2026-12-16  |
| TC-203 | OMX-060a AC2 | ปุ่มบันทึกนับเฉพาะใบที่ติ๊ก + ยืนยันแล้ว; ใบที่เหลือยังอยู่ แล้วยืนยันต่อ + บันทึกรอบ 2 | TC-202 | X: ไม่ยืนยันเลย → กดบันทึก · ติ๊กใบเสี่ยงเองโดยไม่ยืนยัน · ยืนยันใบ 2 → บันทึก · แก้ยอด 2 ใบ → บันทึก | (0/n) disabled + เหตุผล · ใบที่ไม่ยืนยันไม่ถูกบันทึก | P1 | e2e + exploratory | RC AC2 | **Pass** — "(0/6)" aria-disabled + "ยืนยันยอดอย่างน้อย 1 ใบก่อนบันทึก" · ติ๊กใบ 3 เอง → ยัง (0/6) · บันทึก 1 → เหลือ 5 การ์ด "(0/5)" · รอบ 2 บันทึก 2 → เหลือ 2 (ไม่มียอด + ใบซ้ำ) · ความสับสนติ๊ก/ยืนยัน → BUG-029 *(โมเดลเดิมมี checkbox — ใช้ไม่ได้แล้วหลัง `786d22e`, แทนด้วย TC-218–221)* | 2026-12-16  |
| TC-204 | OMX-060a AC3 | แก้ช่องยอด = ยืนยัน + copy ใส่ค่าที่อ่านได้ TH/EN | TC-202 | X/RC: "แก้ยอด" ใบ 13.00 → 180 · "กรอกยอด" ใบไม่มียอด → 12000 · EN | กล่อง "ยืนยันยอดแล้ว · ยอดที่แก้แล้ว 180.00", ติ๊กให้ · copy ตามสถานะ | P1 | e2e + exploratory | RC AC3 | **Pass** — ค่าที่อ่านได้แสดงตัวใหญ่ในกล่อง (ไม่ได้อยู่ในประโยคเตือน แต่ติดกัน) · copy ถาม/ไม่แน่ใจ/ผิดปกติ/อ่านไม่ได้/ยืนยันแล้ว ครบ TH/EN | 2026-12-16 |
| TC-205 | OMX-060a AC2/AC3 (negative) | Focus ช่องยอดแล้วออกโดยไม่แก้ ต้อง**ไม่**นับว่ายืนยัน | TC-202 | X: "แก้ยอด — รายการ 1" (13.00) → Tab · มือถือ: แตะช่องยอดการ์ดที่เปิดอยู่ → แตะหัวข้อ · Tab ผ่านฟอร์มทั้งหน้า | ยังไม่ยืนยัน, ปุ่ม (0/n) | **P0** | exploratory | — | ~~Fail → BUG-026~~ → **Pass** (re-test 16 ธ.ค. ค่ำ @ `786d22e` — Tab / แตะแล้วออก / พิมพ์ค่าเดิม / Tab ทั้งหน้า 60 ครั้ง → ทุกใบ pending, "บันทึก 0 รายการ") · เดิม: **Fail → BUG-026 — ทุกทางกลายเป็น "ยืนยันยอดแล้ว · ยอดที่แก้แล้ว 13.00" + ติ๊ก → บันทึก 13.00 ได้ (Home −258.00) | 2026-12-16 |
| TC-206 | OMX-060a | "ยอดตรง" toggle: กดซ้ำ = ยกเลิก (Space/Enter) | TC-202 | X: focus "ยอดตรง — รายการ 2" → Space → Enter → Enter | aria-pressed true/false/true, ตัวนับตาม | P1 | exploratory | unit (store/card) | **Pass** — true → false → true, ตัวนับ 1 → 0 → 1, focus อยู่ที่ปุ่ม · ยกเลิกแล้ว**ยังติ๊กอยู่**แต่ไม่ถูกบันทึก (ปุ่ม (0/n)) — ตามออกแบบ, ดู BUG-029 *(โมเดลเดิมมี checkbox — ใช้ไม่ได้แล้วหลัง `786d22e`, แทนด้วย TC-218–221)* | 2026-12-16  |
| TC-207 | OMX-060a / OMX-011 | ยืนยันใบซ้ำแล้ว**ไม่**ถูกติ๊ก/บันทึก | seed 245.00 GrabFood 14:35 | X: "ยอดตรง — รายการ 5" (ใบซ้ำ) → บันทึก | ไม่ติ๊ก, ไม่ถูกบันทึก, ติ๊กเองได้ | P1 | exploratory | unit | **Pass** — checkbox ไม่ติ๊ก, ปุ่มไม่นับ, ค้างใน Review · footer นับเป็น "ยืนยันแล้ว" ขณะปุ่ม (0/n) → BUG-029 *(โมเดลเดิมมี checkbox — ใช้ไม่ได้แล้วหลัง `786d22e`, แทนด้วย TC-218–221)* | 2026-12-16  |
| TC-208 | OMX-060a AC3 (negative) | ลบยอดจนว่างหลังแก้ → ต้องไม่ขึ้น "ยืนยันแล้ว" | TC-202 | X: "แก้ยอด" → Ctrl+A, Backspace | กล่องกลับเป็น "อ่านยอดไม่ได้ … กรอกยอด", ไม่นับ | P2 | exploratory | — | ~~Fail → BUG-028~~ → **Pass** (re-test 16 ธ.ค. ค่ำ @ `786d22e` — ว่าง/0/"1.234" → "อ่านยอดไม่ได้ … กรอกยอด", ไม่นับ) · เดิม: — "ยืนยันยอดแล้ว · ยอดที่แก้แล้ว —", นับ 3/5 · บันทึกถูก validation กัน ✓ | 2026-12-16 |
| TC-209 | OMX-060a | ทิ้งการ์ด + reload กลางทาง | หลัง TC-203 รอบ 1 | X: "ทิ้ง" → ยืนยัน · reload ระหว่างมีคิว | ตัวนับ/ปุ่มอัปเดต · reload: เตือนก่อนออก | P2 | exploratory | — | **Pass** — ทิ้ง: 5 → 4 การ์ด, "x จาก 4" · reload: `beforeunload` เตือน → คิว + สถานะยืนยัน**หายทั้งหมด** ("ไม่มีรายการให้ตรวจ") ตามการออกแบบ R8 (คิวไม่ persist) · รายการที่บันทึกแล้วอยู่ครบ | 2026-12-16 |
| TC-210 | OMX-060a (a11y) | Keyboard ล้วน: tab order, Enter/Space, focus หลัง "แก้ยอด/กรอกยอด", accessible name | 1280 | X: Tab 30 ครั้ง · Enter บน "กรอกยอด — รายการ 2" · ariaSnapshot | ลำดับตามสายตา, focus เข้าช่องยอด, focus ring เห็นได้ | P1 | exploratory | RC AC3 (focus) | **Pass** — checkbox → ดูรูป → **ยอดตรง → แก้ยอด** → ฟอร์ม → ทิ้ง → การ์ดถัดไป · focus เข้า `…-amount` ทั้ง แก้ยอด/กรอกยอด · ring 2+2px `#4433C4` · group ชื่อ = ข้อความสถานะ, ปุ่ม "ยอดตรง — รายการ n" `[pressed]` | 2026-12-16 |
| TC-211 | OMX-060a (a11y) | `aria-live` ประกาศ "ยืนยันยอดแล้ว x จาก n ใบ" เมื่อเปลี่ยน | TC-202 | X: MutationObserver บน `confirm-status` ระหว่าง TC-206/207 | role=status polite, ข้อความเปลี่ยนทุกครั้ง | P2 | exploratory | RC (attr) | **Pass** — 4 mutation ถูกต้อง (1 → 0 → 1 → 2 จาก 6) · ข้อความรวมคำเตือนยาวต่อท้ายทุกครั้ง (ฟังซ้ำ — ข้อสังเกต) | 2026-12-16 |
| TC-212 | OMX-060a AC4 (a11y) | axe บน Review ที่มีกล่องยืนยันยอด | 4 สลิป, ยืนยัน 1 | X: axe wcag2a/aa + 21 + 22aa ที่ 320/390/1280 × light/dark × TH/EN + 200% (10 ชุด) | 0 critical/serious | P1 | e2e + exploratory | RC AC4 | **Pass** — 0 violations ทุกชุด | 2026-12-16 |
| TC-213 | OMX-060a (a11y) | Contrast token `verify*` (คำนวณจาก computed style จริง) | TC-212 | X: คำนวณ contrast ข้อความ/ขอบ/สถานะ | ข้อความ ≥ 4.5, ขอบ ≥ 3 | P1 | exploratory | — | **Pass** — light/dark: คำถาม 7.43/9.54 บน verify-subtle · ขอบ 4.00/7.83 บน surface · ยืนยันแล้ว (success) 5.05/8.51, ขอบ 5.74/10.05 · ยอด 17.35/14.89 · ป้าย 7.30/7.99 · ปุ่ม 8.35/8.55–8.85 · footer status 8.34/12.11 · ตรงกับ audit §4.1 · สถานะไม่พึ่งสี (icon ○/△/✓ + คำ + aria-pressed) | 2026-12-16 |
| TC-214 | OMX-060a (a11y) | Touch target ≥ 44px | TC-212 | X: bounding box ปุ่มในกล่อง + ปุ่มบันทึก | ≥ 44×44 | P2 | e2e + exploratory | RC 320/390 | **Pass** — 48px (EN 2 บรรทัด 56px; 200% 72–111px) กว้าง ≥ 147px | 2026-12-16 |
| TC-215 | OMX-060a / 061 AC2 | Layout 320/390/1280 light/dark TH/EN + text 200% | TC-212 | X: ภาพเต็มหน้า + วัด scrollWidth ของการ์ด | ไม่ล้น ไม่ถูกตัด | P2 | visual | RC 320/390 | ~~Fail → BUG-027~~ → **Pass** (re-test 16 ธ.ค. ค่ำ @ `786d22e` — ปุ่มอยู่ในกล่องทุกชุด; เหลือป้ายวันที่ในฟอร์ม 320/200% ล้น 13px — นอก AC) · เดิม: — ขนาดปกติ ✓ ทุกชุด, ไม่มี h-scroll · 200% ปุ่มล้นกล่อง/ถูกการ์ดตัด (390: 2 จาก 4 การ์ด, 320: ทุกการ์ด) | 2026-12-16 |
| TC-216 | regression | เพิ่มเอง / Google Photos (Not configured) / ส่งออก backup ไม่พัง | — | X: ฟอร์ม 55 บาท → บันทึก · Add → ปุ่ม Google Photos · Settings → ส่งออก JSON | ทำงานเหมือนเดิม | P2 | exploratory | app.spec | **Pass** — toast "บันทึกรายการแล้ว" · GP aria-disabled + "ยังไม่ได้ตั้งค่า Google Photos" · ได้ `spendy-money-backup-20261113.json` | 2026-12-16 |
| TC-217 | OMX-060a AC4 | e2e 4 สลิปสังเคราะห์ (รวม 13.00 High) บันทึกไม่ได้จนยืนยัน + CI | — | `review-confirm.spec.ts` ใน CI + local ทุก project | ✓ | P1 | e2e / CI | RC | **Pass** — CI `49702896037` ✓ · local 128 passed / 28 skipped · ข้อจำกัด: spec ไม่ครอบ blur (BUG-026) และ 200% (BUG-027) | 2026-12-16 |

## Sprint 3 — re-test 061/064/060a (BUG-022..029) @ `786d22e`

> Build `feat/s3-dev-061-064` @ `786d22e` (merge เข้า `qa/s3-061-064`) · **X** = QA exploratory: Playwright + system Chrome บน `vite preview :4176` — fake OCR สังเคราะห์ (`ocr: 'fake'`) + seed localStorage, **ไม่ใช้สลิปจริง** · script/ภาพนอก repo (`/tmp/qa-rt`) · re-test ของ TC เดิมบันทึกในแถวเดิม (TC-194, 197, 199, 205, 208, 215)

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-218 | OMX-060a AC5 · BUG-029 | โมเดลสถานะเดียว: ไม่มี checkbox/เลือกทั้งหมด, ทุกใบเริ่ม `pending`, ปุ่ม "บันทึก {n} รายการ" = ยืนยันแล้ว | 7 สลิปสังเคราะห์ (13.00 High, 1.00 ×2, ไม่มียอด, ใบซ้ำ 245.00, 1,200,000.00, ใบซ้ำ refNo ไม่มียอด) | X: อัป → ตรวจรายการ → อ่าน state/ปุ่ม/สรุป | 0 checkbox · "ยืนยันแล้ว 0 · ข้าม 0 · ยังไม่ตรวจ 7" · "บันทึก 0 รายการ" disabled + เหตุผล | P1 | e2e + exploratory | RC AC5 · unit | **Pass** — ใบปกติ: ยอดตรง/แก้ยอด/ข้ามไว้ก่อน · ไม่มียอด: กรอกยอด/ข้ามไว้ก่อน · ใบซ้ำ: "บันทึกซ้ำ ยอดตรง" (secondary) + "ข้ามไว้ก่อน" (primary) · ตัวนับ = สรุปตลอด flow | 2026-12-16 |
| TC-219 | OMX-060a AC6 | ยืนยันบางใบ → บันทึก → ใบที่ข้าม/ยังไม่ตรวจยังอยู่ → กลับมายืนยัน → บันทึกรอบ 2 | TC-218 | X: ยืนยัน 4 (ยอดตรง, แก้ยอด 90, กรอกยอด 12000, บันทึกซ้ำ) · ข้าม 1 → บันทึก · ยืนยัน 13.00 → บันทึก | บันทึกเฉพาะ confirmed · ที่เหลือคงสถานะ | P1 | e2e + exploratory | RC AC6 · unit | **Pass** — "บันทึกแล้ว 4 รายการ" 7 → 3 การ์ด (pending 13.00, skipped 1.2M, ใบซ้ำไม่มียอด) · รอบ 2 "บันทึกแล้ว 1 รายการ" · localStorage: 90, 1, 12000, 245 (ซ้ำ), 13 — **ไม่มี** 1.2M และใบซ้ำ 500 | 2026-12-16 |
| TC-220 | OMX-060a | ยกเลิกยืนยัน (toggle) / ข้าม / "ตรวจใบนี้" / แก้ยอดใบที่ยืนยันแล้ว | TC-218 | X: Space/Enter/Enter บน "ยอดตรง — รายการ 3" · ข้าม → ตรวจใบนี้ → ข้าม · ใบ confirmed พิมพ์ "13" ซ้ำ | aria-pressed true/false/true · skipped ⇄ pending · ยังยืนยัน | P1 | exploratory | unit | **Pass** — toggle ถูก, focus อยู่ที่ปุ่ม · skipped: กรอบประ + "ข้ามไว้ — ไม่บันทึกรอบนี้" + "ตรวจใบนี้" · confirmed ไม่มีปุ่มข้าม (ต้องยกเลิกก่อน — ยอมรับได้) · focus หลังข้าม → BUG-031 | 2026-12-16 |
| TC-221 | OMX-060a / OMX-011 | ใบซ้ำ: แก้ยอดไม่ถือเป็นยืนยัน · ใบซ้ำไม่มียอด กรอกยอดแล้วต้องกด "บันทึกซ้ำ ยอดตรง" อีกครั้ง | seed 245.00 GrabFood 14:35 + seed refNo `QAREF778899` | X: ใบ 5 แก้ 246 → 245 → "บันทึกซ้ำ ยอดตรง" · ใบ 7 "กรอกยอด" → 500 → Tab | แก้ยอด = ยัง pending · กด "บันทึกซ้ำ" = confirmed + นับ | P1 | exploratory | RC (dup) · unit | **Pass** — แก้ยอดใบซ้ำไม่ยืนยัน ✓ · ใบ 7 หลังกรอก: ข้อความเปลี่ยนจาก "อ่านยอดไม่ได้" เป็น "อาจซ้ำ … ข้ามไว้ก่อน หรือกด “บันทึกซ้ำ ยอดตรง”" + ปุ่มนั้นปรากฏ → ชัดพอ (ตามที่ Dev ตั้งใจ) · นับในสรุปเป็น "ยังไม่ตรวจ" | 2026-12-16 |
| TC-222 | OMX-060a | "ไปใบที่ยังไม่ตรวจ (z)": ลำดับ + focus | pending ใบ 1 และ 7, focus ล่าสุดใบ 2 | X: กดปุ่ม 4 ครั้ง (คลิก) + Enter · Tab ต่อ | ไปใบ pending ถัดจากใบล่าสุด วนกลับต้น · focus อยู่ในการ์ดและมองเห็น | P2 | exploratory | unit | **Pass** — ใบ 7 → 1 → 7 → 1 (วน) · focus กล่อง `-verify` (`tabIndex=-1`, group ชื่อ = ข้อความสถานะ) → Tab ถัดไป = ปุ่มแรกของกล่อง · อยู่ใน viewport เหนือ footer (top 354, footer 800) · ตัวเลข (z) ตรงกับสรุป | 2026-12-16 |
| TC-223 | OMX-060a AC7 (a11y) | aria-live อ่านแค่สรุป · คำอธิบายผูก `aria-describedby` | TC-218 | X: MutationObserver ทุก live region ระหว่าง TC-219–221 · อ่าน describedby ทั้ง TH/EN | มีแค่ `confirm-status` ที่เปลี่ยน · hint/เหตุผลไม่ live | P1 | e2e + exploratory | RC AC7 · unit | **Pass** — mutation เฉพาะ "ยืนยันแล้ว x · ข้าม y · ยังไม่ตรวจ z" (+ toast หลังบันทึก) · ไม่มีคำเตือนยาวต่อท้ายแล้ว · describedby: "ใบที่ไม่ยืนยันจะไม่ถูกบันทึก" (+ "ยืนยันยอดอย่างน้อย 1 ใบก่อนบันทึก" เมื่อกดไม่ได้) · EN "1 confirmed · 0 skipped · 2 to check" · ข้อสังเกต: EN ปุ่มยืนยันแล้วยังชื่อ "Amount matches" (สถานะมาจาก aria-pressed — OK), ปุ่มบันทึก EN "Save 1" สั้นกว่า TH | 2026-12-16 |
| TC-224 | OMX-060a (a11y) | Focus หลัง "ข้ามไว้ก่อน" / "ตรวจใบนี้" (คีย์บอร์ด) | 3 สลิป | X: focus ปุ่ม → Enter → อ่าน activeElement | focus อยู่ในการ์ดเดิม | P1 | exploratory | `qa.spec.ts` BUG-031 (test.fail) | ~~Fail → BUG-031~~ → **Pass** (final QA @ `c54ff40`: ข้าม → focus "ตรวจใบนี้ — รายการ n" · ตรวจใบนี้ → "ยอดตรง"/"กรอกยอด" ในการ์ดเดิม · `qa.spec` BUG-031 ไม่มี test.fail แล้ว) · เดิม: — `<body>` ทั้ง 2 ปุ่ม (ยอดตรง/บันทึกซ้ำ คง focus ✓) | 2026-12-16 |
| TC-225 | OMX-060a / 061 AC2 / 063 | Footer Review ไม่กินจอ + focus ไม่ถูก footer บัง | 5 สลิป | X: วัด footer/viewport 320/360/390 × 100/200% · Tab 45 ครั้งเทียบกับ footer top | footer พอดี · focus มองเห็นทุกครั้ง (WCAG 2.4.11) | P1 | exploratory | `qa.spec.ts` BUG-030 (test.fail) | ~~Fail → BUG-030~~ → **Pass (mobile)** (final QA @ `523cece`: footer > 30% → `static` ต่อท้ายรายการ · ≤ 30% fixed + scroll-padding + focus nudge → Tab 60 ครั้งไม่มี focus ใต้ footer ที่ 320/390 × 100/200% TH/EN · desktop sticky → **BUG-033** (TC-236)) · เดิม: — 390×844: 16–19% (100%), 49–61% (200%) · 320×640/200%: **94%** · focus ใต้ footer 13/43 (390, 100%) ถึง 41/44 (200%) · ใบสุดท้ายเลื่อนพ้น footer ได้ ✓ | 2026-12-16 |
| TC-226 | OMX-060a / 061 | ยอดในกล่องยืนยันที่ 200% ตัดเฉพาะหลัง comma | 1,200,000.00 + 13.00 | X: แยกบรรทัดด้วย Range rects 320/390 × TH/EN × 100/200% | ไม่ตัดกลางกลุ่มเลข/ทศนิยม/หน่วย | P2 | visual | `qa.spec.ts` BUG-032 (test.fail) | ~~Fail → BUG-032~~ → **Pass** (final QA @ `11ebf0c`: ตัดหลัง comma เท่านั้น "1,200,⏎000.00⏎THB" 320/390 × TH/EN · หน่วย nowrap · ขนาดยอดที่ 320/200% เล็กลง → **BUG-034** (TC-237)) · เดิม: — 390/200% "1,200,⏎000.0⏎0" · 320/200% "13.⏎00", "บ⏎าท" · 100% ✓ · ยอดบนหัวการ์ด ✓ | 2026-12-16 |
| TC-227 | OMX-060a AC4 / 061 AC2 | axe + layout matrix 320/390/1280 × light/dark × TH/EN + 200% (20 ชุด) | 5 สลิป, ยืนยัน 1 ข้าม 1 | X: axe wcag2a/aa/21/22aa · scrollWidth การ์ด · ปุ่ม ≥ 44 · ภาพ | 0 violations · ไม่ล้น | P1 | e2e + exploratory | RC · RF | **Pass** — axe 0 ทุกชุด · h-scroll 0 · ปุ่ม ≥ 48px · ล้นเหลือเฉพาะป้ายวันที่ 320/200% (BUG-027 note) · ภาพ 1280/390 สถานะ 3 แบบแยกได้ด้วย icon + คำ + กรอบ (ทึบ/ประ) | 2026-12-16 |
| TC-228 | OMX-060a | Reload กลางทาง + ข้อมูลที่บันทึก | หลัง TC-219 | X: reload → beforeunload · อ่าน localStorage | เตือนก่อนออก · บันทึกเฉพาะ confirmed | P2 | exploratory | — | **Pass** — dialog `beforeunload` · คิวหาย ("ไม่มีรายการให้ตรวจ") ตาม R8 · ธุรกรรม 7 รายการถูกต้อง | 2026-12-16 |
| TC-229 | OMX-013/016 · BUG-025 | e2e edit amount ไม่ flaky ภายใต้โหลดขนาน | — | `app.spec.ts` mobile+desktop `--repeat-each=10` | ไม่มี "−801,000.00" | P2 | e2e | app.spec · useRouteFocus.test | **Pass** — edit/delete 20/20 · 438/440 ผ่าน (2 ล้มเพราะ QA รัน spec อื่นพร้อมกันจน `test-results/` ถูกล้าง — ENOENT trace, ไม่ใช่แอป) | 2026-12-16 |
| TC-230 | OMX-061/064/060a | CI @ `786d22e` + local ทั้งหมด | branch pushed | `gh run view 49854451658` + annotations · `npm run ci` · `npx playwright test` | ✓ ทุก job, ไม่มี Node 20 | P1 | CI | ทั้งหมด | **Pass** — 5 job ✓ (E2E 146 passed / 40 skipped) · annotations มีแค่ Playwright summary · local Vitest 494 + 1 skipped, coverage 98.72%, JS 175.7 KB gz · local e2e 150 passed / 40 skipped · run `49844975492` (@`8797dcd`) แดง — แก้ใน `786d22e` | 2026-12-16 |


## Sprint 3 — final QA before merge (061/064/060a) @ `523cece`

> Build `feat/s3-dev-061-064` @ `523cece` (merge เข้า `qa/s3-061-064`) · **X** = QA exploratory: Playwright + system Chrome (`PW_CHROMIUM_PATH=/usr/bin/google-chrome`) บน `vite preview :4173` (QA เริ่มเอง) — fake OCR สังเคราะห์ + seed localStorage, **ไม่ใช้สลิปจริง** · spec/ภาพชั่วคราวนอก repo (`/tmp/qa-final`, ลบ spec แล้ว) · 200% = root `font-size: 200%` (แบบ `reflow.spec.ts`) · re-test ของ TC เดิมบันทึกในแถวเดิม (TC-194, 224, 225, 226)

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-231 | OMX-060a AC1–AC7 · BUG-026/028/029 | Regression โมเดลยืนยันยอดทั้ง flow: ยืนยัน/ยกเลิก (toggle)/ข้าม/ตรวจใบนี้/แก้ยอด/Tab-แตะช่องยอดแล้วออก/ใบซ้ำ/อ่านยอดไม่ได้/บันทึกแล้วใบที่เหลือยังอยู่ | 2–4 สลิปสังเคราะห์ (13.00 High, 1.00, ไม่มียอด, 1,200,000.00) | `review-confirm.spec.ts` + `qa.spec.ts` (mobile + desktop) | ทุก test ผ่าน | P1 | e2e | RC · qa.spec | **Pass** — 15 test ของ RC ทั้ง 2 project ✓ (รวม BUG-026 Tab/แตะ/Tab ทั้งการ์ด = ไม่นับ, ใบซ้ำ, ไม่มียอด → "กรอกยอด", บันทึก 1 → เหลือ 3 ใบ) | 2026-12-16 |
| TC-232 | OMX-060a · BUG-030 | กฎ footer 30% บน Review | 3 สลิป (13.00, 1.2M, ไม่มียอด) | X: วัด `data-omx-footer` + สูง/innerHeight ที่ 320/390 × TH/EN × light/dark × 100/200% (800px สูง) · เลื่อนไปปุ่มบันทึก | 100% fixed · footer > 30% → static ต่อท้าย · ปุ่มบันทึกไปถึงได้ | P1 | exploratory | RC footer 30% | **Pass** — 100%: fixed 20–27% · 200%: static (footer สูง 76–104% ของจอ ถ้า fixed ใช้งานไม่ได้) · ปุ่มบันทึก in-view + elementFromPoint ตรงปุ่มทุกชุด · ไม่มี h-scroll | 2026-12-16 |
| TC-233 | OMX-061 AC4 · BUG-030 | กฎ footer 30% บน Add (มีคิว) และฟอร์มเพิ่มเอง + Tab ไม่ถูกบัง | 2 สลิปในคิว | X: 320×640, 390×844, 1280×900 × 100/200% · Tab 40 ครั้ง + elementFromPoint | ขนาดปกติ fixed เหมือนเดิม · focus มองเห็นทุกครั้ง | P1 | exploratory | — | **Pass** — 320×640: 100% fixed (Add 11%, ฟอร์ม 20%) / 200% static (37%, 45%) · 390×844: 100% fixed (9%, 15%) / **200% ยัง fixed** (19%, 25%) · 1280: inline sticky · focus ถูกบัง 0 ทุกชุด · 200% → 100% กลับเป็น fixed ✓ · landscape 844×390 100% ฟอร์ม = 33% → static (ยอมรับได้) | 2026-12-16 |
| TC-234 | OMX-061 · regression | หน้าอื่นไม่ถอยหลังจากกฎ footer (Home, Transactions, Settings) | seed 2 รายการ (1,234,567.89) | X: 320/390/1280 × TH/EN × light/dark × 100/200% · วัด bottom nav/h-scroll · axe | bottom nav fixed เหมือนเดิม · ไม่มี h-scroll · axe 0 | P1 | exploratory | RF AC2 | **Pass** — ไม่มี `ActionFooter` ในหน้าเหล่านี้ (ไม่ถูกกฎ 30%) · bottom nav fixed · scroll-padding-bottom = nav · h-scroll 0 · axe 0 ทุกชุด | 2026-12-16 |
| TC-235 | OMX-060a (a11y) · BUG-031 | Screen reader semantics หลังแก้ | 2–3 สลิป | X + RC/qa.spec: focus หลังข้าม/ตรวจใบนี้, live region, ลำดับ DOM เมื่อ footer static, accessible text ของยอด | focus ในการ์ด + ชื่อปุ่มถูก · live = สรุปอย่างเดียว · ลำดับอ่านไม่เปลี่ยน | P1 | e2e + exploratory | RC AC7 · qa.spec BUG-031 | **Pass** — focus "ตรวจใบนี้ — รายการ n" / "ยอดตรง — รายการ n" · `confirm-status` polite เท่านั้น · footer static อยู่ตำแหน่งเดิมใน DOM (หลังรายการ) → TalkBack อ่านลำดับเดิม · `<wbr>` ไม่เข้า accessible text · ต้องยืนยันบน TalkBack จริง (OMX-043) | 2026-12-16 |
| TC-236 | OMX-060a (a11y) | Desktop: focus ไม่ถูก sticky footer ของ Review บัง (WCAG 2.4.11) | 2–3 สลิป, 1280×900, 100% | X: Tab 40–60 ครั้ง + elementFromPoint | focus ไม่อยู่ใต้ footer | P1 | exploratory | `qa.spec.ts` BUG-033 (test.fail) | ~~Fail → BUG-033 (Medium)~~ → **Pass** (2026-12-17, `49fe89a`) — focus ถูกบัง 0 · *เดิม:* footer sticky top 737/900 (18%) · ช่องประเภท (radio), หมวดหมู่, ดูรูปสลิป, "ข้อความจาก OCR" (summary), "ทิ้ง" ถูกบังทั้งตัว · ที่ 200% ไม่เกิด | 2026-12-16 |
| TC-237 | OMX-060a / 061 · BUG-032 | ขนาดยอดในกล่องยืนยันที่ 200% ≥ ข้อความ body | 1,200,000.00 + 13.00 | X: computed font-size `verify-amount-value` vs body · 320/390 × TH/EN | ยอด ≥ body (ตัวเลขสำคัญสุดในกล่อง) | P2 | exploratory | `qa.spec.ts` BUG-034 (test.fail) | ~~Fail → BUG-034 (Low)~~ → **Pass** (2026-12-17, `3af5ff0`) — 320/200% ยอด 32px = body · *เดิม:* 320/200%: ยอด **20.4px** < body 32px และ < ยอดที่ 100% (28px) · หน่วย "บาท" 32px ใหญ่กว่ายอด · 390/200%: 34.4px ≥ 32 ✓ · 100% 28px ✓ | 2026-12-16 |
| TC-241 | OMX-060a · BUG-033/034 | Matrix Review: focus ไม่ทับ footer + ยอด ≥ body | 2 สลิปสังเคราะห์ (13.00, 1,200,000.00) | X: 1280×900, 390×844, 320×640 × 100/200% · Tab 70 ครั้ง วัด overlap กับ footer (fixed/sticky) + elementFromPoint · computed font-size ยอด/body/หน่วย · padding กล่อง | overlap 0 · ยอด ≥ body · หน่วย ≤ ยอด | P1 | exploratory | `qa.spec` BUG-033/034 (fixed) | **Pass** — overlap 0 ทุกชุด · footer: 1280/100 sticky, 1280/200 static, 390/100 fixed, 390/200 + 320 static · ยอด 28/32/28/44/28/56px · padding 12px ที่ 390/320 × 200% · `523cece` ด้วย harness เดียวกัน = Fail | 2026-12-17 |
| TC-242 | OMX-027 / 061 AC2 | Sidebar desktop ที่ text 200% | — | X: 1280×900 × 100/150/175/200% · clientHeight vs scrollHeight ของปุ่ม "เพิ่มรายการ" · เทียบ `main`/`523cece` | ป้ายปุ่มไม่ถูกตัด | P3 | exploratory | — | **Pass** (แก้แล้ว, `dece712`) · *เดิม:* **Fail → BUG-035 (Low)** — 200%: 51 vs 70px (ตัดบน/ล่าง) · มีก่อนแล้วบน `523cece` และ `main` (ตัดขวา) | 2026-12-17 |
| TC-238 | OMX-060a AC4 / 061 AC2 | axe + layout matrix 6 หน้า × 24 ชุด | seed + 3 สลิป | X: Home, Transactions, Settings, ฟอร์ม, Add, Review × 320/390/1280 × TH/EN × light/dark × 100/200% | 0 critical/serious · ไม่มี h-scroll | P1 | exploratory | RC · RF | **Pass** — axe 0 ทั้ง 144 หน้า · h-scroll 0 · ภาพ 320/390 200% ตรวจแล้ว (กล่องยืนยัน, footer static, Add, ฟอร์ม) | 2026-12-16 |
| TC-239 | BUG-030/031/032 | เอา `test.fail` ของ QA ออก | — | `qa.spec.ts` BUG-030/031/032 ไม่มี marker | ผ่านจริง | P1 | e2e | qa.spec | **Pass** — ผ่านทั้ง mobile/desktop (030/032 mobile only) · `--repeat-each=5` เสถียร | 2026-12-16 |
| TC-240 | OMX-061/064/060a | CI @ `523cece` + local ทั้งหมด | branch pushed | `gh run view 49864934371` + annotations · `npm run ci` · `npx playwright test` | ✓ ทุก job, ไม่มี Node 20 | P1 | CI | ทั้งหมด | **Pass** — 5 job ✓ (E2E 161 passed / 53 skipped) · annotation มีแค่ Playwright summary · local Vitest 494 + 1 skipped · local e2e ทุก project **169 passed / 55 skipped** (ก่อนเพิ่ม BUG-033/034) | 2026-12-16 |

---

## Sprint 3 — QA ของ PR #5 (062/058/060b) @ `68af4a5`

> Build `main` @ `68af4a5` (PR #5 merge) ใน worktree `s3-qa-wt` (โค้ดเท่ากับ `main`, ต่างแค่ `docs/`) · **X** = QA exploratory: Playwright + system Chrome บน `vite preview :4177` (QA เริ่มเองและปิดเมื่อเสร็จ) — fake OCR + ภาพสลิป**สังเคราะห์** `tests/fixtures/slips/images/b0x` + seed localStorage, **ไม่ใช้สลิปจริงใน UI** · script/ภาพชั่วคราวนอก repo (`/tmp/qa-s3b-scripts`, `/tmp/qa-s3b`) · สลิปจริงวัดผ่าน `realSlips.test.ts` (redacted text) เท่านั้น

| ID | Story | Title | Preconditions | Steps | Expected | Prio | Type | Automated | Result | Run date |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-243 | OMX-062 AC3 | Settings → ธีม อัตโนมัติ/สว่าง/มืด ทำงาน + จำค่า | envelope เดิมไม่มี `theme` · device light และ dark | X: เลือกทีละค่า → `html[data-theme]`, พื้นหลัง body, localStorage → reload · ArrowDown ระหว่าง radio · เปลี่ยนจากอีกแท็บ | ค่าเริ่ม = อัตโนมัติ · บังคับธีมได้ทั้งสองทาง · จำหลัง reload · อีกแท็บตาม | P1 | exploratory | `theme.test.ts` | **Pass** — envelope เก่าโหลดได้ (checked = auto, ไม่มี attr) · dark/light/auto ถูกทั้ง device light และ dark, reload คงค่า (`settings.theme`) · radio สูง 52–54px, `fieldset/legend` + `aria-describedby` hint · อีกแท็บเปลี่ยนตาม · ภาพ `settings-theme-390-{light,dark}.png` ตรวจด้วยตาแล้ว | 2026-12-30 |
| TC-244 | OMX-062 AC1 | Placeholder ≥ 4.5:1 ทั้ง 2 ธีม | ธีมบังคับ light / dark | X: computed `::placeholder` vs พื้นหลังจริงของช่อง: ฟอร์มเพิ่มรายการ (ยอด, ผู้รับ, บันทึก), ค้นหา | ≥ 4.5:1 | P1 | exploratory | contrast:check | **Pass** — light `#5D6378` บน `#FFF` = **5.96:1** · dark `#9AA1B8` บน `#161A2C` = **6.70:1** (เดิม dark 3.74) ตรงกับ audit §4.1 | 2026-12-30 |
| TC-245 | OMX-062 AC2 | สคริปต์ contrast ใน CI | — | `npm run contrast:check` (อยู่ใน `npm run ci` + `ci.yml`) | ทุกคู่ ≥ เกณฑ์ · fail เมื่อสอง dark block ไม่ตรงกัน | P1 | CI | node test | **Pass** — 80 คู่ light + dark · ใกล้เกณฑ์สุด cat-amber บน cat-amber-subtle 4.64:1 | 2026-12-30 |
| TC-246 | OMX-062 AC4 | badge "ไม่ครบ" มี icon · focus ring ใน forced-colors | — | อ่านโค้ด + X: `forcedColors: 'active'` Tab ใน Settings | icon + คำ · outline มองเห็น | P2 | exploratory | — | **Pass** — `CircleAlert` + คำ · forced-colors: outline 2px solid (Highlight) | 2026-12-30 |
| TC-247 | OMX-058 AC1/AC3/AC8 | หมวดใหม่ใน picker / รายการ / Dashboard + icon + tint 6 กลุ่ม | seed บริจาค/ท่องเที่ยว/อาหาร/อื่น ๆ/โอน | X: 390 light/dark: sheet เลือกหมวด (12 หมวด), แถวรายการ, รายจ่ายตามหมวด · อ่าน `data-group` + icon + สี · axe | บริจาค/ท่องเที่ยว อยู่ก่อน "อื่น ๆ" · icon ตาม A-DQ4 · tint ตาม audit §4.3 · ชื่อคู่ icon | P1 | exploratory | `taxonomyV2.test.ts` | **Pass** — ลำดับ …โอนให้บุคคล, **บริจาค**, **ท่องเที่ยว**, อื่น ๆ · Soup/UserRound/HandHeart/Luggage/CircleEllipsis ✓ · tint: light berry `#A3195B`/`#FBE3EE`, blue `#1C3A8C`/`#E3E9F8` …, dark ตามตาราง audit ✓ · ชื่อหมวดแสดงคู่ทุกที่ · axe 0 (ฟอร์ม, รายการ) · 320 EN h-scroll 0 | 2026-12-30 |
| TC-248 | OMX-058 AC2/AC6 | CSV + backup round-trip + filter | seed 5 รายการ | X: ส่งออก CSV TH/EN · ส่งออก JSON → นำเข้าในแอปเปล่า · ตัวกรองหมวด "Donation" | CSV ใช้ชื่อตามภาษา · import ได้ไม่เสีย · filter มีหมวดใหม่ | P1 | exploratory | `taxonomyV2.test.ts` | **Pass** — CSV TH "บริจาค"/"ท่องเที่ยว", EN "Donation"/"Travel" · backup 5 รายการ import กลับได้ categoryId เดิม · filter EN Donation → 1 แถว · envelope เก่า (ไม่มี theme) โหลดได้ | 2026-12-30 |
| TC-249 | OMX-058 AC4 | Negative/positive keyword นอก fixture | — | X: `parseSlip` ข้อความสังเคราะห์ 35 แบบ (ชื่อบุคคลมี "วัด", วัดผล/ขนาด/สายตา, ทัวร์นาเมนต์, ที่พักใจ, ห้องอาหารโรงแรม, Starbucks Hotel, Wattana …) | 0 false positive | P1 | exploratory | `donationTravel.test.ts` (45) | **Pass** (แก้แล้ว, `dece712`) · *เดิม:* **Fail → BUG-039 (Medium)** — positives 12/12 ✓ · FP แบบ High: บุคคล "…วัดแก้ว/วัดทอง" → บริจาค, "ทัวร์นาเมนต์" → ท่องเที่ยว, "ที่พักใจ" → ท่องเที่ยว, "ห้องอาหาร โรงแรม…" → ท่องเที่ยว · negative อื่นผ่าน | 2026-12-30 |
| TC-250 | OMX-058 AC5 | สลิปจริง n = 16 ratchet ใหม่ | redacted text | `npx vitest run src/domain/slip/realSlips.test.ts` | r10 = donation, r14 = travel · category ≥ 11/16 · field อื่นไม่ถอย | P1 | unit | realSlips.test | **Pass** — type 16/16 · amount 15/16 · ยอดผิดแบบเงียบ 0 · date 16/16 · time 16/16 · payee 12/16 · **category 11/16** (เดิม 9/14) · เท่ากับ BASELINE ทุก field | 2026-12-30 |
| TC-251 | OMX-060b AC1/AC4 | แถบสถานะ + "ใบที่ x จาก n" | 5 สลิป · 10 สลิป | X: ปุ่มต่อใบ (shape + เลข, ชื่อ "ใบที่ n — สถานะ"), `aria-current="step"`, `aria-live` · > 8 ใบ → ก่อนหน้า/ถัดไป/สรุป · axe | ไม่พึ่งสี · ≥ 44px · live เฉพาะตำแหน่ง | P1 | exploratory | RC 060b | **Pass** — ปุ่ม 48–50×44 · ○/△/✓/↷ + เลข · aria-current ย้ายตามใบ · `review-position` polite atomic · 10 ใบ: "ใบก่อนหน้า" disabled ที่ใบ 1, ถัดไป/ก่อนหน้า focus คงที่ปุ่ม · axe 0 (ใบ + สรุป) 320/390/768 × light/dark · *สังเกต:* footer `confirm-status` (060a) ก็ live → ทุกการตัดสินใจประกาศ 2 ข้อความ | 2026-12-30 |
| TC-252 | OMX-060b AC2 | ภาพสลิปเหนือกล่องยอด และเห็นยอดตอนเปิดใบ | 5 สลิปสังเคราะห์ (ภาพสัดส่วน 1.07–1.41) | X: เปิดแต่ละใบทางแถบสถานะ · วัดสัดส่วนของ `verify-amount-value` ที่อยู่เหนือ footer · 320×568/640, 360, 390, 412, 768 × 100/200% · ภาพ | ภาพเหนือกล่อง · ยอดที่จะบันทึกมองเห็นพร้อมปุ่ม "ยอดตรง" | P1 | exploratory | — | **Pass** (แก้แล้ว, `dece712`) · *เดิม:* **Fail → BUG-036 (High)** — ภาพอยู่เหนือกล่อง ✓ (fit-width, ไม่ crop — ไม่มี bbox) แต่ยอดมองเห็นเมื่อเปิด: 390 = 2/5 ใบ, 360 = 1/5, 320 = 0/5, 200% = 0/5 ทุกขนาด, 768 = 5/5 | 2026-12-30 |
| TC-253 | OMX-060b AC3 (A-DQ1/6) | Footer "ข้ามไว้ก่อน" + "ยอดตรง ไปใบถัดไป" · ไปใบถัดไป · focus | 5 สลิป (ปกติ, บริจาค, ท่องเที่ยว, ไม่มียอด, ใบซ้ำ) | X: คีย์บอร์ด/แตะ ยืนยัน-ข้ามทีละใบ · ใบซ้ำ · ใบไม่มียอด · ย้อนกลับทางแถบ · อ่าน activeElement | ≥ 48px เต็มความกว้าง · ไปใบที่ยังไม่ตรวจถัดไป · focus ไม่ตก body | P1 | exploratory | RC 060b keyboard | **Pass** — ปุ่ม 175×56 (2 ปุ่ม) / 358×48 (ปุ่มเดียว) · ยืนยัน/ข้าม → ใบที่ยังไม่ตรวจถัดไป (วนกลับ) · ใบซ้ำ: "บันทึกซ้ำ ยอดตรง" + ข้าม · ไม่มียอด: มีแค่ข้าม + "กรอกยอด" ในกล่อง · ใบที่ตัดสินแล้ว: "ไปใบถัดไป"/"ดูสรุปก่อนบันทึก" · focus อยู่ที่ปุ่มของใบถัดไป / h2 สรุป, ไม่ตก body 320/390/768 × light/dark | 2026-12-30 |
| TC-254 | OMX-060b AC5 | สรุป "ยืนยันแล้ว x · ข้าม y" ก่อนบันทึก | 3 สลิป (65.00, วัด 300.00, 1,200,000.00) | X: ยืนยันครบ → สรุป → บันทึก → localStorage | สรุปถูก · แถวกลับไปใบได้ · บันทึกเฉพาะที่ยืนยัน | P1 | exploratory | RC 060b AC5 | **Pass** — "ยืนยันแล้ว 3 · ข้าม 0" · แถว ✓ + ยอด + ผู้รับ · "บันทึก 3 รายการ" → toast "บันทึกแล้ว 3 รายการ" · เก็บ 6500/food, 30000/**donation**, 120000000/transfer | 2026-12-30 |
| TC-255 | OMX-060b (audit §6) | ใบเสี่ยงเปิดฟอร์มให้เอง | ใบไม่มียอด · Low 180.00 · ยอดผิดปกติ | X: (ก) รอ OCR ครบแล้วเปิด Review · (ข) เปิด Review ระหว่าง "กำลังอ่านอีก 2 รายการ" · อ่าน `aria-expanded` | ฟอร์มเปิดทั้งสองกรณี | P2 | exploratory | — | **Fail → BUG-037 (Low)** — (ก) ✓ เปิด · (ข) ใบที่อ่านเสร็จหลัง mount ไม่เปิด | 2026-12-30 |
| TC-256 | OMX-060b · BUG-026/030/031/033 regression | Step mode ไม่ทำให้ bug เดิมกลับมา | Low 180.00 (ฟอร์มเปิด), 99,999,999.00, 13.00 | X: แตะช่องยอด→แตะที่อื่น · พิมพ์ค่าเดิม · Tab ทั้งใบ 24 stops · 390, 320, 390/200%, 768 | ยัง pending · focus ไม่อยู่ใต้ footer · ไม่ตก body · h-scroll 0 | P1 | exploratory | RC BUG-026/030/033 | **Pass** — pending ทุกทาง · ใต้ footer 0 · body 0 · h-scroll 0 · 200% light/dark ปุ่มอยู่ในจอ | 2026-12-30 |
| TC-257 | OMX-060b AC5 (desktop) | ≥ 1024px คง list | 5 สลิป | X: 1280×900 light/dark · axe | ไม่มีแถบ · ทุกใบบนจอ · footer เดิม | P1 | exploratory | RC "desktop keeps the list" | **Pass** — strip ไม่แสดง · การ์ดแสดงพร้อมกัน · footer "ไปใบที่ยังไม่ตรวจ (n)" + "บันทึก 0 รายการ" · axe 0 | 2026-12-30 |
| TC-258 | OMX-012a / 061 AC3 | การ์ด Review ไม่ตัดข้อความที่ 200% | 5 สลิป | X: `scrollWidth > clientWidth` ของ `.metaLine` × 320/360/390/1280 × 100/200% × TH/EN | ไม่มีบรรทัดถูกตัด | P3 | exploratory | — | **Fail → BUG-038 (Low)** — 200% ที่ 320–390: หมวด + วันที่·เวลา ถูกตัดแข็ง (เวลาหาย) · 100% และ 1280 ผ่าน · น่าจะมีก่อน PR #5 | 2026-12-30 |
| TC-259 | OMX-062/058/060b | CI + local ทั้งหมด @ `68af4a5` | — | `npm run ci` · `PW_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` (config ชั่วคราว port 4179 แล้วลบ) | ✓ | P1 | CI | ทั้งหมด | **Pass** — `npm run ci` ✓ (Vitest 570 + 1 skipped, contrast 80 คู่, size 179.6 KB gz) · e2e ทุก project **180 passed / 72 skipped / 0 failed** (11.3 นาที, รวม real-ocr + screens) · หมายเหตุ: e2e ไม่จับ BUG-036 (ไม่มี assertion ว่ายอดมองเห็นเมื่อเปิดใบ) | 2026-12-30 |

## OMX-057 AC1b — สลิปจริงรอบ 2 (n = 17) @ `68af4a5`

> รูป, OCR ดิบ และ ground truth อยู่ในเครื่องเท่านั้น (git-ignored) · OCR ด้วย engine + preprocess ของแอปใน Chrome แล้วเข้า `parseSlip` · ไม่ผ่าน UI

| ID | Story | Title | Expected | Prio | Type | Result | Run date |
|---|---|---|---|---|---|---|---|
| TC-260 | OMX-057 AC1b | Krungthai NEXT 5 ใบ (เติม G-Wallet ทั้งหมด) | ยอดผิด 0 · field ถูก | P1 | real slip | **Pass** — type/amount/date/time/payee/category 5/5 ทุก field | 2026-12-30 |
| TC-261 | OMX-057 AC1b | PaoTang 9 ใบ (ร้านค้า 8, สลาก 1) | ยอดผิด 0 · field ถูก | P1 | real slip | **Fail → BUG-040/042/043** — amount 8/9 (ผิด 1), date 4/9, time 6/9, payee 0/9, category 9/9 | 2026-12-30 |
| TC-262 | OMX-057 AC1b | Krungsri 3 ใบ (โอน) | ยอดผิด 0 · field ถูก | P1 | real slip | **Fail → BUG-041/045** — amount 3/3, date 0/3, payee 3/3, category 1/3 | 2026-12-30 |
| TC-263 | OMX-057 / 066 | เติมเงินแล้วจ่ายข้ามแอปไม่ถูกนับซ้ำ | นับเป็นรายจ่ายครั้งเดียว | P1 | วิเคราะห์จากผล parse | **Fail → BUG-044** | 2026-12-30 |
| TC-264 | OMX-057 | Control: OCR ใหม่จากรูป r01–r16 ด้วย harness เดียวกัน | เท่ากับ BASELINE | P1 | real slip | **Pass** — amount 15/16, ยอดผิด 0, date 16/16 | 2026-12-30 |

## OMX-065 + BUG-035/036/039/040/046 @ `dece712`

> สลิปสังเคราะห์ใน UI · สลิปจริงวัดนอก UI และอยู่ในเครื่องเท่านั้น · TC-265–269 รันที่ `9bc5082`, โค้ดส่วนนั้นไม่เปลี่ยนถึง `dece712`

| ID | Story | Title | Expected | Prio | Type | Result | Run date |
|---|---|---|---|---|---|---|---|
| TC-265 | OMX-065 AC1 | ไม่มีข้อความ/ปุ่ม Google Photos: 5 หน้า + เมนูเพิ่ม × TH/EN × 320/390/1280 + แถบออฟไลน์ | 0 | P1 | exploratory + e2e | **Pass** — 0 · axe หน้าเพิ่มสลิป 0 (เหลือแค่ "Excel / Google Sheets" ในตัวเลือก CSV ซึ่งไม่เกี่ยว) | 2026-12-30 |
| TC-266 | OMX-065 / 001 | เลือกหลายรูปจากเครื่อง ทั้งหน้าเพิ่มสลิปและเมนูเพิ่ม: 1, 20, 21, 25 รูป, ไฟล์ปนกัน, กดยกเลิก | รับ ≤ 20, เกินแจ้งจำนวน | P1 | exploratory | **Pass** — "ข้าม 1 ไฟล์: เกิน 20 รูป 1" · PDF และรูปซ้ำถูกข้ามพร้อมเหตุผล · ไม่มี `capture` | 2026-12-30 |
| TC-267 | OMX-065 AC7 | ข้อมูลเดิมและ backup เก่า (`omnitrix-money`, `spendy-money`) รวม field `origin: google` | โหลด/นำเข้าครบ | P1 | exploratory + unit | **Pass** | 2026-12-30 |
| TC-268 | OMX-065 AC3/AC5 | CSP + network ของ flow เต็มด้วย OCR จริง (สลิปสังเคราะห์) | request ภายนอก 0 | P1 | exploratory | **Pass** — 0 · ยิงไป Google 3 ปลายทางถูก CSP บล็อก · OCR อ่านและบันทึก 65.00, 1,385.00 ถูก | 2026-12-30 |
| TC-269 | OMX-065 AC2/4/6/8 | โค้ด, config/CI, ขนาด, เอกสาร | ไม่มี Google Photos ค้าง · ≤ 179.6 KB | P2 | review | **Pass** — 177.8 KB · ADR-0004 มี · *สังเกต:* `scripts/record-demo.cjs` และ `design/mockups.html` ยังพูดถึง Google Photos | 2026-12-30 |
| TC-270 | OMX-065 AC5 | HAR บน live หลัง deploy | ไม่มี request ไป Google | P1 | live | **Not run** — รอ deploy | — |
| TC-271 | BUG-036 | ยอดในปุ่ม = ยอดในกล่อง = ยอดที่บันทึก รวมหลังแก้ยอด, กรอกยอด, ใบซ้ำ | ตรงกันเสมอ | P1 | exploratory | **Pass** — 3 จอ (ใส่ค่าด้วย `fill`; พิมพ์ทีละตัว = TC-276) | 2026-12-30 |
| TC-272 | BUG-036/047 | ยอดและภาพเหนือ footer: 390×844, 320×640, 412×915 × 100/200% × TH/EN × light/dark × 5 สถานะ × ภาพปกติ/ยาว + ใบถัดไป/ย้อนกลับ/หมุนจอ/ภาพช้า | เห็นยอดก่อนยืนยัน | P1 | exploratory | **Pass** — แนวตั้ง 100%: 192/192 เห็นยอดและภาพเต็ม · 200%: 96/192 เห็นในกล่อง ที่เหลือยอดอยู่ในปุ่ม · แนวนอน: ยอดอยู่ในปุ่มเท่านั้น · คำเตือนถูกบัง → BUG-047 | 2026-12-30 |
| TC-273 | BUG-035 | Sidebar + Home ที่ 1024/1280 × 100/200% × TH/EN | ไม่ถูกตัด | P2 | exploratory | **Pass** | 2026-12-30 |
| TC-274 | BUG-039 | ชื่อบุคคล "วัด…", ทัวร์นาเมนต์, ที่พักใจ, ห้องอาหารโรงแรม + positive 7 แบบ | ไม่มี false positive | P1 | exploratory | **Pass** 18/18 | 2026-12-30 |
| TC-275 | BUG-040 | จำนวนใบไม่ใช่ยอด (12 แบบ) + ratchet 16 + 17 ใบ | ยอดผิดเงียบ 0 | P1 | exploratory + real slip | **Pass** — PaoTang amount 9/9 · 33 ใบ ยอดผิด 0 · field อื่นไม่ถอย | 2026-12-30 |
| TC-276 | OMX-060b | แก้ยอดโดยพิมพ์ทีละตัว: ใบแรก, ไม่มียอด, ใบเดียว × 390/320/1280 | อยู่ใบเดิม ได้ 180.00 | P1 | e2e | ~~Fail → BUG-046~~ **Pass @ `7109d2c`** (TC-278) · เดิมที่ `dece712` — มือถือได้ 1.00 แล้วเด้งไปใบถัดไป · desktop ผ่าน | 2026-12-30 |
| TC-277 | ทั้งหมด | `npm run ci` + e2e เต็มชุด @ `dece712` | ผ่าน | P1 | CI | **Pass** — Vitest 606 + 1 skipped · e2e 252 passed / 144 skipped / 0 failed (ก่อนเพิ่ม test BUG-046) | 2026-12-30 |
| TC-278 | BUG-046 | พิมพ์ทีละตัว (ไม่ใช้ `fill`) 18 แบบ: ใบแรก/กลาง/สุดท้าย/ใบเดียว/ไม่มียอด, 13→180, ลบแล้วพิมพ์ใหม่, ทศนิยม, แก้หลังยืนยัน, แก้ใบที่ข้าม, ใบซ้ำ 2 แบบ × 390/320/412/1280 × TH/EN × light/dark | ยอดบนปุ่ม = ยอดใน localStorage · จำนวนยืนยันถูก · บันทึกไม่ได้ถ้ายังไม่ยืนยัน | P1 | exploratory | **Pass** — 287/288 ในรอบเดียว ยอดผิด 0 · อีก 1 (320 TH light) script หาปุ่มบันทึกไม่เจอ ไม่ได้บันทึกอะไร · รันซ้ำเคสนี้ที่ 320 ผ่าน 40/40 ไม่พบสาเหตุแน่ชัด | 2026-12-30 |
| TC-279 | BUG-046 | Control: script เดียวกันบน build `dece712` (390 TH light) | ต้องจับ bug เดิมได้ | P1 | exploratory | **Pass** — ล้ม 15/18 ตามคาด | 2026-12-30 |
| TC-280 | BUG-037 | เปิด Review ขณะ OCR ยังอ่าน 8 ใบ: ใบไม่มียอดเปิดฟอร์มเอง, ใบที่ผู้ใช้พับ/เปิดคงเดิม, จอไม่เด้ง × 390/320/412 × TH/EN × light/dark | ตามนั้น | P2 | exploratory | **Pass** 12/12 | 2026-12-30 |
| TC-281 | OMX-066a | ไม่เปิด `#/sync`: เทียบข้อความและ pixel ของ Home, Settings, Add กับ `dece712` (390/1280 × TH/EN × light/dark × มี/ไม่มีข้อมูล) | เหมือนเดิม ไม่มี IndexedDB/flag/picker | P1 | exploratory | **Pass** 16/16 | 2026-12-30 |
| TC-282 | OMX-066a | Krungsri/PaoTang ล็อก ทั้งเลือก Pictures และเลือกทีละโฟลเดอร์ · สลิปจาก sync เริ่มเป็นรอยืนยันทุกใบ บันทึกไม่ได้ก่อนยืนยัน | ตามนั้น | P1 | exploratory | **Pass** 7/7 | 2026-12-30 |
| TC-283 | OMX-066a | ลบข้อมูลทั้งหมดระหว่างดึง 11 จังหวะ (0–3000 ms) แล้วกลับมาที่แท็บ/reload | ไม่กลับมา | P1 | exploratory | **Pass** 11/11 | 2026-12-30 |
| TC-284 | OMX-066a | เลือกรูปเดียวกันเองพร้อม sync 8 จังหวะ → บันทึก → เปิดแอปใหม่ | ไม่ซ้ำ ไม่กลับมา | P1 | exploratory | **Pass** 8/8 · request ออกนอก origin 0 ทุกรอบ | 2026-12-30 |
| TC-285 | OMX-066a | Chrome บน Android จริง (S25 Ultra): เลือกโฟลเดอร์, ถามสิทธิ์ซ้ำ | — | P1 | อุปกรณ์จริง | **Not run** — ต้องใช้เครื่องผู้ใช้ (`docs/dev/omx-066a-s25-test.md`) | — |
| TC-286 | ทั้งหมด | unit, typecheck, lint, format:check, build + e2e เต็มชุด + CI @ `7109d2c` | ผ่าน | P1 | CI | **Pass** — Vitest 630 + 1 skipped · e2e 312 passed / 176 skipped / 0 failed · CI PR #6 run `52803367219` success | 2026-12-30 |

## Execution totals (2026-12-30 — OMX-065 @ `dece712`)

| Result | Count | Δ |
|---|---|---|
| Pass | **221** | +11 ใหม่, +1 TC-242 (BUG-035), +1 TC-249 (BUG-039), +1 TC-252 (BUG-036) · −2 TC-013/014 Obsolete |
| Fail | **7** | +1 TC-276 · −3 |
| Blocked | **4** | −3 TC-015–017 |
| Not run | **3** | +1 TC-270 |
| Obsolete | **5** | TC-013–017 |
| **Total** | **240** | +13 |

### Execution totals (2026-12-30 — หลัง OMX-057 AC1b)

| Result | Count | Δ จาก QA ของ PR #5 |
|---|---|---|
| Pass | **209** | +2 — TC-260, 264 |
| Fail | **9** | +3 — TC-261, 262, 263 |
| Blocked | **7** | 0 |
| Not run | **2** | 0 |
| **Total** | **227** | +5 |

### Execution totals (2026-12-30 — QA ของ PR #5 @ `68af4a5`)

| Result | Count | Δ จาก 17 ธ.ค. (`3af5ff0`) |
|---|---|---|
| Pass | **207** | +13 — ใหม่ TC-243–248, 250, 251, 253, 254, 256, 257, 259 |
| Fail | **6** — TC-045 (BUG-007) · TC-242 (BUG-035) · TC-249 (BUG-039 Medium) · TC-252 (**BUG-036 High**) · TC-255 (BUG-037) · TC-258 (BUG-038) | +4 |
| Blocked | **7** — เหมือนเดิม | 0 |
| Not run | **2** — TC-142 · TC-201 | 0 |
| **Total** | **222** | +17 (TC-243–259) |

### Execution totals (2026-12-17 — ยืนยัน BUG-033/034 @ `3af5ff0`)

| Result | Count | Δ จาก 16 ธ.ค. ดึก (`523cece`) |
|---|---|---|
| Pass | **194** | +3 — Fail → Pass: TC-236, 237 · ใหม่ TC-241 |
| Fail | **2** — TC-045 (BUG-007 Low) · TC-242 (BUG-035 Low, มีก่อนแล้ว) | −1 |
| Blocked | **7** — เหมือนเดิม | 0 |
| Not run | **2** — TC-142 · TC-201 (รอ merge) | 0 |
| **Total** | **205** | +2 (TC-241–242) |

> Automated (2026-12-17, `3af5ff0`): local `npm run ci` ✓ Vitest **494 passed + 1 skipped** · CI run `49872982282` ✓ 5 job · local e2e ทุก project **179 passed / 65 skipped / 0 failed**

### Execution totals (2026-12-16 ดึก — final QA before merge @ `523cece`)

> นับจากแถวในตาราง (convention เดิม)

| Result | Count | Δ จาก 16 ธ.ค. ค่ำ (`786d22e`) |
|---|---|---|
| Pass | **191** | +12 — Fail → Pass: TC-194, 224, 225, 226 · ใหม่ TC-231–235, 238–240 |
| Fail | **3** — TC-045 (BUG-007 Low) · TC-236 (BUG-033 Medium) · TC-237 (BUG-034 Low) | −2 |
| Blocked | **7** — เหมือนเดิม | 0 |
| Not run | **2** — TC-142 · TC-201 (รอ merge) | 0 |
| **Total** | **203** | +10 (TC-231–240) |

> Automated (2026-12-16 ดึก, `523cece`): local `npm run ci` ✓ Vitest **494 passed + 1 skipped** · CI run `49864934371` ✓ ทุก job · local e2e ทุก project **169 passed / 55 skipped** · `qa.spec.ts`: ลบ `test.fail` BUG-030/031/032 · เพิ่ม `test.fail` BUG-033 (desktop) / BUG-034 (mobile)

<details><summary>Execution totals 2026-12-16 ค่ำ (`786d22e`)</summary>

### Execution totals (2026-12-16 ค่ำ — re-test 061/064/060a @ `786d22e`)

> นับจากแถวในตาราง (convention เดิม)

| Result | Count | Δ จาก 16 ธ.ค. (060a @ `3f044e9`) |
|---|---|---|
| Pass | **179** | +14 — Fail → Pass: TC-197, 205, 208, 215 · ใหม่ TC-218–223, 227–230 |
| Fail | **5** — TC-045 (BUG-007 Low) · TC-194 (BUG-023 Low, reopened) · TC-224 (BUG-031 Medium) · TC-225 (BUG-030 Medium) · TC-226 (BUG-032 Low) | −1 |
| Blocked | **7** — เหมือนเดิม | 0 |
| Not run | **2** — TC-142 · TC-201 (รอ merge) | 0 |
| **Total** | **193** | +13 (TC-218–230) |

> Automated (2026-12-16 ค่ำ, `786d22e`): local `npm run ci` ✓ Vitest **494 passed + 1 skipped** (22 files), coverage lines 98.72%, initial JS 175.7 KB gz · CI run `49854451658` ✓ ทุก job · local e2e ทุก project **150 passed / 40 skipped** · `qa.spec.ts` +3 `test.fail` (BUG-030/031/032)

</details>

<details><summary>Execution totals 2026-12-16 (OMX-060a @ `3f044e9`)</summary>

### Execution totals (2026-12-16 — Sprint 3 Day 1: OMX-060a @ `3f044e9`)

> นับจากแถวในตาราง (convention เดิม)

| Result | Count | Δ จาก 16 ธ.ค. เช้า (061/064) |
|---|---|---|
| Pass | **165** | +13 — TC-202, 203, 204, 206, 207, 209, 210, 211, 212, 213, 214, 216, 217 |
| Fail | **6** — TC-045 (BUG-007 Low) · TC-194 (BUG-023 Medium) · TC-197 (BUG-022 Low) · **TC-205 (BUG-026 High)** · TC-208 (BUG-028 Low) · TC-215 (BUG-027 Medium) | +3 |
| Blocked | **7** — เหมือนเดิม | 0 |
| Not run | **2** — TC-142 · TC-201 (รอ merge) | 0 |
| **Total** | **180** | +16 (TC-202–217) |

> Automated (2026-12-16, `3f044e9`): local `npm run ci` ✓ Vitest **476 passed + 1 skipped** (19 files), coverage lines 98.72%, initial JS 174.8 KB gz ≤ 300 · CI run `49702896037` ✓ ทุก job · local e2e (system Chrome) ทุก project **128 passed / 28 skipped** (ไม่มี flaky รอบนี้)

</details>

<details><summary>Execution totals 2026-12-16 เช้า (061/064 @ `76a1766`)</summary>

### Execution totals (2026-12-16 — 061/064 @ `76a1766`)

> นับจากแถวในตาราง (convention เดิม)

| Result | Count | Δ จาก 15 ธ.ค. |
|---|---|---|
| Pass | **152** | +8 — TC-191 (Fail → Pass) · ใหม่ TC-192, 193, 195, 196, 198, 199, 200 |
| Fail | **3** — TC-045 (BUG-007 Low) · TC-194 (BUG-023 Medium) · TC-197 (BUG-022 Low) | +1 |
| Blocked | **7** — เหมือนเดิม | 0 |
| Not run | **2** — TC-142 · TC-201 (รอ merge) | +1 |
| **Total** | **164** | +10 (TC-192–201) |

> Automated (2026-12-16): local `npm run ci` ✓ Vitest **463 passed + 1 skipped** (19 files), `actions:check` 26 refs, initial JS 173.4 KB gz ≤ 300 · CI run `49699995586` ✓ ทุก job, E2E 112 passed / 26 skipped · local e2e (system Chrome) ทุก project 114 passed / 26 skipped (รอบแรก 113 + 1 flaky = BUG-025) · benchmark accuracy ไม่เปลี่ยน (ไม่ commit `benchmark-results.json`)

</details>

<details><summary>Execution totals 2026-12-15 (Sprint 2 final QA: PR #3 @ `2999f61` + OMX-048 บน live)</summary>

### Execution totals (2026-12-15 — Sprint 2 final QA: PR #3 @ `2999f61` + OMX-048 บน live)

> นับจากแถวในตาราง (สคริปต์นับคอลัมน์ Result ทุกแถว `| TC-…`; "Partial" ที่ยังมีส่วน Blocked นับเป็น Blocked ตาม convention เดิม)

| Result | Count | Δ จาก 14 ธ.ค. |
|---|---|---|
| Pass | **144** | +8 — TC-139 (Blocked → Pass, LCP Pages) · TC-163, TC-180 (Fail → Pass, category 9/14) · ใหม่ TC-186, 187, 188, 189, 190 |
| Fail | **2** — TC-045 (BUG-007 Low) · TC-191 (BUG-021 Low, `live` project ในเครื่อง) | −1 (TC-163, TC-180 → Pass · TC-191 ใหม่) |
| Blocked | **7** — B2: TC-015, 016, 017 · อุปกรณ์จริง: TC-008 (iOS / กล้อง), TC-135 (screen reader + 200% zoom — Lighthouse a11y Pages ✅ แล้ว), TC-141 · partial: TC-118 (Excel จริง) | −1 (TC-139) |
| Not run | 1 — TC-142 | 0 |
| **Total** | **154** | +6 (TC-186–191) |

> Automated (2026-12-15): `realSlips.test.ts` 3/3 (รวมเคส raw-only "redaction is neutral") · local `npm run ci` ✓ Vitest **464/464** (19 files), coverage lines 98.72%, initial JS 173.1 KB gz ≤ 300 · CI PR #3 run `49582728678` (pull_request) + `49582719338` (push) @ `2999f61` ✓ ทุก job, E2E 92 passed / 6 skipped · local e2e (system Chrome) mobile + desktop + real-ocr 94 passed / 6 skipped, `live` 1 failed (BUG-021) · benchmark 31 ภาพ type 100 / amount 96.8 / category 100 / date 100 / time 100 · payee 20/31 (64.5%), CER 0.283 = เท่าเดิม

</details>

<details><summary>Execution totals 2026-12-14 (PR #3 re-test + หมวดที่ผู้ใช้ยืนยัน)</summary>

| Result | Count | Δ จาก 23 พ.ย. ค่ำ |
|---|---|---|
| Pass | **136** | +3 (TC-175, TC-176 Fail → Pass · TC-185 ใหม่) −2 (TC-163, TC-180 Pass → Fail) |
| Fail | **3** — TC-045 (BUG-007 Low) · **TC-163** + **TC-180** (category 7/14 < 60% หลังผู้ใช้ยืนยันหมวด → BUG-017 Medium, BUG-018 Low) | 0 |
| Blocked | **8** — เหมือนเดิม (TC-008 มีหลักฐาน Android บางส่วนแล้ว — iOS ยังไม่ทดสอบ) | 0 |
| Not run | 1 — TC-142 | 0 |
| **Total** | **148** | +1 |

> Automated (2026-12-14, `b562566` + QA): Vitest local **427/427** ก่อนแก้ fixture ของ QA (`npm run ci` ✓) · CI run `49235497755` (pull_request) + `49235491979` (push) ✓ ทุก job, E2E 92 passed · local e2e (system Chrome) mobile + desktop + real-ocr **92 passed / 6 skipped** · benchmark 31 ภาพ type 100 / amount 96.8 / category 100 / date 100 / payee 20/31

</details>

<details><summary>Execution totals 2026-11-23 ค่ำ (PR #3 verification)</summary>

**2026-11-23 ค่ำ: PR #3 verification**

| Result | Count | Δ จาก Day 1 |
|---|---|---|
| Pass | **135** | +14 — TC-163 (Fail → Pass) · ใหม่ TC-170–174, 177–184 (13) · TC-138 ยืนยัน PR trigger (นับ Pass อยู่แล้ว) |
| Fail | **3** — TC-045 (BUG-007 Low) · **TC-175** (Layer B template ภาพใหม่ยังไม่ทำ — 049 AC7 / 050a AC7 / 050b AC6) · **TC-176** (049 AC11 promote qaGolden บางส่วน) | +1 |
| Blocked | **8** — เหมือน Day 1 | 0 |
| Not run | 1 — TC-142 | 0 |
| **Total** | **147** | +15 |

> Automated: Vitest **414/414** local (`npm run ci` ✓; CI 413 + 1 skipped = เคส raw-only) · Playwright local (system Chrome) mobile + desktop 89 passed / 5 skipped, real-ocr 2 passed · CI run `45223158558` ✓ ทุก job (E2E 91 passed, ไม่มี retry/flaky)

</details>

<details><summary>Execution totals Day 1 (live verification + OMX-042)</summary>

**Sprint 2 Day 1: live verification + OMX-042**

| Result | Count | Δ จาก Day 0 |
|---|---|---|
| Pass | **121** | +1 — TC-137 (deploy + live smoke) · TC-126 ตอนนี้ Pass บน Pages ด้วย (เดิมนับ Pass จาก local แล้ว) |
| Fail | **2** — TC-045 (BUG-007 Low) · TC-163 (Layer C **n = 16** → BUG-009/010/011 High, BUG-013/014 Medium, BUG-012/015 Low) | 0 |
| Blocked | **8** — B2: TC-015, 016, 017 · อุปกรณ์จริง/เครื่องมือ: TC-008, 135 *(local interim)*, 141 · partial: TC-118 (Excel จริง), TC-139 (มีค่า LCP จริงบน Pages แบบ desktop/ไม่ throttle — ยังไม่ใช่ Lighthouse mobile ×3) | −1 |
| Not run | 1 — TC-142 | 0 |
| **Total** | **132** | |

> Automated: Vitest **212/212** (+3 tests `realSlips.test.ts`; เคส "redaction is neutral" รันเฉพาะเครื่องที่มี `ocr-raw.local.json` — CI จะ skip) · CI run `45208481550` ✓ ทุก job

</details>

<details><summary>Execution totals Day 0 (2026-11-23)</summary>


| Result | Count | Δ จาก 2026-11-13 |
|---|---|---|
| Pass | 120 (รวม 7 เคสที่ Pass หลังแก้ BUG-001/002/003/004/005/006/008 และ re-test) | +2 — TC-138 (CI on push), TC-149 (gitleaks) |
| Fail | 2 — TC-045 (BUG-007 Low, backlog / known limitation) · TC-163 (Layer C interim n = 3 → BUG-010 High / BUG-009 High) | +1 — TC-163 |
| Blocked | 9 — B3 (Pages ยังไม่เปิด): TC-137, 139 *(มีผล local interim)* · B2 (Google Client ID): TC-015, 016, 017 · อุปกรณ์จริง/เครื่องมือ: TC-008 (+B3), 135 (+B3, มีผล local interim), 141 · partial: TC-118 (BOM Pass / Excel จริง Blocked) | −3 |
| Not run | 1 — TC-142 (1,000 rows perf, ต้องอุปกรณ์อ้างอิง) | 0 |
| **Total** | **132** | |

> นับตามแถวในตาราง (TC ที่ "Pass (after fix)" = Pass หลัง re-test; "Partial" ที่ยังมีส่วน Blocked นับเป็น Blocked ตาม convention เดิมของ TC-149). Automated run counts (re-test 2026-11-13): Vitest 209/209 · Playwright 93 passed / 5 skipped (by design) / 0 failed · CI บน GitHub (run `43827185503`, 2026-11-23): ทุก job ของ `ci.yml` ✓

</details>

<details><summary>Execution totals เดิม (2026-11-13)</summary>

| Result | Count |
|---|---|
| Pass | 118 |
| Fail | 1 — TC-045 |
| Blocked | 12 — B1: TC-137, 138, 139 · B2: TC-015, 016, 017 · อุปกรณ์จริง/เครื่องมือ: TC-008, 118, 135, 141 · data (Layer C): TC-163 · partial: TC-149 |
| Not run | 1 — TC-142 |
| **Total** | **132** |

</details>
