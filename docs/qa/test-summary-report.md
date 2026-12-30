# Test Summary Report — Omnitrix Money MVP_0001 (Sprint 1)

> Owner: QA · 2026-11-13 (Sprint 1 Day 4) · **Final — re-test after Dev fixes `a1249eb..8c779d0`** · Build: local `main` (ไม่ได้ push — B1) served by `vite preview`, Chromium 1243, TZ Asia/Bangkok
> อ้างอิง: [`test-plan.md`](test-plan.md) · [`test-cases.md`](test-cases.md) · [`bug-report.md`](bug-report.md) · UAT criteria: [`grooming/sprint-1-qa.md` §5](../agile/grooming/sprint-1-qa.md)

> **อัปเดต 2026-12-30 (Sprint 3 — QA ของ PR #5 @ `68af4a5`):** → [§19](#19-sprint-3--qa-ของ-pr-5-062058060b) (**Pass 207 / Fail 6 / Blocked 7 / Not run 2**, 222 TC) · **OMX-062 ✅ Pass** · **OMX-058 ✅ Pass** (BUG-039 Medium follow-up) · **OMX-060b ❌ Fail — BUG-036 High** (ยอดที่จะบันทึกอยู่ใต้ footer เมื่อเปิดสลิปบนมือถือ) · สลิปจริง category 11/16, field อื่นไม่ถอย

> **อัปเดต 2026-12-17 (Sprint 3 — ยืนยัน BUG-033/034 @ `3af5ff0`):** → [§18](#18-sprint-3--ยืนยัน-bug-033034) (**Pass 194 / Fail 2 / Blocked 7 / Not run 2**, 205 TC) · CI ✅ · **OMX-060a ✅ พร้อม merge** · 061/064 ✅ คงเดิม · BUG-035 (Low, มีก่อนแล้ว) ไม่ block

> **อัปเดต 2026-11-23 (Sprint 2 Day 0):** re-run 12 TC ที่ Blocked → ดู [§7](#7-sprint-2-day-0--blocked-re-run-2026-11-23) — ตัวเลขล่าสุด **Pass 120 / Fail 2 / Blocked 9 / Not run 1**; recommendation เปลี่ยนเป็น **NOT READY for UAT** (BUG-009/010 High + B3). §1–§6 ด้านล่างคงไว้เป็นผล Sprint 1 (2026-11-13)

> **อัปเดต 2026-11-23 (Sprint 2 Day 1):** live verification บน Pages → [§8](#8-sprint-2-day-1--live-verification-2026-11-23) (**Pass 121 / Fail 2 / Blocked 8 / Not run 1**; OMX-028 ผ่าน AC2–AC5, AC1 รอหลักฐาน failing PR · OMX-048 **ยังไม่ผ่าน** AC1–AC3) · OMX-042 สลิปจริง n = 16 → [§9](#9-omx-042--real-slip-accuracy-n16) (category 0/9 ใบที่หมวดชัดเจน, payee 0/16, BUG-011 … 015) · recommendation ยัง **NOT READY for UAT**

> **อัปเดต 2026-11-23 (Sprint 2 Day 1 ค่ำ — PR #3 verification):** → [§11](#11-sprint-2--pr-3-verification-2026-11-23) (**Pass 135 / Fail 3 / Blocked 8 / Not run 1**, 147 TC) · CI PR #3 ✅ · สลิปจริง raw = redacted = ที่ Dev รายงาน (payee 12/16, ชื่อผู้โอน 0/16, category ใบชัด 6/9, amount 15/16, ยอดผิดแบบเงียบ 0, date 16/16) · QA pass: OMX-051, 053, 054, **028** · ไม่ผ่าน: 049/050a/050b (Layer B template ภาพใหม่ + promote fixture ตาม AC) · OMX-048 รอ merge PR #2 + dispatch

> **อัปเดต 2026-12-14 (PR #3 re-test + หมวดที่ผู้ใช้ยืนยัน):** → [§12](#12-pr-3-re-test-และหมวดที่ผู้ใช้ยืนยัน-2026-12-14) (**Pass 136 / Fail 3 / Blocked 8 / Not run 1**, 148 TC) · CI ✅ · 049 ✅ 050b ✅ · **050a ❌ category สลิปจริง 7/14 < 9/14** (BUG-017/018) · BUG-016 Closed → BUG-019 (Low) · หลักฐาน live ก่อน PR #3: ยอดถูก 1/5 (BUG-011)

> **อัปเดต 2026-12-16 ดึก (Sprint 3 — final QA before merge @ `523cece`):** → [§17](#17-sprint-3--final-qa-before-merge) (**Pass 191 / Fail 3 / Blocked 7 / Not run 2**, 203 TC) · CI ✅ ไม่มี Node 20 · **OMX-061 ✅ พร้อม merge · OMX-064 ✅ พร้อม merge · OMX-060a ❌ ยังไม่พร้อม** — เหลือ BUG-033 (Medium, desktop focus ใต้ sticky footer — fix เล็ก) · BUG-034 (Low) ไม่ block

> **อัปเดต 2026-12-16 ค่ำ (Sprint 3 — re-test 061/064/060a @ `786d22e`):** → [§16](#16-sprint-3--re-test-061064060a) (**Pass 179 / Fail 5 / Blocked 7 / Not run 2**, 193 TC) · CI ✅ · **OMX-064 ✅** · **OMX-060a ✅ Pass (มีเงื่อนไข)** — BUG-026 High ปิด, AC1–AC7 ผ่าน; ใหม่ BUG-031 (Medium, focus หลัง "ข้าม") + BUG-030 (Medium, footer 200%) · **OMX-061 ❌ เหลือ 1 จุด** — BUG-023 Add ระหว่างอ่านสลิป EN 200% = 415px (Low) · BUG-032 (Low)

> **อัปเดต 2026-12-16 (Sprint 3 Day 1 — OMX-060a @ `3f044e9`):** → [§15](#15-sprint-3-day-1--omx-060a) (**Pass 165 / Fail 6 / Blocked 7 / Not run 2**, 180 TC) · CI ✅ · **OMX-060a ❌ ส่งกลับ Dev** — แค่ focus/blur ช่องยอดก็นับว่ายืนยัน → 13.00 (จริง 180) บันทึกได้ (**BUG-026 High**) + 200% ปุ่มถูกตัด (BUG-027 Medium) · BUG-028 Low · BUG-029 UX → PO/Designer · a11y/contrast ✅

> **อัปเดต 2026-12-16 (Sprint 3 Day 1 — OMX-061/064 บน `feat/s3-dev-061-064` @ `76a1766`):** → [§14](#14-sprint-3-day-1--061064) (**Pass 152 / Fail 3 / Blocked 7 / Not run 2**, 164 TC) · CI ✅ ไม่มี annotation Node 20 · **OMX-064 ✅ Pass** (deploy/post-deploy ตรวจหลัง merge) · **OMX-061 ❌ ส่งกลับ Dev** — AC2 ภาษา EN ยังล้น (BUG-023 Medium) + ไทล์ Home ตัดกลางตัวเลข (BUG-022 Low) · BUG-019/020/021 Fixed in branch
## 1. Recommendation

### ✅ GO for UAT — **conditional**

Functional quality ของ build พร้อมสำหรับ UAT: bug ที่พบ 8 ตัว ปิดแล้ว 7 (เหลือ BUG-007 Low = known limitation), ไม่มี Critical/High/Medium ค้าง, ทุก Must TC ที่รันได้ผ่าน 100% บน 320/375/1280px TH/EN light/dark, OCR benchmark ผ่าน gate ทุกตัวด้วย margin กว้าง. แต่ **UAT จะเริ่มได้จริงเมื่อเงื่อนไขต่อไปนี้ครบ** (ส่วนที่ยังไม่ครบเป็น *Blocked* ไม่ใช่ Fail):

| # | Condition (ต้องครบก่อนเริ่ม UAT) | Owner | Ref |
|---|---|---|---|
| C1 | **B1 ปิด** — push `main`, deploy Pages สำเร็จ, CI เขียว, QA รัน post-deploy smoke + e2e บน Pages URL (`E2E_BASE_URL`) + Lighthouse (LCP, a11y ≥ 90) | PO → Dev → QA | Entry #1–3, #7 |
| C2 | **B2** — ตั้ง `VITE_GOOGLE_CLIENT_ID` + test users แล้ว QA รัน TC-015/016/017 **หรือ** PO ตัดสินเป็นลายลักษณ์อักษรว่า UAT รอบนี้ทำในสถานะ "Not configured" | PO | Entry #8 |
| C3 | PO ยอมรับ BUG-007 (Low) + O1–O3, O5 เข้า known-issues list ของ UAT pack | PO | Entry #4 |
| C4 | Freeze build (tag/SHA) + UAT pack (scenario, synthetic slip set จาก `tests/fixtures/slips/images`, known-issues = bug ที่ Open + O1–O3) | PO + QA | Entry #2, #9 |
| C5 | Smoke บน Tier 1 จริง: Android Chrome + iOS Safari (ยังไม่ได้ทดสอบ — sandbox มีแค่ Chromium) | QA | Exit #5 |

**No-Go triggers:** ถ้า Pages deploy ล้ม/เปิดไม่ได้, หรือ smoke บน Pages / Tier 1 เจอ Critical/High → No-Go จนกว่าจะแก้

## 2. Execution results

### 2.1 Test cases ([test-cases.md](test-cases.md))

| Result | Count | % |
|---|---|---|
| Pass | 118 | 89.4% |
| Fail | 1 | 0.8% |
| Blocked | 12 | 9.1% |
| Not run | 1 | 0.8% |
| **Total** | **132** | |

- **Must stories:** ทุก TC ที่รันได้ = **Pass 100%** (TC-069, TC-120 ผ่านหลัง Dev fix BUG-006/003); Fail เดียวคือ TC-045 (OMX-007 เลขไทยบนรูป → BUG-007 Low)
- **Blocked** = B1 (Pages/CI/Lighthouse), B2 (Google OAuth จริง), อุปกรณ์จริง/screen reader/Excel, Layer C real slips — ไม่ใช่ข้อบกพร่องของ build

### 2.2 Automated suites (final regression run หลัง Dev fix BUG-003/006/008, 2026-11-13)

| Command | Result |
|---|---|
| `npm run lint` | ✅ 0 errors / 0 warnings |
| `npm run typecheck` | ✅ |
| `npm run format:check` · `npm run i18n:check` | ✅ · ✅ 345 keys TH/EN parity |
| `npm test` (Vitest) | ✅ **209 / 209** (10 files; QA Layer A 35 fixtures, ไม่มี `it.fails` เหลือ) |
| `npm run build` · `size:check` | ✅ initial JS **170.2 KB gz** (limit 300) |
| `npm run e2e` (mobile 375 + desktop 1280 + screens + real-ocr) | ✅ **93 passed, 5 skipped, 0 failed** (skip = TC-085 บน mobile by design + explore matrix รันครั้งเดียวใน desktop; ไม่มี `test.fail` เหลือ) |
| Exploratory matrix 375/1280 × TH/EN × light/dark (`qa-explore.spec.ts`) | ✅ 4/4 — no overflow, no raw keys, no Thai in EN UI chrome, no console errors |

Environment note: Playwright ใช้ `PW_CHROMIUM_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` (browser download ถูก proxy block)

## 3. OCR accuracy

### 3.1 Layer B — synthetic slip images, real Tesseract in the built app ([`benchmark-results.json`](../../tests/fixtures/slips/benchmark-results.json))

27 images = 18 base (โอน TH/EN, QR, บิล, received TH/EN, salary TH ×2 / EN ×2, เลขไทย, dd/mm, CE/BE) + 9 degraded (JPEG q35/q55 low-res, blur, rotate 2°, dark theme). ธนาคารสมมติทั้งหมด ไม่มีโลโก้จริง

| Field | Accuracy | UAT threshold (synthetic) | Status |
|---|---|---|---|
| Type | **100%** (27/27) | ≥ 90% | ✅ |
| Amount | **96.3%** (26/27) | ≥ 80% | ✅ (miss: b16 เลขไทย → BUG-007) |
| Category | **100%** (27/27) | ≥ 60% | ✅ (เดิม 92.6% ก่อนแก้ BUG-006) |
| Date | **100%** (27/27) | — (report only) | ✅ (เดิม 60% ก่อนแก้ BUG-001) |
| Time | 100% | — | ✅ |

- Degraded variants 9/9 ถูกทุก field → robust ต่อ JPEG/blur/rotate/dark ในระดับ synthetic
- OCR speed (sandbox CPU, model cached): **~1.4–1.7 s/รูป** — device timing จริง (029 AC3) ยังไม่ได้วัด
- App values ตรงกับการ re-parse raw OCR text ด้วย pure parser 100% (`appMatchesReparse: true`)

### 3.2 Layer A — golden OCR text → parser (35 QA/Dev golden fixtures + Dev starter set)

| Field | QA set | Gate | Status |
|---|---|---|---|
| Type | 100% (35/35) | ≥ 95% | ✅ |
| Amount | 100% (35/35) | ≥ 95% | ✅ |
| Date | 100% (35/35) | ≥ 95% | ✅ |
| Category | 100% (35/35) | — | ✅ (รวม Dev false-positive guards ของ BUG-006) |

Edge cases จาก QA grooming ที่ครอบคลุมแล้ว: salary+transfer keyword conflict, memo มี "เงินเดือน", Grab vs GrabFood / "Grab Food", Café Amazon vs PTT, dd/mm vs mm/dd, BE vs CE, 2-digit BE, วันที่อนาคต/เก่ากว่า 5 ปี, 31/11, 29 ก.พ. 2567, timezone "today" (Honolulu/LA), month-end 23:59, multi-tab, satang rounding, CSV formula injection, XSS memo, Thai OCR quirks (ำ → ํา, "พุย.", prefix noise)

### 3.3 Not measured
- **Real-world (Layer C) accuracy** — ยังไม่ได้สลิปจริง/สลิปเงินเดือนลูกค้า (A5) → UAT exit #3 ต้องวัดระหว่าง UAT; ความเสี่ยง "synthetic ≠ real" สูงสุดของ release นี้

## 4. Defects ([bug-report.md](bug-report.md))

| | Critical | High | Medium | Low | Total |
|---|---|---|---|---|---|
| Found | 0 | 1 | 5 | 2 | 8 |
| Fixed by QA (Dev review OK) | 0 | 1 | 3 | 0 | 4 |
| Fixed by Dev (QA re-test Pass) | 0 | 0 | 2 | 1 | 3 |
| **Open** | **0** | **0** | **0** | **1** | **1** |

**Open:** BUG-007 Low — เลขไทยบนรูปถูก OCR อ่านเพี้ยน → amount ว่าง (user กรอกเองได้) → Dev backlog / known limitation

**Closed:** BUG-001, 002, 004, 005 (QA fix, Dev code review OK) · BUG-003, 006, 008 (Dev fix, QA re-test Pass 2026-11-13: 320px scan 5 routes × TH/EN = no overflow, Layer B category 100%, EN placeholder fits at 375px)

## 5. UAT entry criteria check (grooming §5.1)

| # | Criterion | Status |
|---|---|---|
| 1 | Must stories Done ตาม DoD (QA pass บน deployed build) | ⛔ Blocked (B1) — QA pass บน local preview แล้ว |
| 2 | Build freeze (tag/SHA) | ⏳ ทำหลัง C1 |
| 3 | CI เขียว + e2e smoke บน Pages | ⛔ Blocked (B1) — local เทียบเท่า CI เขียวทั้งหมด |
| 4 | ไม่มี Critical/High ค้าง; Medium มี triage | ✅ ไม่มี Medium ค้าง (Open เหลือ BUG-007 Low) |
| 5 | Layer B ≥ 80/90/60; Layer A ≥ 95% | ✅ amount 96.3 / type 100 / category 100 ; A 100% |
| 6 | Privacy: allowlist test เขียว + HAR manual | ✅ allowlist + CSP; HAR บน Pages ⛔ B1 |
| 7 | axe 0 critical/serious; Lighthouse a11y ≥ 90 | ✅ axe; Lighthouse ⛔ B1 |
| 8 | Google Photos configured หรือ PO decision | ⛔ Blocked (B2) |
| 9 | UAT pack | ⏳ synthetic set พร้อมแล้ว; scenario list QA เตรียมต่อ |
| 10 | README อัปเดต | ✅ (URL จริงหลัง deploy) |

## 6. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| R1 Real-world slip accuracy ไม่ทราบ (synthetic อย่างเดียว) | สูง | วัดใน UAT (exit #3); PO เร่งขอสลิปตัวอย่าง (A5); ใช้ Review เป็น safety net |
| R2 ยังไม่เคย deploy/รันบน Pages (base path, CSP, caching Tesseract assets) | สูง | C1: post-deploy smoke + rerun e2e ด้วย `E2E_BASE_URL` ทันทีหลัง B1 ปิด |
| R3 Google OAuth/Picker จริงไม่เคยทดสอบ (K1) | กลาง | C2 หรือ PO ตัด scope UAT เป็น "Not configured" |
| R4 ไม่ได้ทดสอบ iOS Safari / Android / Firefox | กลาง | C5 smoke บนอุปกรณ์จริงก่อน UAT |
| R5 Performance บนมือถือระดับกลาง (LCP, OCR time, 1,000 rows — K4) | กลาง | วัดบน Pages + reference devices; virtualization เป็น follow-up |
| R6 Received slip ที่ไม่มี keyword ยังเป็น Expense (K6) | ต่ำ | Known limitation → OMX-039; user สลับ type บน Review |

---

## 7. Sprint 2 Day 0 — Blocked re-run (2026-11-23)

> Owner: QA · หลักฐาน: GitHub Actions run **`43827185503`** (commit `e17c62e`, workflow "Deploy to GitHub Pages" → `workflow_call` `ci.yml`) · URL live `https://jaijimjim.github.io/omnitrix-project/` (ตรวจ 2026-11-23) · Lighthouse **local interim** · ผลสลิปจริง 3 ใบของผู้ใช้ (FB-011, 2026-11-14)

### 7.1 Evidence

| Source | ผล |
|---|---|
| CI `ci.yml` บน GitHub (run `43827185503`) | ✅ Secret scan (gitleaks) · ✅ Lint·typecheck·unit · ✅ Build without-google · ✅ Build with-google · ✅ E2E (Playwright) → **B1 ปิด** (push + CI บน GitHub ทำงานแล้ว) |
| `deploy.yml` job "Build for Pages" | ❌ `actions/configure-pages@v5`: "Get Pages site failed … Not Found" → job Deploy ถูก skip |
| URL live | ❌ HTTP 404 "There isn't a GitHub Pages site here" |
| สาเหตุ | repo เป็น **private** และยังไม่เปิด Pages (Source = GitHub Actions) — config ฝั่ง repo owner, **ไม่ใช่ bug ในโค้ด** → บันทึกเป็น impediment **B3** (FB-012) แจ้งผู้ใช้แล้ว |
| Lighthouse local interim | `npx vite preview --port 4173` → `http://localhost:4173/omnitrix-project/` (production build ปัจจุบัน) · Lighthouse 13.6.0, HeadlessChrome 153, form factor mobile (412px), simulated throttling (RTT 150 ms, 1.6 Mbps, CPU ×4) · raw JSON เก็บนอก repo (`/tmp/lh-run{1,2,3}.json`) |
| สลิปจริง (Layer C) | ผู้ใช้รันบนเครื่องตัวเอง 3 ใบ (KBank "make by KBank" / K PLUS) — รูปไม่ได้เข้า repo/sandbox |

### 7.2 Lighthouse — local interim (ไม่ใช่ผลบน Pages จริง)

| Run | Performance | **LCP** | FCP | TBT | CLS | **Accessibility** | Best Practices | SEO |
|---|---|---|---|---|---|---|---|---|
| 1 | 93 | 752 ms | 752 ms | 309 ms | 0.001 | 100 | 96 | 100 |
| 2 | 99 | 774 ms | 774 ms | 110 ms | 0.001 | 100 | 96 | 100 |
| 3 | 99 | 755 ms | 755 ms | 108 ms | 0.001 | 100 | 96 | 100 |
| **Median** | **99** | **755 ms** (gate ≤ 2.5 s ✅) | 755 ms | 110 ms | 0.001 | **100** (gate ≥ 90 ✅) | 96 | 100 |

- ข้อจำกัด: localhost ไม่มี DNS/TLS/CDN latency ของ GitHub Pages และ Lighthouse simulate จาก trace ที่ได้บนเครื่อง → ตัวเลขนี้เป็น **upper bound เชิงบวก** ใช้ยืนยันว่า bundle/render ไม่ใช่คอขวด แต่ **ไม่ปิด TC-139/135** — ต้องวัดซ้ำบน Pages URL หลัง B3
- Best Practices 96: audit `inspector-issues` = CSP บล็อก `eval` จาก zod v4 JIT probe (`new Function("")` ใน try/catch, fallback อัตโนมัติ) → ไม่กระทบการทำงาน บันทึกเป็น **O6** (ไม่ใช่ bug) ใน [`bug-report.md`](bug-report.md)
- TBT run 1 = 309 ms (cold run) แล้วลดเหลือ ~110 ms — ไม่มีผลต่อ gate

### 7.3 ผลใหม่ของ 12 TC ที่เคย Blocked

| TC | เดิม | ใหม่ (2026-11-23) | เหตุผล / blocker ปัจจุบัน |
|---|---|---|---|
| TC-138 CI เขียว | Blocked (B1) | **Pass** (on push) | ทุก job ของ `ci.yml` ✓ ใน run `43827185503`; trigger เป็น push `main` (ผ่าน `workflow_call`) ไม่ใช่ PR — `ci.yml` มี `on: pull_request` และ job เดียวกัน จึงยอมรับ; ยืนยัน trigger PR ใน PR แรกของ Sprint 2 |
| TC-149 gitleaks + storage | Partial (gitleaks B1) | **Pass** | job "Secret scan (gitleaks)" ✓ + storage Pass (2026-11-13) |
| TC-163 Real-world (Layer C) | Blocked (A5) | **Fail (interim, n = 3)** → BUG-010 / BUG-009 | ดู §7.4 — category 33% < 60% (MVP metric) |
| TC-137 Deploy Pages | Blocked (B1) | **Blocked (B3)** | build ผ่าน แต่ `configure-pages` ล้มเพราะ Pages ยังไม่เปิด (config ไม่ใช่ product defect — convention: Fail ใช้กับ product defect ที่ต้องเปิด BUG เท่านั้น) |
| TC-139 LCP | Blocked (B1) | **Blocked (B3)** + local interim median **755 ms** | ต้องวัดบน Pages URL |
| TC-135 SR / Lighthouse a11y / 200% zoom | Blocked (DEV, B1) | **Blocked (DEV, B3)** + local interim a11y **100** | screen reader จริง + zoom บนอุปกรณ์ + Lighthouse บน Pages ยังไม่ทำ |
| TC-118 CSV ใน Excel | Blocked (DEV) | **Partial** (นับ Blocked): BOM **Pass** | `src/domain/csv.ts` prepend U+FEFF, Blob `text/csv;charset=utf-8`; unit `writes BOM…` + e2e อ่านไฟล์ download จริงได้ byte แรก 0xFEFF (ผ่านใน CI) → Excel ควรแสดงไทยถูก แต่ยังไม่ได้เปิดใน Excel/Sheets จริง |
| TC-008 native picker มือถือ | Blocked (DEV, B1) | **Blocked (DEV + B3)** | ต้องมี Android Chrome / iOS Safari จริง + URL Pages |
| TC-141 OCR ≤ 15 s บนอุปกรณ์ | Blocked (DEV) | **Blocked (DEV)** | ยังไม่มี reference device / ผลจากผู้ใช้ |
| TC-015 / 016 / 017 Google จริง | Blocked (B2) | **Blocked (B2)** | OAuth Client สร้างแล้วแต่ยังไม่ยืนยัน repo variable `VITE_GOOGLE_CLIENT_ID`, Photos Picker API, test users · ทดสอบบน `localhost:4173` (origin ที่อนุญาตแล้ว) ได้ทันทีเมื่อได้ Client ID ไม่ต้องรอ B3 · TC-016 คาดว่าจะ Fail จนกว่า OMX-041 (per-item Retry) เสร็จ |

### 7.4 Layer C — สลิปจริง (interim, n = 3)

| Field | ผล | MVP metric | Status |
|---|---|---|---|
| Type | 3/3 (100%) | ≥ 90% | ✅ |
| Amount | 3/3 (100%) | ≥ 80% | ✅ |
| Date / Time | 3/3 / 3/3 | report only | ✅ |
| Category | **1/3 (33%)** | ≥ 60% | ❌ → BUG-010 (High) |
| Payee | **0/3 (0%)** | report only (OMX-009 AC6) | ❌ → BUG-009 (High) |

⚠️ **Sample เล็กมาก (3 ใบ, ธนาคารเดียว = KBank/K PLUS)** — 1 ใบ = 33 percentage points จึงไม่มีนัยทางสถิติ ใช้เป็น *signal* ว่า synthetic set (Layer B 100%) ยังไม่สะท้อน layout จริง (ลูกศร ↓, biller name, OCR variant ของชื่อแบรนด์) — ยืนยันความเสี่ยง R1. OMX-042 ยังต้องการ ≥ 11 สลิป (≥ 2 ต่อธนาคาร + salary 3 แบบ). ตาม grooming §5.2 #3 ค่าที่ต่ำกว่าเป้าไม่ block อัตโนมัติ แต่ bug ที่พบเป็น **High** จึงกระทบ UAT entry #4

### 7.5 Execution totals (132 TC)

| Result | 2026-11-13 | **2026-11-23** | Δ |
|---|---|---|---|
| Pass | 118 (89.4%) | **120 (90.9%)** | +2 (TC-138, 149) |
| Fail | 1 (0.8%) | **2 (1.5%)** | +1 (TC-163) |
| Blocked | 12 (9.1%) | **9 (6.8%)** | −3 |
| Not run | 1 (0.8%) | **1 (0.8%)** | 0 |
| **Total** | 132 | **132** | |

Defects: 10 (Critical 0 · High 3 · Medium 5 · Low 2) · **Open 3** — BUG-009 High, BUG-010 High (→ OMX-049/050), BUG-007 Low · ไม่มี bug ใหม่จาก build (BUG-011 ยังไม่ใช้) · Impediment: **B3** (Pages) · Observation ใหม่: **O6** (zod eval probe vs CSP)

### 7.6 UAT entry check (อัปเดตเฉพาะข้อที่เปลี่ยน)

| # | Criterion | 2026-11-23 |
|---|---|---|
| 1 | Must Done (QA pass บน deployed build) | ⛔ Blocked (**B3**) |
| 3 | CI เขียว + e2e smoke บน Pages | ◐ CI เขียวบน GitHub ✅ · smoke บน Pages ⛔ B3 |
| 4 | ไม่มี Critical/High ค้าง | ❌ **BUG-009, BUG-010 (High) Open** |
| 7 | axe + Lighthouse a11y ≥ 90 | ◐ axe ✅ · Lighthouse a11y 100 (local interim) — บน Pages ⛔ B3 |
| 8 | Google Photos configured / PO decision | ⛔ Blocked (B2) |

### 7.7 Recommendation (Sprint 2 Day 0)

### ⛔ NOT READY for UAT — เปลี่ยนจาก "conditional GO" (2026-11-13)

เหตุผล: (1) **BUG-009/010 High** จากสลิปจริงขัด UAT entry #4 และแสดงว่า real-world category/payee ต่ำกว่าเป้าบน layout ของธนาคารเป้าหมายหลัก (2) **B3** ยังไม่มี deployed build ให้ทดสอบ. คุณภาพ build บน synthetic/automated ยังดี (CI เขียวครบบน GitHub, Layer A/B 100%, LCP/a11y local interim ผ่าน gate ด้วย margin กว้าง)

| # | Action | Owner | ปลด |
|---|---|---|---|
| 1 | เปิด Pages (Source = GitHub Actions) — ถ้า plan ไม่รองรับ Pages บน private repo ต้องเปลี่ยน repo เป็น public (ตรวจว่าไม่มีข้อมูลจริงใน history ก่อน) แล้ว re-run `deploy.yml` | Repo owner → PO | B3 → TC-137 |
| 2 | ทันทีหลัง deploy: post-deploy smoke + e2e ด้วย `E2E_BASE_URL` + Lighthouse mobile ×3 บน Pages | QA | TC-137, 139, 135 (บางส่วน), OMX-048 |
| 3 | ยืนยัน `VITE_GOOGLE_CLIENT_ID` + Picker API + test users แล้ว QA รันบน `localhost:4173` ได้ก่อน B3 | PO / ผู้ใช้ | TC-015, 017 (016 รอ OMX-041) |
| 4 | Sprint 2: แก้ OMX-049 (BUG-009) + OMX-050 (BUG-010) ด้วย redacted fixtures ตาม [`grooming/sprint-2-qa.md`](../agile/grooming/sprint-2-qa.md); regression gate Layer A 100% / Layer B 27/27 ไม่ลด | Dev + QA | BUG-009/010, TC-163 re-run |
| 5 | ขยาย Layer C ให้ถึง ≥ 11 สลิป (OMX-042) โดยผู้ใช้/ทีมรันบนเครื่องตัวเองและส่งเฉพาะผลตัวเลข + OCR text ที่ปิดข้อมูล | PO | TC-163 (final) |
| 6 | Smoke บนมือถือจริง Android Chrome + iOS Safari (picker, OCR time, SR) | QA + ผู้ใช้ | TC-008, 141, 135 |

UAT readiness จะประเมินใหม่เมื่อ #1, #2, #4 เสร็จ (และ #3 หรือ PO decision "Not configured")

## 8. Sprint 2 Day 1 — live verification (2026-11-23)

> Owner: QA · URL: `https://jaijimjim.github.io/spendy-project/` · Build: commit `6ebe779` (OMX-052 rename) · หลักฐาน: GitHub Actions run **`45208481550`** + การตรวจบนเบราว์เซอร์จริงโดย orchestrator (sandbox ของ QA เข้า `github.io` ไม่ได้เพราะ proxy — QA ไม่ได้เปิด URL เอง จึงบันทึกเป็นหลักฐานบุคคลที่สาม)

### 8.1 Evidence

| Check | ผล |
|---|---|
| GitHub Actions run `45208481550` (push `main`, commit `6ebe779`) | ✅ Secret scan (gitleaks) · ✅ Lint·typecheck·unit · ✅ Build without-google · ✅ Build with-google · ✅ E2E (Playwright, mobile + desktop + real-ocr) · ✅ Build for Pages · ✅ Deploy → **B3 ปิด** |
| หน้าแรก | HTTP 200 · `<title>` = "Home · Spendy Money" (OMX-052 AC1 บางส่วน) |
| Deep link (HashRouter) | `#/transactions`, `#/transactions/new`, `#/settings` โหลดได้ title ถูก · route ไม่รู้จัก `#/dashboard` → redirect Home |
| Assets / privacy | JS, CSS, ฟอนต์ IBM Plex Sans Thai, Tesseract worker + core + lang `tha` (896,631 B) / `eng` (2,952,873 B) มาจาก **origin เดียว** · **ไม่มี third-party request** · CSP `<meta>` อยู่ · localStorage ว่างก่อนใช้งาน |
| LCP | **2,208 ms** (FCP 2,208 ms) — `PerformanceObserver` บนเบราว์เซอร์จริง, **desktop, ไม่ throttle, 1 ครั้ง** (ไม่ใช่ Lighthouse mobile lab) |
| Console | ไม่มี error ของแอป — 404 ที่พบมาจาก HEAD probe ที่ผู้ตรวจยิงผิด path เอง |
| **ยังไม่ได้ทำ** | e2e suite ด้วย `E2E_BASE_URL` บน Pages · Lighthouse mobile ×3 (perf + a11y) · HAR ของ upload → OCR → save + cache รอบสอง · OCR จริงบน live (ทดสอบ Tesseract.js ตัวเดียวกันใน Node แล้วใน §9 แต่ไม่ใช่ใน browser บน Pages) |

### 8.2 TC ที่เปลี่ยน

| TC | เดิม (Day 0) | ใหม่ (Day 1) | เหตุผล |
|---|---|---|---|
| TC-137 Deploy + post-deploy smoke | Blocked (B3) | **Pass** | deploy เขียว + URL 200 + deep link + asset same-origin |
| TC-126 Deep link | Pass (local; Pages Blocked) | **Pass (local + Pages)** | 3 route + redirect route ไม่รู้จัก |
| TC-139 LCP Lighthouse mobile บน Pages | Blocked (B3) | **Partial** (นับ Blocked) | ได้ค่าจริงบน Pages 2,208 ms แต่เป็น desktop ไม่ throttle 1 ครั้ง ≠ วิธีใน AC · ซื่อตรง: ไม่นับ Pass |
| TC-149 gitleaks + storage | Pass | **Pass** (หลักฐานใหม่) | gitleaks ✓ ใน run `45208481550` (repo public แล้ว) + localStorage ว่างบน live |
| TC-008, TC-135 | Blocked (DEV + B3) | Blocked (DEV) | B3 ปิด เหลือเฉพาะอุปกรณ์จริง / Lighthouse บน Pages (→ OMX-043 / OMX-048) |
| TC-163 Layer C | Fail (n = 3) | **Fail (n = 16)** | ดู §9 |

⚠️ **ความเสี่ยง LCP:** local Lighthouse mobile (Slow 4G + CPU ×4) = 755 ms แต่ Pages จริงบน desktop **ไม่ throttle** = 2,208 ms (LCP = FCP → ติดที่ network/โหลด asset ไม่ใช่ render) → latency จริงของ Pages/CDN เป็นตัวหลัก · มีโอกาสสูงที่ Lighthouse mobile บน Pages จะ **เกิน 2.5 s** → ต้องวัดตาม AC ก่อนสรุป OMX-029 AC1 / OMX-048 AC2; ถ้าเกิน Dev ควรดู preload ฟอนต์ไทย/critical CSS และขนาด initial JS

### 8.3 OMX-028 — Deploy to GitHub Pages: QA verdict

| AC | ผล | หลักฐาน |
|---|---|---|
| AC1 pipeline + failed step blocks deploy | ◐ **Partial** | run `45208481550` รัน npm ci → typecheck → lint → format → i18n check → unit (coverage) → build ×2 → e2e → deploy ✓ · `deploy.yml`: `build` `needs: ci`, `deploy` `needs: build` (โครงสร้างบล็อกจริง) · **ยังไม่มี "intentionally failing PR"** ตามที่ AC กำหนด |
| AC2 live URL, base path, assets, hash routes, Tesseract files | ✅ Pass | §8.1 |
| AC3 build ทั้งมี/ไม่มี `VITE_GOOGLE_CLIENT_ID` | ✅ Pass | job Build ×2 ✓ |
| AC4 Tesseract จาก npm, ไม่ commit, ไม่มี CDN | ✅ Pass | CI step "Tesseract assets are bundled from npm (no CDN)" ✓ · `public/tesseract/` git-ignored · live: worker/core/lang จาก origin เดียว |
| AC5 README live URL + dev + deploy notes | ✅ Pass | `README.md` บรรทัด "**Live:** https://jaijimjim.github.io/spendy-project/" + ส่วน local dev / deploy / Google config |

**Verdict: ยังไม่ส่ง `qa`** — 4/5 AC ผ่าน, AC1 ขาดหลักฐาน failing PR (ขั้นตอนที่ AC เขียนไว้ชัด). ทางเลือกให้ PO: (a) Dev เปิด draft PR ที่ test พังโดยตั้งใจ 1 ครั้ง (≈ 15 นาที, ยืนยัน TC-138 แบบ PR trigger ไปด้วย) แล้ว QA ส่ง `qa` ทันที หรือ (b) PO ยอมรับหลักฐานเชิงโครงสร้าง (`needs:` chain) เป็นลายลักษณ์อักษร · Board: คง `progress` + note

### 8.4 OMX-048 — Post-deploy verification: QA verdict

| AC | ผล | หมายเหตุ |
|---|---|---|
| AC1 e2e suite บน Pages (`E2E_BASE_URL`) | ⛔ Not run | sandbox เข้า github.io ไม่ได้; CI e2e เขียวบน build เดียวกัน (local preview) ≠ บน Pages |
| AC2 Lighthouse mobile median ×3 (a11y ≥ 90, LCP บันทึก) | ⛔ Not run | มีแค่ LCP desktop ไม่ throttle 2,208 ms (§8.2) |
| AC3 HAR upload → OCR → save, allowlist, Tesseract cache รอบสอง | ◐ Partial | page-load: ไม่มี third-party, Tesseract จาก origin เดียว ✅ · flow upload → OCR → save และ cache รอบสอง **ยังไม่ได้ทำ** |
| AC4 PO ย้าย Accepted (pending deploy) → Done + tag `v0.1.0-uat` | — | รอ AC1–AC3 |

**Verdict: ไม่ผ่าน AC (ยังไม่ครบ) — ไม่ส่ง `qa`** · live smoke ผ่าน ไม่พบ defect บน Pages · สิ่งที่ต้องทำต่อ (ต้องใช้เครื่องที่เข้า github.io ได้ เช่นเครื่องของ orchestrator/ผู้ใช้ หรือ GitHub Actions job ที่รัน e2e/Lighthouse กับ URL live): `E2E_BASE_URL=https://jaijimjim.github.io/spendy-project/ npx playwright test --project=mobile --project=desktop` · `npx lighthouse <url> --preset=perf --form-factor=mobile` ×3 (+ a11y) · HAR ของ upload สลิปสังเคราะห์ → OCR → save แล้ว reload ดู cache · ข้อเสนอ: Dev เพิ่ม workflow `post-deploy.yml` (`workflow_run` หลัง Deploy) ให้รันทั้งสามอย่างบน runner ของ GitHub — ปิดข้อจำกัด proxy ถาวร

## 9. OMX-042 — Real-slip accuracy, n=16

> Owner: QA · 2026-11-23 · สลิปจริง 16 ใบของผู้ใช้ (UQ4 — ยินยอมให้ QA เก็บไว้ทดสอบ) · OCR = Tesseract.js `tha+eng` ตัวเดียวกับแอป + preprocess เหมือน `src/services/ocr/preprocess.ts` (≤ 2000 px, grayscale, contrast ×1.25 รอบ 128) รันใน Node · Parser = `parseSlip(text, '2026-11-23')` บน `main` @ `6ebe779` · fixture ที่ commit = **OCR text ที่ redact แล้ว** [`tests/fixtures/real-slips/redacted/`](../../tests/fixtures/real-slips/README.md) + `expected.json` (ชื่อสมมติ) · รูปจริง / OCR ดิบ / ground truth ชื่อจริง = git-ignored เท่านั้น · วัดซ้ำได้ด้วย `npx vitest run src/domain/slip/realSlips.test.ts` · ยืนยันแล้วว่า redaction **ไม่เปลี่ยนผล parser** (type/amount/date/time/category/bank/payee-found เท่ากันทั้ง 16 ใบ)

### 9.1 Per field vs MVP metrics

| Field | ผล (n = 16) | MVP metric | Status |
|---|---|---|---|
| Type | **16/16 (100%)** | ≥ 90% | ✅ (แต่ confidence Low 5/16 → BUG-015) |
| Amount | **13/16 (81.3%)** | ≥ 80% | ✅ **margin 1 ใบ** · ผิดแบบไม่ว่าง **2/16** (r04, r05 → BUG-011 High) · ว่าง 1/16 (r14 → BUG-012) |
| Date | 13/16 (81.3%) | report only | ❌ 3 ใบตกเป็นวันนี้ ("w.g." → BUG-013) |
| Time | 16/16 (100%) | report only | ✅ |
| Category (ทุกใบ เทียบหมวดที่เสนอ) | **2/16 (12.5%)** | ≥ 60% | ❌ |
| Category (เฉพาะใบที่หมวดชัดเจน) | **0/9 (0%)** | ≥ 60% | ❌ → BUG-010 / BUG-014 |
| Category (ใบที่รอผู้ใช้ยืนยัน) | 2/7 | — | รอคำตอบ §9.6 |
| Payee | **0/16 (0%)** | report only (OMX-009 AC6) | ❌ → BUG-009 (scope ขยาย) |

### 9.2 Per app

| App | n | Type | Amount | Date | Time | Payee | Category (all) | Category (clear) |
|---|---|---|---|---|---|---|---|---|
| make by KBank | 9 | 9 | **6** | **6** | 9 | 0 | 2 | 0/5 |
| K PLUS | 6 | 6 | 6 | 6 | 6 | 0 | 0 | 0/4 |
| Krungthai | 1 | 1 | 1 | 1 | 1 | 0 | 0 | — (pending) |

ข้อสังเกต: ปัญหา amount/date ทั้งหมดอยู่บน **make** (พื้นหลังการ์ตูนสีอ่อน → OCR junk + "พ.ย." เป็นละติน) · K PLUS อ่านยอด/วันที่ได้ครบ แต่ "จ่ายบิล" 4/4 กลายเป็น `bills`

### 9.3 Per slip

| Slip | App | หัวสลิป | Amount (ถูก → ได้) | Date | Time | Payee | Category (คาด → ได้) |
|---|---|---|---|---|---|---|---|
| r01 | make | โอนเงิน (PromptPay → บุคคล) | 184.00 ✅ | ✅ | ✅ | ❌ | transfer → other ❌ |
| r02 | K PLUS | โอนเงิน → บุคคล | 17.00 ✅ | ✅ | ✅ | ❌ | transfer → other ❌ |
| r03 | K PLUS | จ่ายบิล ร้านก๋วยเตี๋ยว | 60.00 ✅ | ✅ | ✅ | ❌ | food → bills ❌ |
| r04 | make | ชำระเงิน (ล้างแอร์) | 1,200.00 → **1.00** ❌ | ✅ | ✅ | ❌ | housing *(pending)* → other ❌ |
| r05 | make | เติมเงิน Rabbit | 200.00 → **1.00** ❌ | ✅ | ✅ | ❌ | transport → other ❌ |
| r06 | K PLUS | จ่ายบิล TrueMoney Shop | 50.00 ✅ | ✅ | ✅ | ❌ | food *(pending)* → bills ❌ |
| r07 | make | ชำระเงิน QR ร้านชื่อบุคคล | 140.00 ✅ | ✅ | ✅ | ❌ | other *(pending)* → other ✅ |
| r08 | make | โอนเงิน → บัญชีตัวเอง | 1,500.00 ✅ | ❌ today | ✅ | ❌ | transfer → other ❌ |
| r09 | K PLUS | จ่ายบิล SCB มณี SHOP | 225.00 ✅ | ✅ | ✅ | ❌ | other *(pending)* → bills ❌ |
| r10 | K PLUS | จ่ายบิล บริจาควัด | 30.00 ✅ | ✅ | ✅ | ❌ | other → bills ❌ |
| r11 | make | ชำระเงิน Siam Paragon online | 30.00 ✅ | ✅ | ✅ | ❌ | shopping *(pending)* → shopping ✅ |
| r12 | make | ชำระเงิน ร้านเสื้อผ้า (memo ค่ากางเกง) | 300.00 ✅ | ✅ | ✅ | ❌ | shopping → other ❌ |
| r13 | Krungthai | เติมเงิน G-Wallet | 100.00 ✅ | ✅ | ✅ | ❌ | transfer *(pending)* → other ❌ |
| r14 | make | โอนเงิน → วิสาหกิจชุมชน | 321.00 → ∅ ❌ | ❌ today | ✅ | ❌ | entertainment *(pending)* → other ❌ |
| r15 | make | ชำระเงิน ร้านลูกชิ้นปลา | 85.00 ✅ | ❌ today | ✅ | ❌ | food → other ❌ |
| r16 | K PLUS | เติมเงิน Rabbit | 200.00 ✅ | ✅ | ✅ | ❌ | transport → other ❌ |

### 9.4 OMX-042 AC status

| AC | ผล | หมายเหตุ |
|---|---|---|
| AC1 ≥ 11 redacted real slips, เก็บแบบ private, report ต่อธนาคาร/รูปแบบไม่มีข้อมูลส่วนตัว | ◐ **Partial** | n = 16 ✅ · รูป/OCR ดิบไม่เข้า git ✅ · report ไม่มีชื่อจริง ✅ · **bank mix ไม่ครบ**: ไม่มี SCB EASY, PromptPay app อื่น, สลิปเงินเดือน 3 แบบ, รายรับ; Krungthai มี 1 ใบ (AC ขอ ≥ 2) → ต้องขอสลิปเพิ่มหรือ PO ยอมรับ scope |
| AC2 เทียบ MVP metrics + log gap พร้อมข้อเสนอ rule/fixture | ◐ | gap ทั้งหมด log เป็น BUG-011 … 015 + scope update BUG-009/010 พร้อม suggestion (§9.5) · การเปิด FB item / ticket = PO (§9.6) |
| AC3 OCR text ของทุกใบที่ fail (redacted) เป็น Layer A fixture | ✅ | `tests/fixtures/real-slips/redacted/r01–r16.txt` + `realSlips.test.ts` (report + ratchet) รันใน CI ทุกครั้ง · เมื่อ Dev แก้แต่ละ bug ให้ย้ายใบนั้นเข้า `qaGolden.ts` เป็น `real-redacted-rNN` |
| AC4 UAT correction rate (นับบนเครื่องผู้เข้าร่วม) | ⛔ Not started | UAT ยังไม่เริ่ม (NOT READY) |

**Ratchet baseline** (`realSlips.test.ts` → `BASELINE`): type 16 · amount 13 · amountWrong ≤ 2 · date 13 · time 16 · payee 0 · category 2 · categoryClear 0 — CI แดงเฉพาะเมื่อแย่ลง · **Dev ต้องยก `BASELINE` ใน PR ที่แก้** (OMX-049 → payee; 050a/b → category; BUG-011/013 → amount/date)

### 9.5 Gap analysis → bugs

| Gap | Slips | Bug (severity) | แก้ใน |
|---|---|---|---|
| Payee ว่างทุกใบ ทุกแอป รวมร้านค้า/biller | 16/16 | BUG-009 scope ขยาย (High) | OMX-049 (ต้องขยายให้ครอบคลุม make + Krungthai + merchant สองบรรทัด) |
| "จ่ายบิล" ชนะชื่อร้าน; คำอาหารไทย (ก๋วยเตี๋ยว, ลูกชิ้นปลา) | r03, r10, r15 (+r06, r09 pending) | BUG-010 (High) | OMX-050a |
| ยอดผิดแบบไม่ว่าง (junk หลัง label, "บาท"→`vn`/แยกบรรทัด) | r04, r05 | **BUG-011 (High)** | ticket ใหม่ (เสนอ) |
| ยอดแตกหลายบรรทัด → ว่าง | r14 | BUG-012 (Low) | known limitation / spike |
| "พ.ย." → `w.g.` → วันนี้ | r08, r14, r15 | **BUG-013 (Medium)** | ticket ใหม่ หรือรวมกับ BUG-011 เป็น "make OCR robustness" |
| Rabbit → transport, โอนบุคคล/บัญชีตัวเอง, memo เสื้อผ้า | r05, r16, r01, r02, r08, r12 | BUG-014 (Medium) | r01/r02/r08 หายเมื่อ 049 เสร็จ · Rabbit/memo = ticket ใหม่หรือเพิ่ม AC ใน 050a/050b |
| memo make, disclaimer เป็น memo, bank null, type confidence Low | r04, r08, r10, r12, r13, r14 … | BUG-015 (Low) | backlog |

**Projection (QA estimate, ไม่ใช่ผลวัด):** ถ้า OMX-049 + 050a ทำได้ตาม AC → category ใบชัดเจนคาดว่าได้ ~5/9 (r01, r02, r03, r10, r15) = **56% ยังต่ำกว่า 60%** · ต้องมี Rabbit keyword (BUG-014) เพิ่มอีก 2 ใบ → ~7/9 (78%) · amount จะเหลือ margin ติดลบถ้าเจอสลิป make แบบ r04/r05 เพิ่ม → BUG-011 ควรอยู่ใน Sprint 2

### 9.6 ข้อเสนอต่อ PO — ticket และคำถามถึงผู้ใช้

**Ticket (PO ตัดสิน — QA ไม่ได้ `add` บน board):**
1. **BUG-011 (High)** → เสนอ OMX ใหม่ "Amount robustness on make slips" (≈ 2 pts) ใน Sprint 2 — ยอดผิดแบบเงียบกระทบความเชื่อถือมากที่สุด · รวม BUG-013 (date `w.g.`) ได้ถ้าต้องการ ticket เดียว (≈ 3 pts)
2. **BUG-009 scope** → เพิ่ม AC ใน OMX-049: ครอบคลุม make + Krungthai + merchant/biller สองบรรทัด, AC8 วัดบน `realSlips.test.ts` (16 ใบ) แทน/นอกเหนือจาก 3 ใบ FB-011 · ⚠️ Dev re-estimate trigger (planning §6.2): layout หลายแอป → 049 อาจเป็น 5
3. **BUG-014** → Rabbit/BTS keyword เพิ่มเป็น AC ใน OMX-050b (fuzzy keyword) หรือ ticket Could ใหม่ · memo "ค่า…" รอ BUG-015
4. **BUG-012, BUG-015** → backlog (Low)
5. OMX-042 AC1 bank mix: ขอผู้ใช้/ทีมเพิ่ม SCB EASY ≥ 2, Krungthai +1, สลิปเงินเดือน, สลิปรับเงิน — หรือ PO ยอมรับ scope "3 แอปที่ผู้ใช้ใช้จริง"

**คำถามยืนยันหมวดถึงผู้ใช้ (ผ่าน PO)** — ใบที่ QA ไม่เดา:
| Slip | รายการ | หมวดที่เสนอ | คำถาม |
|---|---|---|---|
| r04 | ฮิปโป เซอร์วิส เซ็นเตอร์ · memo "ล้างแอร์" · 1,200 | `housing` | ค่าล้างแอร์ให้นับเป็น "ที่อยู่อาศัย" ใช่ไหม |
| r06 | TrueMoney Shop (นัวสะเด็ด) · 50 | `food` | "นัวสะเด็ด" เป็นร้านอาหารใช่ไหม |
| r07 | TTB(ร้านชื่อบุคคล) QR · 140 | `other` | ซื้ออะไร (อาหาร/ของใช้/อื่น ๆ) |
| r09 | SCB มณี SHOP (โจนมุมตึก) · 225 | `other` | ร้านประเภทไหน |
| r11 | KSHER_SIAM PARAGON ONLINE · 30 | `shopping` | ใช่การช้อปปิ้งไหม (หรือค่าที่จอดรถ/อาหาร) |
| r13 | เติมเงิน G-Wallet (เป๋าตัง) · 100 | `transfer` | เติมเป๋าตังให้นับเป็น "โอน" หรือหมวดอื่น |
| r14 | วิสาหกิจชุมชนท่องเที่ยว · memo "โกรกอีดก" · 321 | `entertainment` | เป็นค่าเที่ยว/กิจกรรมใช่ไหม |
| r10 | บริจาควัด (ถุงเงิน เติมบุญ) · 30 | `other` | โอเคกับ "อื่น ๆ" หรืออยากได้หมวด "บริจาค" (ลดหย่อนภาษี) — ถ้าอยากได้ = story ใหม่ |

## 10. OMX-051 — Payee baseline (Layer A / Layer B) ก่อน OMX-049

> Dev (pair กับ QA) · 2026-11-23 · `main` @ `f822880` (ก่อนแก้ parser ใด ๆ ของ Sprint 2) · test-infra เท่านั้น

| ชุด | วิธีวัด | Payee baseline | หมายเหตุ |
|---|---|---|---|
| Layer A (`qaGolden.ts`) | `expected.payee?` (ใหม่) เทียบหลัง `normalizePayee()` ใน `qaGolden.test.ts` — fixture ที่ไม่ระบุ payee ไม่ถูกวัด | **10/10** fixture ที่ระบุ payee | ใส่ payee เฉพาะ fixture ที่ ground truth ชัด (rec-b01–b04, b10, b11, qa-transfer-memo, qa-grab-ride, qa-company, qa-month-end) · type/amount/date/category คงเดิม 35/35 |
| Layer B 27 ใบ (`tests/fixtures/slips/expected.json`) | `expected.payee` ครบ 27 ใบ (expense = ชื่อผู้รับ, income รับโอน = ผู้โอน, เงินเดือน = นายจ้าง; ชื่อสมมติ) · re-parse OCR text ที่บันทึกใน `benchmark-results.json` → `src/domain/slip/layerBRecorded.test.ts` (CI ทุก PR) · benchmark real-OCR รายงาน `summary.payee` (exact % + mean CER) **report only** | **17/27 (63.0%) · mean CER 0.322** | ✗: bill 3 + 1 degraded (b05, b06, b16, d22 — payee ว่าง), received 3 + 1 (b07, b15, d23 ได้ชื่อเจ้าของบัญชี; b08 OCR prefix "นแนายข"), b09 OCR "แมนชั้น", b12 OCR "แนาขกถก" |

**ใช้ใน OMX-049 AC7:** `BASELINE_PAYEE = 17` ใน `layerBRecorded.test.ts` (ratchet) — 049 ต้องไม่ต่ำกว่านี้ · `layerBRecorded.test.ts` ยัง gate type/category/date 100% + amount ≥ 26/27 บน OCR text ที่บันทึกไว้ (regression guard ที่รันใน CI โดยไม่ต้องใช้ browser) · AC4: ผล type/amount/date/category ของ Layer A/B ไม่เปลี่ยน

## 11. Sprint 2 — PR #3 verification (2026-11-23)

> Owner: QA · PR #3 `feat/s2-parser-fixes` @ `d53f573` (+ QA commit แก้ benchmark flake) · OMX-051, 049, 053, 050a, 050b, 054 · PR #2 `ci/omx-028-048` @ `2046e55` (OMX-048 `post-deploy.yml`, OMX-028 guard) · **ยังไม่ merge — DoD #1/#3/#9 รอ merge + deploy**

### 11.1 CI / regression

| Check | ผล |
|---|---|
| CI ของ PR #3 — run `45223158558` (`pull_request`) + `45223121221` (push) | ✅ ทุก job: Secret scan · Lint·typecheck·unit (413 + 1 skipped = เคส raw-only) · Build without/with-google · E2E mobile + desktop + real-ocr **91 passed**, ไม่มี retry/flaky · Layer B benchmark: type 100 / amount 96.3 / category 100 / date 100 / time 100 · payee 17/27 (63.0%), CER 0.322 = baseline OMX-051 |
| Local `npm run ci` (typecheck, lint, i18n, Vitest + coverage, build, size) | ✅ Vitest **414/414** (18 files) · coverage lines 98.69% · initial JS 172.8 KB gz ≤ 300 |
| Local e2e (system Chrome `/usr/bin/google-chrome` ผ่าน `PW_CHROMIUM_PATH` — ไม่แก้ config) | ✅ mobile + desktop **89 passed / 5 skipped** (by design) · real-ocr **2 passed** (benchmark 27 ภาพ ผลเท่า CI) |
| Layer A `qaGolden` / Layer B recorded (`layerBRecorded.test.ts`) | ✅ type/amount/date/category 100% · payee Layer A 10/10 · Layer B recorded ไม่ลด |
| Benchmark flake (`dialog.accept` ซ้อนข้าม batch, Dev CI รายงาน) | ไม่เกิดใน run นี้ แต่ root cause ยังอยู่: `page.once('dialog')` ถูกเพิ่มทุก batch และค้างเมื่อ batch นั้นไม่มี dialog → dialog ถัดไปโดน 2 handler, `accept()` ตัวที่สอง throw · **QA แก้ใน test:** handler เดียว `page.on('dialog', d => d.accept().catch(() => undefined))` ก่อน loop · รันซ้ำ local ผ่าน · ไม่แก้ `benchmark-results.json` (คงค่าที่ CI บันทึก) |

### 11.2 สลิปจริง n = 16 — OCR ดิบ (มีชื่อจริง) เทียบ redacted

วิธี: test ชั่วคราวใน `src/` อ่าน `ocr-raw.local.json` → `parseSlip` ของ branch นี้ → เทียบ `expected.local.json` (ชื่อจริง) แล้วลบทิ้ง · ไม่มีชื่อจริงในเอกสารนี้หรือใน repo · เคส "redaction is neutral" ใน `realSlips.test.ts` ก็ผ่าน local (raw กับ redacted ได้ type/amount/date/time/category/bank/payee-found เท่ากันทุกใบ)

| Field | Dev รายงาน (redacted) | QA — redacted (CI + local) | QA — **raw** (local) | ตรงกัน |
|---|---|---|---|---|
| type | 16/16 | 16/16 | 16/16 | ✅ |
| amount | 15/16 | 15/16 | 15/16 (r14 ว่าง = BUG-012) | ✅ |
| ยอดผิดแบบเงียบ | 0 | 0/16 | 0/16 | ✅ |
| date | 16/16 | 16/16 | 16/16 | ✅ |
| time | 16/16 | 16/16 | 16/16 | ✅ |
| payee | 12/16 | 12/16 | 12/16 = exact 8 + OCR variant ที่ยอมรับ (`payeeAlt`) 3 (r03, r07, r13) + r08 ว่าง | ✅ |
| **ชื่อผู้โอน (เจ้าของบัญชี) เป็น payee** | 0/16 | 0/16 | **0/16** (ตรวจด้วยชื่อจริง + รูปแบบ OCR เพี้ยน) | ✅ |
| category ใบชัด | 6/9 | 6/9 | 6/9 (r01, r02, r03, r05, r10, r16) | ✅ |
| category ทุกใบ (เทียบหมวดที่เสนอ) | — | 9/16 | 9/16 | ✅ |

- payee ✗ 4 ใบ: r05, r16 (OCR "ซิสแทม" / "ซัส เทม" ≠ "ซิสเทม") · r09 (โลโก้ SCB → "5008") · r15 ("ลูกช์แปลา") — ได้ชื่อร้าน**ที่ถูกบรรทัด**แต่ OCR เพี้ยน ไม่ใช่หยิบผิดบรรทัด → re-OCR/fuzzy compare (S3)
- ไม่มีใบไหนที่ payee เป็นชื่อผู้โอน, ชื่อธนาคาร, บรรทัด masked account หรือ Biller ID
- category ✗ ใบชัด: r08 (บัญชีตัวเอง → OMX-039) · r12 (memo ไม่มี label → OMX-056) · r15 (ชื่อร้าน OCR เพี้ยน)

### 11.3 UI (D1 / D2) — ad-hoc Playwright ที่ 320px TH/EN (system Chrome, ไม่ commit)

- **D1 (049 AC6):** expense ไม่มี payee → helper "ไม่พบชื่อผู้รับในสลิป — แตะเพื่อกรอก" / "No recipient found on the slip — tap to add" + placeholder · `aria-describedby` → `…-payee-msg` · พิมพ์แล้ว helper หาย (`aria-describedby` = null) · หัวการ์ด "ไม่ระบุผู้รับ / No payee" · Save ไม่ถูก block
- **D2 (050a AC6):** "จ่ายบิล" ไม่มี biller → bills Medium → `controlWarn` + "ตรวจสอบช่องนี้ / Check this field" ผูก `aria-describedby` บน `CategoryPicker`
- `scrollWidth` = 320 (ไม่มี horizontal scroll) · พบ **BUG-016 (Low)**: ปุ่ม X หัวการ์ดทับคำว่า "รายจ่าย" ที่ 320px (น่าจะมีมาก่อน PR นี้)

### 11.4 ผลต่อ ticket

| Ticket | AC ที่ผ่าน | AC ที่ไม่ผ่าน / ค้าง | QA |
|---|---|---|---|
| **OMX-051** | AC1–AC4 (TC-170, 171) | — | ✅ **Pass** |
| **OMX-049** | AC1–AC6, AC9, AC10 (TC-172–174, 183) | **AC7** Layer B arrow template ×2 ไม่มี (TC-175) · **AC11** promote เข้า qaGolden แค่ 6 ใบ ขาด r06, r07, r08, r11–r16 (TC-176) · AC8 (ผู้ใช้ re-test 3 ใบบนเครื่องตัวเอง) รอหลัง deploy — ไม่ block merge ตาม AC | ❌ **Fail → progress** |
| **OMX-050a** | AC1–AC6, AC9, AC10 (TC-177, 178, 180) | **AC7** restaurant bill template "…FOOD" ไม่มี (TC-175) · AC8 = เหมือน 049 AC8 | ❌ **Fail → progress** |
| **OMX-050b** | AC1–AC5, AC7, AC8 (TC-179, 180) | **AC6** marketplace e-wallet template ไม่มี (TC-175) | ❌ **Fail → progress** |
| **OMX-053** | AC1–AC5 (TC-181) | — | ✅ **Pass** |
| **OMX-054** | AC1–AC3 (TC-182) | — | ✅ **Pass** |

ส่วน functional (parser + UI) ของ 049/050a/050b ผ่านครบและเกิน gate · ที่ไม่ผ่านคือ **test asset ที่ AC ระบุไว้** (Layer B template ภาพใหม่ 4 ใบ + promote fixture) · Dev บอกว่า gen ภาพในเครื่องไม่ได้ แต่ **QA ยืนยันว่าในเครื่องนี้ Playwright รันกับ system Chrome ได้แล้ว** → `PW_CHROMIUM_PATH=/usr/bin/google-chrome node tests/fixtures/slips/generate.mjs` (generator รองรับ env นี้อยู่แล้ว) แล้วให้ CI benchmark บันทึก `benchmark-results.json` ใหม่ · ทางเลือก: PO waive/ย้าย 3 AC นี้ไป S3 ตาม Change Coordination §8 แล้ว QA เปลี่ยนเป็น Pass ได้ทันที · **ทั้ง 6 ticket อยู่ใน PR เดียว → แนะนำไม่ merge PR #3 จนกว่าจะเลือกทางใดทางหนึ่ง**

### 11.5 r08 (โอนเข้าบัญชีตัวเอง) — ความเห็น QA

- **QA เห็นด้วยกับการนับ payee ว่าง = ผ่าน** สำหรับ r08: AC10 ของ OMX-049 (v8) เขียนไว้แล้วว่า "r08 … passes with payee empty (AC4)" — ไม่ใช่การตีความใหม่ของ Dev · ผู้รับ = เจ้าของบัญชีเอง ถ้า parser คืนชื่อนั้นจะชน sender guard (AC4) ซึ่งเป็นกฎความปลอดภัยที่สำคัญกว่า (ป้องกันการเดาชื่อผู้โอนเป็นผู้รับบนสลิปอื่นทั้งหมด) · ผล UX: Review แสดง helper D1 ให้กรอกเอง = พฤติกรรมที่ถูก "ไม่เดา"
- ข้อสังเกต: gate ≥ 12/16 **ผ่านเพราะกฎนี้พอดี** (strict = 11/16) → PO ควรยืนยันเป็นลายลักษณ์อักษรใน Review และรายงานทั้งสองตัวเลข · category r08 = `other` (ควร `transfer`) ยังเป็น gap → OMX-039 AC5 (S3) · เมื่อ OMX-039 รู้ชื่อเจ้าของบัญชี ควรเปลี่ยน r08 เป็น "payee = ชื่อตัวเอง / ป้าย 'บัญชีตัวเอง'" และนับแบบ strict

### 11.6 PR #2 — OMX-048 `post-deploy.yml` review + OMX-028

| ประเด็น | ผล |
|---|---|
| Trigger | `workflow_run` ของ "Deploy to GitHub Pages" `types: [completed]`, `branches: [main]` + job-level `if` conclusion == success · `workflow_dispatch` (input `base_url`) ✅ · deploy.yml ไม่มี `pull_request` → fork ไม่สามารถทำให้ workflow นี้รัน ✅ |
| Permissions / secrets | `contents: read` ระดับ workflow · ไม่มี secret ใหม่ · `persist-credentials: false` ✅ |
| Injection | `inputs.base_url` ส่งผ่าน `env` แล้วใช้ `"$BASE_URL"` ใน shell (ไม่ inline `${{ }}` ใน script) + ตรวจรูปแบบ `https://…/` ✅ |
| Pinned actions | checkout `11d5960…` = v4.4.0 · setup-node `49933ea…` = v4.4.0 · upload-artifact `ea165f8…` = v4.6.2 — **QA ตรวจกับ tag จริงด้วย `git ls-remote` ตรงทั้ง 3** ✅ · `@lhci/cli@0.16.1` pin version ✅ |
| Live project / spec | job `e2e-live` = mobile + desktop + real-ocr, `--grep-invert "Google Photos\|Layer B"` (ตรง 048 AC1 "non-Google") · project `live` แยก (`testIgnore` เพิ่ม `live-` ใน mobile/desktop) · HAR ใช้สลิปสังเคราะห์ b02/b05 เท่านั้น ✅ |
| `lighthouserc.json` | 3 runs, mobile preset default · a11y median ≥ 0.90 = **error** · LCP median ≤ 2.5 s = warn (048 AC2 แค่ "recorded" → เหมาะสม) · `lhci-summary.mjs` ใช้แค่ node builtins (job นี้ไม่ `npm ci`) ✅ |
| HAR check | allowlist = origin เดียว · Tesseract worker/core/lang มาจาก origin เรา · visit 2 ไม่โหลดซ้ำ (HTTP cache/304/IndexedDB) · upload HAR (content omit) + summary.json ✅ |
| Main-only guard (`deploy.yml`) | `Build for Pages` มี `if: github.ref == 'refs/heads/main'`, `needs: ci` คง implicit `success()` · `Deploy` needs build → skip ตาม ✅ |
| `.gitleaksignore` | fingerprint เดียว (backup key ใน `storage.test.ts`) — false positive จริง ✅ |
| ข้อสังเกต (ไม่ block) | `concurrency: cancel-in-progress: true` — dispatch ระหว่างที่ workflow_run กำลังรันจะยกเลิกตัวแรก (ยอมรับได้) · `deploy.yml` ยังใช้ `actions/*@v4` แบบไม่ pin (tech debt เดิม) · CI ของ PR #2 (`45220797909`) ✅ |

**OMX-028 — QA: ✅ Pass (ทุก AC)** · AC1: draft PR #1 (closed, merged = false) + `workflow_dispatch` run **`45218667703`** บน `ci/omx-028-failing-proof` → `ci / Lint·typecheck·unit` = failure (test:coverage), `ci / Secret scan` = failure, Build ×2 / E2E / **Build for Pages / Deploy = skipped** (TC-184) · AC2–AC5 ✓ จาก §8.3 · ใน run นั้น skip เพราะ `needs: ci` แดง (ยังไม่มี guard ของ PR #2) — guard เป็นชั้นป้องกันเพิ่มสำหรับ dispatch บน branch อื่นที่ ci เขียว · รอ PO accept

**OMX-048 — ยังยืนยันไม่ได้ (คง progress)** · checklist หลัง merge PR #2:
1. Merge PR #2 → deploy run บน `main` เขียว → ตรวจว่า "Post-deploy verification" ถูก trigger อัตโนมัติ (`workflow_run`) — ถ้าไม่ trigger ในรอบแรก ให้ *Actions → Post-deploy verification → Run workflow* บน `main`
2. `live-ready` ✅ (title "Spendy Money", Tesseract worker + `tha`/`eng` ตอบ 200)
3. `e2e-live-report`: ทุก journey ที่ไม่ใช่ Google ผ่าน (AC1) — ดู skipped ว่ามีแค่ by design
4. `lighthouse-live`: median a11y ≥ 0.90 ทั้ง `/` และ `#/add` + บันทึก median LCP ลง §8 / TC-139 (AC2, OMX-029 AC1)
5. `har-live`: `summary.json` — ไม่มี request นอก origin, Tesseract จาก origin เรา, visit 2 ไม่ดาวน์โหลดซ้ำ (AC3, OMX-030 AC1) + เปิด HAR ตรวจสุ่ม
6. ถ้าทั้งหมดผ่าน → PO ทำ AC4 (ย้าย "Accepted (pending deploy)" → Done + tag `v0.1.0-uat`) · ถ้าแดง → QA เปิด bug
7. หลัง merge PR #3 + deploy: re-verify BUG-009/010/011/013/014 บน live (workflow นี้ + ผู้ใช้ re-test สลิปจริงบนเครื่องตัวเอง = 049/050a AC8)

### 11.7 Recommendation

- **PR #2:** ✅ พร้อม merge จากมุม QA (merge ก่อน PR #3 เพื่อให้ post-deploy ตรวจ deploy ของ PR #3 ได้)
- **PR #3:** ⚠️ **ยังไม่ merge** — parser/UI ผ่านและผลบนสลิปจริง (raw + redacted) ตรงกับที่ Dev รายงานทุก field, ไม่มีชื่อผู้โอนหลุด, CI เขียว · ขาด Layer B template 4 ใบ + promote fixture (049 AC7/AC11, 050a AC7, 050b AC6) → Dev เพิ่ม (gen ได้ด้วย system Chrome) **หรือ** PO waive/ย้าย S3 · 051/053/054 QA pass
- Bugs ใหม่: **BUG-016 (Low)** เท่านั้น · High ที่ยังไม่แก้หลัง PR #3 = 0

## 12. PR #3 re-test และหมวดที่ผู้ใช้ยืนยัน (2026-12-14)

> Owner: QA · `feat/s2-parser-fixes` @ `b562566` (Dev แก้ตาม §11: `37a77e0` 049 b19/d25 + qaGolden 16 ใบ · `ca79e2c` 050a b20 · `82094ca` 050b b21 · `b562566` BUG-016) + commit QA (fixture หมวดที่ผู้ใช้ยืนยัน) · ยังไม่ merge

### 12.1 CI / regression

| Check | ผล |
|---|---|
| CI run `49235497755` (pull_request) + `49235491979` (push) | ✅ ทุก job · E2E 92 passed · benchmark 31 ภาพ: type 100 / amount 96.8 (30/31, b16 = BUG-007) / category 100 / date 100 / time 100 · payee 20/31 (64.5%), CER 0.283 |
| Local `npm run ci` @ `b562566` | ✅ Vitest 427/427 · build + size 172.8 KB gz |
| Local e2e (system Chrome, `PW_CHROMIUM_PATH=/usr/bin/google-chrome`) | ✅ mobile + desktop + real-ocr **92 passed / 6 skipped** (เคส BUG-016 skip บน desktop by design) · benchmark ตรงกับ CI · ไม่ commit `benchmark-results.json` จากเครื่อง |
| Privacy | ภาพใหม่ b19/b20/b21/d25 = สลิปสังเคราะห์ ("สลิปทดสอบสังเคราะห์", ธนาคาร/ชื่อสมมติ) · denylist ชื่อ/เลขจริง 0 match ใน diff |

### 12.2 049 / 050a / 050b ตาม AC ที่ค้างจาก §11

| AC | ผล |
|---|---|
| 049 AC7 — arrow template ×2 | ✅ b19 + d25 (rotate/blur/JPEG q45) payee ถูก, `payeeSource = arrow` (assert รายใบใน `layerBRecorded.test.ts`) |
| 049 AC11 — promote สลิปจริงเข้า Layer A | ✅ `real-redacted-r01…r16` ครบ (open defect เป็น `knownBug` → `it.fails`) |
| 050a AC7 — restaurant bill "…FOOD" | ✅ b20 → `food`, `payeeExtra = "TESTGRILL FOOD"` (payee ✗ เพราะ OCR "ไก่ข่าง" — AC ไม่บังคับ) |
| 050b AC6 — marketplace e-wallet | ✅ b21 → `shopping` (Lazada keyword), payee ถูก |
| Layer B เดิม 27 ใบ | ✅ ไม่เปลี่ยน (type/category/date 100%, amount 26/27) |

### 12.3 หมวดที่ผู้ใช้ยืนยัน (FB-015) → วัด category ใหม่

ผู้ใช้ตอบ UQ7/UQ8: r04 housing · r06 food · r07 other · r09 **food** · r10 **donation** · r11 **other** · r13 **other** · r14 **travel** · r08 payee ว่าง = ผ่าน (ยืนยัน) → `expected.json` + `expected.local.json` ทุกใบ `categoryStatus: clear`

| กลุ่ม | ผล (redacted CI = raw local) |
|---|---|
| **หมวดที่มีในแอป (n = 14)** | **7/14 (50%)** ✓ r01, r02 transfer · r03 food · r05, r16 transport · r07, r13 other |
| ✗ ในกลุ่ม 14 | r04 → other (housing, BUG-018) · r06 → other (food, BUG-018) · r09 → other (food, BUG-018) · **r11 → shopping High (other, BUG-017 — ผิดแบบไม่ highlight)** · r08 → other (transfer, OMX-039) · r12 → other (shopping, OMX-056) · r15 → other (food, re-OCR) |
| **ต้องรอหมวดใหม่ (OMX-058)** | r10 `donation` (parser ให้ `other` = fallback ที่ดีที่สุดในแอปตอนนี้) · r14 `travel` (parser ให้ `other`) — ไม่นับเป็นถูก/ผิด |
| Gate 050a AC10c (≥ 60% ของชุดที่ยืนยัน, ปัดขึ้น) | **≥ 9/14 → NOT MET (7/14)** |
| เทียบเดิม | 23 พ.ย.: ใบชัด 6/9 (r10 นับเป็น `other` ถูก, 7 ใบ pending ไม่นับ) — parser ไม่ได้เปลี่ยน ต่างกันที่ ground truth |

**Ratchet (`realSlips.test.ts`):** แทน `category: 9` / `categoryClear: 6` ด้วย `categoryInApp: 7` (นับเฉพาะ 14 ใบที่หมวดมีในแอป, ตรวจด้วย `EXPENSE_CATEGORIES`) — เป็นการวัดใหม่บน ground truth ใหม่ ไม่ใช่ลดเกณฑ์ · gate 9/14 แสดงในตาราง (`NOT MET`) และ comment ใน test · `qaGolden`: r07/r13 assert `other` (ผ่าน), r04/r06/r09/r11 assert หมวดที่ยืนยัน + `knownBug` BUG-017/018 (`it.fails` → จะแดงเมื่อแก้แล้ว), r14 ไม่ assert

### 12.4 หลักฐานผู้ใช้บนเว็บจริง (Samsung S25 Ultra, build ก่อน PR #3, 14 ธ.ค.)

- **Multi-upload:** เลือก 5 สลิป make พร้อมกันได้ → FB-016 ปิดได้ (PO) · TC-008 มีหลักฐาน Android บางส่วน
- **ยอดเงินถูก 1/5:** 12,000.00 → ว่าง · 180.00 → **13.00** · 90.00 → **1.00** · 40.00 → **1.00** · 250.00 ✓ · หมวด Other 5/5 → ยืนยัน **BUG-011 บน live** (ก่อนแก้) และสอดคล้องกับ TC-163 เดิม
- "1.00" ตรงกับรูปแบบ BUG-011 ที่ OMX-053 แก้แล้ว (เลขตัวแรกของบรรทัดขยะใต้ "จำนวน") · **"180.00 → 13.00" อาจเป็นรูปแบบใหม่** · 12,000 → ว่าง อาจเป็น BUG-012 (ยอดแตกบรรทัด)
- **รอผู้ใช้ส่งรูป 5 ใบ** → QA รัน OCR + `parseSlip` ของ PR #3 (local-only, redaction ตาม README) เพื่อยืนยันว่าแก้แล้ว ก่อนปิด BUG-011 บน live

### 12.5 BUG-016 re-test

ปุ่ม ย่อ/ขยาย 44px ไม่ทับยอดแล้ว (TC-185 + e2e ใหม่ใน `qa.spec.ts`) → **Closed** · แต่คำว่า "รายจ่าย/Expense" ถูก ellipsis จน **กว้าง 0px** ที่ 320px (TH ทุกยอด; EN และ 360/375px เมื่อยอด 7 หลัก) → **BUG-019 (Low)** — ประเภทยังสื่อด้วย "−" สีแดง + ไอคอน และ screen reader ยังอ่านได้

### 12.6 ผลต่อ ticket

| Ticket | QA |
|---|---|
| **OMX-049** | ✅ **Pass** — AC1–AC7, AC9–AC11 · AC8 (ผู้ใช้ re-test บนเครื่อง) รอหลัง deploy |
| **OMX-050a** | ❌ **Fail → progress** — AC1–AC7, AC9 ผ่าน แต่ **AC10c bundle gate 7/14 < 9/14** หลังผู้ใช้ยืนยันหมวด (BUG-017 = rule ผิดแบบ High, BUG-018 = rule ขาด) · ทางออก: แก้ BUG-017 (+1 → 8/14) และอย่างน้อย 1 ใบจาก BUG-018 แบบไม่ overfit, **หรือ** PO ตัดสินเปลี่ยน gate ตาม §8 (QA ไม่ลดเกณฑ์เอง) |
| **OMX-050b** | ✅ **Pass** — AC1–AC8 (b21 shopping, r05/r16 transport) |
| 051 / 053 / 054 / 028 | คง QA pass จาก §11 (ไม่มีการเปลี่ยนที่กระทบ) |

⚠️ 049/050a/050b เป็นชุดเดียวกัน (joint dependency) และอยู่ใน PR #3 เดียว → **PR #3 ยังไม่ควร merge จนกว่า 050a ผ่านหรือ PO ตัดสิน**

## 13. Sprint 2 — final QA 15 ธ.ค.

> Owner: QA · 2026-12-15 ~23:00 น. · PR #3 `feat/s2-parser-fixes` @ `2999f61` (Dev `857f356` = OMX-050a re-test) — **ยังไม่ merge** · OMX-048 บน live: PR #2 merge แล้ว (`2046e55`) → Deploy run `49237386459` ✓ → Post-deploy verification run `49238028553` ✓

### 13.1 CI / regression (PR #3)

| Check | ผล |
|---|---|
| `npx vitest run src/domain/slip/realSlips.test.ts` | ✅ 3/3 (รวมเคส "redaction is neutral" ที่รันเฉพาะเครื่องที่มี `ocr-raw.local.json`) · category in-app **9/14 — gate met** |
| Local `npm run ci` (typecheck, lint, i18n, Vitest + coverage, build, size) | ✅ Vitest **464/464** (19 files) · coverage lines 98.72% / branches 91.45% · initial JS **173.1 KB gz** ≤ 300 |
| CI ของ PR #3 @ `2999f61` — run `49582728678` (pull_request) + `49582719338` (push) | ✅ ทุก job: Secret scan · Lint·typecheck·unit · Build without/with-google · E2E **92 passed / 6 skipped** · มีแค่ annotation Node 20 deprecated (BUG-020) |
| Local e2e (system Chrome, `PW_CHROMIUM_PATH`) | ✅ mobile + desktop + real-ocr **94 passed / 6 skipped** · benchmark 31 ภาพ: type 100 / amount 96.8 / category 100 / date 100 / time 100 · payee 20/31 (64.5%), CER 0.283 = เท่าเดิม · ❌ project `live` ล้มเมื่อรันกับ `vite preview` (2 รอบติด) → **BUG-021 (Low, test infra)** — CI ไม่รัน project นี้, บน Pages ผ่าน · ไม่ commit `benchmark-results.json` จากเครื่อง |
| Layer A `qaGolden` / Layer B recorded | ✅ category 100% ไม่เปลี่ยน · r04/r12 `knownBug` ถูกล้าง (assert หมวดที่ผู้ใช้ยืนยันแล้วผ่าน) · r06/r09/r11 ยัง `it.fails` |
| Negative tests (`categoryGeneric.test.ts`, Dev) | ✅ Airport Rail Link / แอร์พอร์ต / ซ่อมรถ / เสือ / ค่าแรงแม่บ้าน ไม่ match · Café Amazon ในห้าง = food High · Shopee/Uniqlo High · memo ไม่ใช้นอก layout make, ไม่ใช้เมื่อมี label ตามหลังเลขอ้างอิง |
| Privacy | `git diff origin/main...HEAD`: ภาพใน diff = สลิปสังเคราะห์ b19/b20/b21/d25 เท่านั้น · denylist ชื่อ/เลขจริง (76 บรรทัด + 60 token) **0 match** · `images/`, `*.local.json` ยัง git-ignored · ไฟล์ temp ของ QA ลบแล้ว |

### 13.2 สลิปจริง n = 16 — OCR ดิบ (local-only) เทียบ redacted

วิธีเดียวกับ §11.2: test ชั่วคราวใน `src/` → `parseSlip` ของ branch นี้บน `ocr-raw.local.json` → เทียบ `expected.local.json` → ลบทิ้ง · ไม่มีชื่อ/ข้อความจริงในเอกสารนี้

| Field | Dev รายงาน | QA redacted (CI + local) | QA raw (local) | ตรงกัน |
|---|---|---|---|---|
| type | 16/16 | 16/16 | 16/16 | ✅ |
| amount / ยอดผิดแบบเงียบ | 15/16 / 0 | 15/16 / 0 | 15/16 / 0 (r14 ว่าง = BUG-012) | ✅ |
| date / time | 16/16 / 16/16 | 16/16 / 16/16 | 16/16 / 16/16 | ✅ |
| payee | 12/16 | 12/16 | 12/16 (รวม OCR variant ที่ยอมรับ + r08 ว่าง = ผ่าน) | ✅ |
| ชื่อผู้โอนเป็น payee | 0/16 | 0/16 | **0/16** | ✅ |
| **category (หมวดที่มีในแอป, n = 14)** | **9/14** | **9/14 (64.3%)** | **9/14** | ✅ — gate 050a AC10c ≥ 9/14 **ผ่านพอดี** |

- ✓ ใหม่: **r04** `housing` (memo "ล้างแอร์" → คำบริการทั่วไป, High, `field: memo`) · **r12** `shopping` (memo "ค่ากางเกง" → "กางเกง", High) — ทั้งสองมาจาก rule ทั่วไป ไม่ใช่ชื่อร้าน (ตรงเงื่อนไข anti-overfit ของ AC10c)
- ✗ ที่เหลือ: r06, r09 → `other` Low + highlight (BUG-018) · r11 → `shopping` **Medium + highlight** (BUG-017, Low) · r08 → `other` (OMX-039) · r15 → `other` (ชื่อร้าน OCR เพี้ยน) · r10/r14 = หมวดใหม่ (OMX-058) รายงานแยก
- **memo ไม่มีป้ายของ make (9 ใบ):** อ่านได้ **4/4** ใบที่มี memo (r04, r08, r12, r14 ตรง ground truth ทุกตัวอักษร) · อีก 5 ใบ (r01, r05, r07, r11, r15) = `null` → **ไม่พบขยะ** (การ์ตูน/โลโก้, QR, เลขอ้างอิง, รหัสร้านค้า) · ชื่อ/token จริงใน memo 0 · K PLUS / Krungthai ไม่เข้า rule (ไม่มี "สแกนเพื่อตรวจสอบ")
- **Probe เพิ่ม (synthetic, ต่อท้าย r01 redacted):** ขยะคอลัมน์ขวา, ละติน `Zh =a`, `[EE`, บล็อก QR, `เลขที่อ้างอิง 2: …`, เลขยาว, ตัวอักษรเดียว, > 3 บรรทัด → `null` ✓ · ⚠️ ข้อสังเกต: บรรทัดขยะที่ OCR ออกมาเป็นคำไทย (เช่น `รกบไม้`, `เวรม en กร` ที่อยู่กลางสลิป r01/r15) ถ้าไปอยู่**คอลัมน์ซ้ายหลังเลขอ้างอิง**จะถูกอ่านเป็น memo — ไม่พบในสลิปจริง 9 ใบ และผลกระทบแค่ note ที่ผู้ใช้เห็น/แก้ได้ (หมวดเปลี่ยนเฉพาะเมื่อขยะ match keyword) → ไม่เปิด bug, เสนอ negative fixture ใน OMX-056 (S3)
- r10 (K PLUS) memo = disclaimer "หมายเหตุ: ธนาคาร…" — พฤติกรรมเดิม (BUG-015 b) ไม่ใช่จาก commit นี้

### 13.3 OMX-048 — Post-deploy verification บน live (run `49238028553`)

ตรวจซ้ำด้วย `gh run view 49238028553` + `gh run view --job=<id> --log` (artifact download ถูก proxy บล็อก) · trigger = `workflow_run` อัตโนมัติหลัง Deploy run `49237386459` (ทุก job ✓ รวม Build for Pages + Deploy) · `TEST_REF` = `2046e55`

| AC | Job | ผล |
|---|---|---|
| — | Live site is up (`151477505044`) | ✅ title "Spendy Money", Tesseract worker + `tha`/`eng` ตอบ 200 |
| **AC1** | E2E on live (`151477549424`) | ✅ **86 passed / 5 skipped** / 0 failed (mobile + desktop + real-ocr, ไม่รวม Google Photos + Layer B) |
| **AC2** (+ OMX-029 AC1) | Lighthouse mobile ×3 (`151477549454`) | ✅ simulated Slow 4G, CPU ×4, Lighthouse 13.6.0 · `/` median LCP **0.76 s** (842/754/755 ms), a11y **100**, perf 100 · `#/add` median LCP **0.76 s** (835/754/756 ms), a11y **100**, perf 100 · `lhci assert` ผ่าน |
| **AC3** (+ OMX-030 AC1) | HAR upload → OCR → save (`151477549601`) | ✅ 1 passed · 32 requests, **`foreign: []`** · visit 1 worker / core / `tha` / `eng` จาก `https://jaijimjim.github.io/spendy-project/tesseract/…` (200) · visit 2 `fromCache: true`, 0 bytes |
| AC4 | PO | รอ PO: ย้าย "Accepted (pending deploy)" → Done + tag `v0.1.0-uat` |

**TC ที่เปลี่ยน:** TC-139 Blocked → **Pass** · TC-135 คง Blocked (Lighthouse a11y บน Pages ✅ แล้ว เหลือ screen reader + 200% zoom บนอุปกรณ์ → OMX-043) · TC-008 คง Blocked (iOS/กล้อง) · ใหม่ TC-186/187/188 Pass · **Annotation:** actions ที่ pin ใน `post-deploy.yml` (checkout/setup-node/upload-artifact v4.x) + `@v4`/gitleaks `@v2` ใน `ci.yml`/`deploy.yml` target Node 20 (deprecated) → **BUG-020 (Low, tech debt)**

### 13.4 ผลต่อ ticket

| Ticket | QA | หมายเหตุ |
|---|---|---|
| **OMX-050a** | ✅ **Pass** | AC1–AC7, AC9, **AC10c 9/14** (redacted = raw) · AC8 ผู้ใช้ re-test หลัง deploy · ผ่านแบบไม่มี margin — ถ้า re-OCR บน live ทำให้หลุด 1 ใบจะต่ำกว่า gate |
| OMX-049 / 050b / 051 / 053 / 054 | ✅ Pass (คงเดิม) | ตัวเลขไม่ถอย · 049/050a AC8 + BUG-011 FB-017 (UQ11 รูป 5 ใบ) รอหลัง deploy |
| OMX-028 | ✅ Pass (คงเดิม) | deploy ผ่าน PR #2 แล้ว — รอ PO accept |
| **OMX-048** | ✅ **Pass (AC1–AC3)** | AC4 = PO |

### 13.5 Bugs (สำหรับ Sprint Report §5.1)

21 bugs · **Critical 0 · High 4 · Medium 6 · Low 11** · Closed 8 · Fixed in PR #3 รอ re-verify บน live 4 (BUG-009, 010, 011 High · 013 Medium) · **ยังเปิด 9 — ทั้งหมด Low** (007, 012, 014*, 015*, 017*, 018*, 019, 020, 021; * = partially fixed) · ใหม่วันนี้: BUG-020, BUG-021 · BUG-017 Medium → Low · แผนแก้ราย bug: [`bug-report.md` Summary](bug-report.md#summary)

### 13.6 Recommendation

- **PR #3: ✅ พร้อม merge จากมุม QA** (PO accept + ผู้ใช้อนุมัติ merge) — CI เขียว, สลิปจริงผ่านทุก gate, ไม่มี High/Critical เปิด, privacy ผ่าน
- หลัง merge + deploy: post-deploy รอบสองต้องเขียว → re-verify BUG-009/010/011/013 บน live → ปิดเป็น Closed · ผู้ใช้ re-test FB-011 3 ใบ + FB-017 5 ใบ (049/050a AC8)
- **OMX-048: ✅ QA pass** → PO ทำ AC4 (92 pts Sprint 1 → Done + tag `v0.1.0-uat`)

## 14. Sprint 3 Day 1 — 061/064

> Owner: QA · 2026-12-16 · `feat/s3-dev-061-064` @ `76a1766` (OMX-064 `4341ee2`, OMX-061 `0b59c68`) — **ยังไม่ merge** · QA worktree `qa/s3-061-064` · ข้อมูลทดสอบสังเคราะห์ทั้งหมด (fake OCR + seed) — ไม่ใช้สลิปจริง

### 14.1 CI / regression

| Check | ผล |
|---|---|
| CI run `49699995586` (push, `76a1766`) | ✅ ทุก job: Lint·typecheck·unit (รวม `actions:check`) · Secret scan · Build without/with-google · E2E **112 passed / 26 skipped** |
| Annotations (`gh api …/check-runs/<id>/annotations` ทั้ง 5 job) | ✅ **ไม่มี "Node.js 20 is deprecated"** แล้ว — เหลือแค่ Playwright run summary (notice) · gitleaks log: "[jaijimjim] is an individual user. No license key is required." · 3 commits scanned, no leaks |
| Local `npm run ci` | ✅ typecheck · lint · i18n · `actions:check` (26 refs) · Vitest **463 + 1 skipped** · build · initial JS 173.4 KB gz ≤ 300 |
| Local e2e ทุก project (system Chrome) | ✅ รอบ 2: **114 passed / 26 skipped** (รวม `reflow.spec.ts` 20/20, ไม่มี project `live`) · รอบ 1: 113 + **1 flaky** `app.spec.ts:96` mobile ("−801,000.00") → รันเดี่ยว 16/16 ผ่าน → **BUG-025 (Low, test infra)** · benchmark accuracy ไม่เปลี่ยน, ไม่ commit `benchmark-results.json` |

### 14.2 OMX-064 — code review

- **Pin:** 8 actions × 26 `uses:` เป็น SHA เต็ม + `# vX.Y.Z` (orchestrator ยืนยัน tag → SHA ด้วย `ls-remote`) · gitleaks `e0c47f4` = v3.0.0 `runs.using: node24` (อ่านจาก repo ที่ SHA นั้น)
- **`actions:check`:** ตรวจ format (SHA 40 hex + comment เวอร์ชัน) + major ขั้นต่ำที่เป็น Node 24 ต่อ action + action ที่ไม่รู้จัก → **ทำงานจริง** — แก้ `ci.yml` ชั่วคราวเป็น `@v4` → exit 1 แล้ว revert · ช่องโหว่: บรรทัดที่ comment มีหลายคำ / flow mapping ถูกข้ามเงียบ ๆ, ไม่ตรวจ SHA ↔ comment (ออกแบบไว้) → **BUG-024 (Low)**
- **Permissions:** ไม่เปลี่ยน (`ci`/`post-deploy` = `contents: read`; `deploy` = `contents: read`, `pages: write`, `id-token: write`)
- **Breaking changes:** upload-artifact v7 เพิ่ม `archive` (default true = zip เหมือนเดิม) · download-artifact v8 `digest-mismatch` default `error` + ไม่ unzip ไฟล์ที่ไม่ใช่ zip — workflow ใช้ by name + zip → ไม่กระทบ (E2E job โหลด `dist` สำเร็จ) · v5 เปลี่ยน path เฉพาะ download by ID (ไม่ได้ใช้) · gitleaks v3: "no changes to inputs, outputs, or behavior" · **`GITLEAKS_LICENSE` ไม่ต้องใช้** สำหรับ repo ของ personal account (README ที่ SHA + log ยืนยัน) — ต้องใช้ถ้าย้าย repo ไป organization
- **BUG-021:** project `live` มีเฉพาะเมื่อมี `E2E_BASE_URL` (`--list`: 0 → 1) · `post-deploy.yml` ยังตั้ง env + `--project=live` ✓
- **ยังตรวจไม่ได้:** `deploy.yml` (configure-pages v6, upload-pages-artifact v5, deploy-pages v5) และ `post-deploy.yml` รันเฉพาะ `main` → TC-201 หลัง merge

### 14.3 OMX-061 — ตรวจด้วยตา

วิธี: build branch + `vite preview :4175`, baseline `sprint-3` build แยก `:4176` · Playwright + `/usr/bin/google-chrome` (Pixel 7 emulation, DPR 1) · Review (2 สลิปสังเคราะห์ 1,234,567.89 / 9,876,543.21), Transactions, Home (seed ยอด 7–8 หลัก + payee ยาว), ฟอร์ม, Add, Settings · 320/390/1280 × light/dark × TH/EN + text 200% (390, 320) + toast · ~70 ภาพ (นอก repo) + วัด `scrollWidth` / bounding box

| AC | ผล | หลักฐาน |
|---|---|---|
| AC1 คำบอกประเภท 320/360/375 | ✅ | ขึ้นบรรทัดใต้ยอดชัดเจนทั้ง TH/EN/light/dark · ที่ 320 ยอดตัด "−1,234,⏎567.89" หลัง comma (อ่านได้, ตามที่ Dev แจ้ง) · 1280 อยู่บรรทัดเดียวกับยอด |
| AC2 200% @ 390 ทุกหน้า | ⚠️ **TH ✅ / EN ❌** | TH ทุก route 390 (เดิม Home 557, Add 554) · EN: Settings **485**, Add (มีคิว) **417**, Transactions **392**, bottom nav ล้น 3px + ป้ายติดกัน → **BUG-023 (Medium)** · RF ทดสอบแค่ TH |
| AC3 แถวรายการ wrap | ✅ | ชื่อไทยยาว 2 บรรทัด ไม่ตัดกลางคำ · แถวสูงขึ้นเมื่อ wrap, ที่ 320 ยอด 7 หลักย้ายลงใต้ชื่อ — ไม่ทับกัน ไม่ล้น |
| AC4 toast ไม่บังปุ่มหลัก | ✅ | Review (บันทึก 1/2) + ฟอร์ม ("บันทึกและเพิ่มอีก") 320/390 ปกติ/200% — toast อยู่เหนือ footer เสมอ (baseline ฟอร์มซ้อนปุ่ม 3px) · e2e AC4 มีเฉพาะ Add 390 |
| ขนาดปกติไม่แย่ลง | ⚠️ | ไม่มี h-scroll ทุกภาพ, dark ไม่มีปัญหา, 1280 เหมือนเดิม · **แย่ลง 1 จุด:** ไทล์รายรับ/รายจ่าย Home ตัดกลางตัวเลข ("−11,235,999.8⏎8" ที่ 390, "+4,620,000.⏎00" ที่ 320; 7 หลักตัดที่ ≤ 360px, 8 หลักที่ ≤ 390px) → **BUG-022 (Low)** · หมวดที่ 320 ("ช้อป⏎ปิ้ง") ตัดเหมือน baseline |

ข้อสังเกต (มีอยู่ก่อน, ไม่เปิด bug): Review card ที่ 320px บรรทัดวันที่ถูกตัด "13 พ.ย. 2569 ·" (เวลาไม่แสดง — ดูได้ในฟอร์มที่ขยาย)

### 14.4 ผลต่อ ticket

| Ticket | QA | หมายเหตุ |
|---|---|---|
| **OMX-064** | ✅ **Pass** (AC1, AC2) | BUG-020/021 Fixed in branch · TC-201 (deploy/post-deploy annotation) ตรวจหลัง merge · BUG-024 Low → backlog ไม่ block |
| **OMX-061** | ❌ **Fail — ส่งกลับ Dev** | AC1/AC3/AC4 ✅ · **AC2 EN ไม่ผ่าน (BUG-023 Medium)** · BUG-022 regression Low แนะนำแก้รอบเดียวกัน (`<wbr>` หลัง comma) + เพิ่ม EN ใน RF AC2 · BUG-019 Fixed in branch |

### 14.5 Bugs

25 bugs · **Critical 0 · High 4 · Medium 7 · Low 14** · ใหม่: **BUG-022** (Low), **BUG-023** (Medium), **BUG-024** (Low), **BUG-025** (Low) · BUG-019/020/021 → Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy · รายละเอียด [`bug-report.md`](bug-report.md#summary)

### 14.6 Recommendation

- **OMX-064:** พร้อม merge จากมุม QA · หลัง merge ดู Deploy + Post-deploy run ว่าไม่มี annotation Node 20 และ live 200 (TC-201)
- **OMX-061:** ยังไม่พร้อม accept — แก้ BUG-023 (+ BUG-022) แล้ว QA re-test EN 200% ทุก route + ไทล์ Home · ถ้า PO ต้องการ merge 064 ก่อน ต้องแยก commit 061 ออก (อยู่ branch เดียวกัน)

## 15. Sprint 3 Day 1 — OMX-060a

> Owner: QA · 2026-12-16 · `feat/s3-dev-061-064` @ `3f044e9` (merge เข้า `qa/s3-061-064`) — **ยังไม่ merge** · สมมติฐาน **A-DQ1 = ยืนยันยอดทุกใบ** (Sprint 3 Planning §2) · ข้อมูลสังเคราะห์ทั้งหมด (fake OCR แบบ FB-017: 13.00 High · 1.00 · 1.00 · ไม่มียอด + ใบซ้ำ 245.00 + 1,200,000.00) — ไม่ใช้สลิปจริง · `vite preview :4176` + Playwright system Chrome · script/ภาพนอก repo

### 15.1 CI / regression

| Check | ผล |
|---|---|
| CI run `49702896037` (push, `3f044e9`) | ✅ Secret scan · Lint·typecheck·unit · Build ×2 · E2E |
| Local `npm run ci` | ✅ Vitest **476 + 1 skipped** (store +7, ReviewCard +5) · coverage lines 98.72% · initial JS 174.8 KB gz |
| Local e2e ทุก project | ✅ **128 passed / 28 skipped** (รวม `review-confirm.spec.ts`) · BUG-025 ไม่เกิดรอบนี้ |
| Regression: เพิ่มเอง / Google Photos (Not configured) / ส่งออก backup | ✅ (TC-216) |

### 15.2 AC

| AC | ผล | หลักฐาน |
|---|---|---|
| AC1 ใบ Low/flag ไม่ติ๊ก | ✅ | ไม่มียอด + ใบซ้ำไม่ติ๊ก · ใบ High ติ๊กไว้ (บันทึกไม่ได้จนยืนยัน) — TC-202 |
| AC2 ปุ่มนับเฉพาะใบที่ยืนยัน (ทุกใบ) | ❌ | การนับถูก (TC-203: บันทึก 1 → เหลือ 5 → ยืนยันต่อ → บันทึก 2) แต่ "ยืนยัน" ถูกตั้งเองเมื่อ blur ช่องยอด → **BUG-026 High** (TC-205) |
| AC3 แก้ยอด = ยืนยัน + copy TH/EN | ⚠️ | แก้จริง ✓ (TC-204) · blur ไม่แก้ก็นับ (BUG-026) · ลบยอดจนว่างขึ้น "ยืนยันแล้ว" (BUG-028 Low) |
| AC4 e2e 4 สลิป + axe | ✅ | `review-confirm.spec.ts` ผ่าน CI/local · axe 0 violations 10 ชุด (TC-212, 217) |

### 15.3 a11y + contrast

- **Keyboard:** tab order checkbox → ดูรูป → ยอดตรง → แก้ยอด → ฟอร์ม → ทิ้ง ✓ · Space/Enter toggle ✓ · focus เข้าช่องยอดหลัง "แก้ยอด/กรอกยอด" ✓ · ring 2+2px ✓
- **Names/state:** group ชื่อ = ข้อความสถานะ · "ยอดตรง — รายการ n" + `aria-pressed` · ไม่พึ่งสี (icon ○/△/✓ + คำ)
- **aria-live:** `role=status` polite — DOM เปลี่ยนทุกครั้ง (1 → 0 → 1 → 2 จาก 6) ✓ · ประโยคเตือนยาวถูกอ่านซ้ำทุกครั้ง (ข้อสังเกต)
- **Contrast (computed, light/dark):** คำถาม verify 7.43/9.54 · ขอบ verify-border 4.00/7.83 (≥3) · ยืนยันแล้ว 5.05/8.51 · ยอด 17.35/14.89 · footer status 8.34/12.11 — ผ่านทั้งหมด ตรง audit §4.1
- **Touch target:** 48px ทุกปุ่ม ✓ · **Layout:** 320/390/1280 × light/dark × TH/EN ✓ · **200% ❌ BUG-027** (ปุ่มล้นกล่องและถูกการ์ดตัด — RF ไม่จับเพราะไม่มี h-scroll)
- **Reload กลางทาง:** `beforeunload` เตือน → คิวและสถานะยืนยันหายทั้งหมด (ออกแบบ R8 — คิวไม่ persist); รายการที่บันทึกแล้วอยู่ครบ

### 15.4 UX (ความเห็น QA)

- **Tap ต่อสลิป:** ก่อน 0 (ทุกใบติ๊กไว้ กดบันทึกครั้งเดียว) → หลัง **1** ("ยอดตรง" ยืนยัน + ติ๊กให้) · ใบเสี่ยงไม่ต้องติ๊กเพิ่ม · ใบซ้ำ 2 (ยืนยัน + ติ๊กเอง — ตั้งใจ) · แก้ยอด = 1 + พิมพ์
- **"ติ๊กแต่ไม่ยืนยัน ไม่ถูกบันทึก":** ปุ่ม "(x/n)" + ข้อความ footer ช่วยได้ แต่มีสองสถานะที่หน้าตาคล้ายกัน (checkbox ✓ กับ "ยืนยันแล้ว ✓") และ footer นับใบซ้ำที่ยืนยันแล้วว่า "ยืนยัน" ขณะปุ่มเป็น (0/n) → **เสี่ยงสับสน → BUG-029 (Low) ข้อเสนอให้ PO/Designer:** ไม่ติ๊กใบใดไว้ก่อนเลย (ติ๊ก = ผลของการยืนยัน) หรือสรุป "ยืนยันแล้ว x · ติ๊กแต่ยังไม่ยืนยัน y · ใบซ้ำ z" (สอดคล้อง 060b AC5) · ปุ่มที่กดแล้วเบาลง (outline) — แนะนำป้าย "✓ ยอดตรงแล้ว"
- **ปัญหาจริงที่ต้องกัน (FB-017):** 180 → 13.00 High, 90/40 → 1.00, 12,000 → ว่าง — ทุกใบบันทึกไม่ได้ถ้าผู้ใช้ไม่แตะ ✓ **ยกเว้น** แตะ/Tab ผ่านช่องยอด (BUG-026) ซึ่งเป็นพฤติกรรมปกติของคนที่ "ดูยอด" → ต้องแก้ก่อน accept

### 15.5 Bugs

29 bugs · **Critical 0 · High 5 · Medium 8 · Low 16** · ใหม่: **BUG-026 (High)**, BUG-027 (Medium), BUG-028 (Low), BUG-029 (Low, UX) · ยังเปิด 14 (High 1) · รายละเอียด [`bug-report.md`](bug-report.md#summary)

### 15.6 Recommendation

- **OMX-060a: ❌ ยังไม่พร้อม accept — ส่งกลับ Dev:** แก้ BUG-026 (ยืนยันเฉพาะเมื่อค่าเปลี่ยนจริง + unit/e2e blur) และ BUG-027 (ปุ่ม wrap ที่ 200% + assertion) · BUG-028 แก้รอบเดียวกันได้ (~เล็ก) · BUG-029 รอ PO/Designer ตัดสิน (อาจรวม 060b)
- DoD #6 (ไม่มี High เปิด) **ไม่ผ่าน** จนกว่า BUG-026 ปิด · QA re-test: TC-205, 208, 215 + RC ทั้งไฟล์

## 16. Sprint 3 — re-test 061/064/060a

> Owner: QA · 2026-12-16 ค่ำ · `feat/s3-dev-061-064` @ `786d22e` (merge เข้า `qa/s3-061-064`) — **ยังไม่ merge** · commit ที่ตรวจ: `a8e8279` BUG-023 · `430a65e` BUG-022 · `7a2af84` BUG-024 · `3fd7ede` BUG-025 · `918f3ec` BUG-026 · `3259d5c` BUG-028 · `8797dcd` BUG-027 · `786d22e` BUG-029 (โมเดลสถานะเดียว) · ข้อมูลสังเคราะห์ทั้งหมด (fake OCR แบบ FB-017 + ใบซ้ำ 245.00 + ใบซ้ำ refNo ไม่มียอด + 1,200,000.00) — ไม่ใช้สลิปจริง · `vite preview :4176` + Playwright system Chrome · script/ภาพนอก repo · หมายเหตุ: AC5–AC7 ใช้ตามข้อความใน commit `786d22e` + unit test ของ Dev (backlog/Designer spec ที่ commit แล้วยังมีแค่ AC1–AC4)

### 16.1 CI / regression

| Check | ผล |
|---|---|
| CI run `49854451658` (push, `786d22e`) | ✅ Secret scan · Lint·typecheck·unit · Build ×2 · E2E (146 passed / 40 skipped) · annotations ทุก job: ไม่มี Node 20 (มีแค่ Playwright summary) |
| CI run `49844975492` (`8797dcd`) | ❌ `app.spec.ts:13` mobile+desktop หา "1 รายการยังไม่ครบ" ไม่เจอ — commit กลางทาง, แก้ใน `786d22e` (ไม่กระทบ) |
| Local `npm run ci` | ✅ Vitest **494 + 1 skipped** (22 files) · coverage lines 98.72% · `actions:check` 26 refs + node test 8 ข้อ · initial JS 175.7 KB gz |
| Local e2e ทุก project | ✅ **150 passed / 40 skipped** (ไม่มี server ค้างที่ :4173 ก่อนรัน) |
| BUG-025 ภายใต้โหลด | ✅ `app.spec.ts` `--repeat-each=10` mobile+desktop: edit/delete 20/20 (2 ล้มจาก `test-results/` ถูกล้างโดย QA run ขนาน — ไม่ใช่แอป) |

### 16.2 Bug เดิม (re-test วิธีเดียวกับที่พบ)

| Bug | ผล | หลักฐาน |
|---|---|---|
| BUG-022 Low | ✅ Fixed | ไทล์ 7/8 หลัก 320/360/390/412 × light/dark: "−11,235,⏎999.88" ตัดหลัง comma เท่านั้น |
| BUG-023 → Low | ⚠️ Reopened | 390/200% EN+TH ทุก route = 390 · bottom nav ✓ · **Add ระหว่างอ่านสลิป EN = 415** (การ์ด "Reading slips 0/1 · Cancel" + "Loading language model") — OCR จริงค้างหลายวินาที · 320/200% (นอก AC): Settings EN 326, Add (คิว) EN 415 / TH 349 |
| BUG-024 Low | ✅ Fixed | 6 แบบ (comment หลายคำ, flow mapping, quoted, `@main # x y`, SHA v4 + comment หลายคำ) → exit 1 |
| BUG-025 Low | ✅ Fixed | ดู 16.1 |
| BUG-026 **High** | ✅ Fixed | แก้ยอด→Tab · แตะช่อง→แตะ h1 · พิมพ์ "13" (= 13.00) → Tab · Tab 60 ครั้งทั้งหน้า → ทุกใบ `pending`, "บันทึก 0 รายการ" · ใบที่ยืนยันแล้วพิมพ์ค่าเดิมยังยืนยัน · ป้าย "ยอดที่แก้แล้ว" เฉพาะเมื่อค่าต่างจากที่อ่าน |
| BUG-027 Medium | ✅ Fixed | ปุ่มอยู่ในกล่องทุกชุด 320/390 × 200% · เหลือป้ายวันที่ในฟอร์ม 320/200% ล้น 13px (นอก AC2 390) |
| BUG-028 Low | ✅ Fixed | ว่าง / 0 / "1.234" → pending + "อ่านยอดไม่ได้ … กรอกยอด" ไม่นับ · พิมพ์ 90 กลับ → ยืนยัน |
| BUG-029 Low (UX) | ✅ Fixed | โมเดลสถานะเดียว — §16.3 |

### 16.3 โมเดลใหม่ (exploratory, 7 สลิป)

- **AC5:** ไม่มี checkbox/เลือกทั้งหมด · สรุป "ยืนยันแล้ว x · ข้าม y · ยังไม่ตรวจ z" = ปุ่ม "บันทึก {x} รายการ" ตลอด flow (รวมใบซ้ำที่กด "บันทึกซ้ำ ยอดตรง") ✓
- **AC6:** บันทึก 4 → เหลือ 3 (pending 13.00, skipped 1.2M, ใบซ้ำที่ยังไม่กดบันทึกซ้ำ) → ยืนยัน 13.00 → บันทึก 1 ✓ · localStorage ถูกต้อง (ไม่มี 1.2M/500)
- **ใบซ้ำ:** แก้ยอดไม่ยืนยัน ✓ · ใบซ้ำไม่มียอด → กรอก 500 → ข้อความเปลี่ยนเป็น "อาจซ้ำ … กด “บันทึกซ้ำ ยอดตรง”" + ปุ่มปรากฏ → ต้องกดอีกครั้ง (1 tap เพิ่ม — ชัดพอ, ตั้งใจ)
- **ยกเลิกยืนยัน / ข้าม / ตรวจใบนี้:** ถูกต้อง · ใบ confirmed ไม่มีปุ่มข้าม (ต้องกด "ยอดตรงแล้ว" ก่อน — ยอมรับได้)
- **"ไปใบที่ยังไม่ตรวจ (z)":** ไปใบ pending ถัดจากใบล่าสุดที่มี focus แล้ววน (7 → 1 → 7) · focus ที่กล่อง verify (group) → Tab = ปุ่มแรก · อยู่เหนือ footer ที่ 390 ✓
- **AC7:** live region ที่เปลี่ยนมีแค่สรุป (+ toast หลังบันทึก) · hint + เหตุผลผูก `aria-describedby` ของปุ่มบันทึก ✓
- **Reload:** `beforeunload` เตือน → คิวหาย (R8) ✓
- **❌ Focus หลัง "ข้ามไว้ก่อน"/"ตรวจใบนี้" → `<body>`** → **BUG-031 Medium**

### 16.4 a11y / layout

- axe (wcag2a/aa/21/22aa) **0 violations** 20 ชุด: 320/390/1280 × light/dark × TH/EN + 320/390 × 200% ✓ · ปุ่ม ≥ 48px · h-scroll 0
- **Footer 320/200% (คำถามของ Dev):** วัดได้ 390×844 = 49–61% (Dev ~60% ✓), 320×640 = **94%** (EN มากกว่า TH) — ใช้งานได้ยากมาก และ focus อยู่ใต้ footer ตั้งแต่ขนาดปกติ (`scroll-padding-bottom: auto`) → **BUG-030 Medium → Designer + Dev** (ข้อเสนอ: `scroll-padding-bottom` = ความสูง footer (เล็ก, Dev) + footer ไม่ fixed/ย่อเหลือสรุป + ปุ่มบันทึกเมื่อตัวอักษรใหญ่ (Designer))
- ยอดในกล่องยืนยันที่ 200% ตัดกลางตัวเลข → **BUG-032 Low** (`overflow-wrap: anywhere` ซ้ำใน `.verifyValue`)
- `qa.spec.ts`: เพิ่ม 3 เคส `test.fail` (BUG-030/031/032) — ยืนยันแล้วว่าล้มด้วยเหตุผลที่ถูก (focus = body, "000.0", 6 tab stops ใต้ footer)

### 16.5 ผลต่อ ticket

| Ticket | ผล | เหตุผล |
|---|---|---|
| OMX-064 | ✅ **Pass** | BUG-024 ปิด · CI ไม่มี Node 20 · TC-201 (deploy/post-deploy) ยังรอ merge |
| OMX-061 | ❌ **ยังไม่ผ่าน (เหลือ 1 จุด)** | AC1/AC3/AC4 ✓ · BUG-022 ปิด · AC2: ทุก route ✓ ยกเว้น Add ระหว่างอ่านสลิป EN 200% (BUG-023 Low) · BUG-032 ควรแก้รอบเดียวกัน |
| OMX-060a | ✅ **Pass (มีเงื่อนไข)** | AC1–AC7 ✓ · BUG-026 (High) / 027 / 028 / 029 ปิด → DoD #6 (ไม่มี High) ผ่าน · ขอแก้ BUG-031 ก่อน merge (เล็ก) · BUG-030 ส่ง Designer (ตัดสินร่วม 060b footer) |

### 16.6 Bugs

32 bugs · **Critical 0 · High 5 · Medium 9 · Low 18** · ใหม่: BUG-030 (Medium), BUG-031 (Medium), BUG-032 (Low) · BUG-023 Medium → Low (reopened) · ยังเปิด 10 (**High 0**) · รายละเอียด [`bug-report.md`](bug-report.md#summary)

### 16.7 Recommendation

- **OMX-064:** พร้อม merge · **OMX-060a:** PO accept ได้หลัง Dev แก้ BUG-031 (focus หลังข้าม/ตรวจใบนี้) — QA re-test TC-224 · **OMX-061:** แก้ BUG-023 (การ์ด "Reading slips" wrap ใน EN) + BUG-032 แล้ว re-test TC-194/226 (~เล็ก)
- **Designer:** BUG-030 footer ที่ตัวอักษรใหญ่ — ตัดสินพร้อม layout footer ของ 060b (ปุ่ม "ยอดตรง" ใน footer จะทำให้ footer สูงขึ้นอีก)
- เพิ่ม `reflow.spec.ts` AC2 ภาษา EN + state "กำลังอ่านสลิป" (BUG-023 หลุดเพราะวัดหลัง OCR เสร็จ)

## 17. Sprint 3 — final QA before merge

> Owner: QA · 2026-12-16 ดึก · `feat/s3-dev-061-064` @ `523cece` (merge เข้า `qa/s3-061-064`) — **ยังไม่ merge** · commit ที่ตรวจ: `c54ff40` BUG-031 · `11ebf0c` BUG-032 · `81c262b` BUG-023 · `523cece` BUG-030 · เครื่องมือ: Playwright + system Chrome, `vite preview :4173` (QA เริ่มเอง — ไม่มี server เดิม), fake OCR สังเคราะห์ + seed — **ไม่ใช้สลิปจริง** · 200% = root `font-size: 200%`

### 17.1 ผลตัดสินต่อ ticket

| Ticket | พร้อม merge? | เหตุผล |
|---|---|---|
| **OMX-061** (reflow) | ✅ **ใช่** | AC1–AC4 ผ่าน · BUG-019/022/023 fixed · matrix 6 หน้า × 320/390/1280 × TH/EN × light/dark × 100/200% ไม่มี h-scroll, axe 0 · กฎ footer 30% ไม่ทำให้ Add/ฟอร์ม/หน้าอื่นถอยหลัง (ขนาดปกติ fixed เหมือนเดิม) · BUG-034 (Low) เป็นผลข้างเคียงของ 060a ไม่ block |
| **OMX-064** (Actions Node 24) | ✅ **ใช่** | ไม่มีการเปลี่ยนแปลงตั้งแต่รอบก่อน · CI `49864934371` 5 job ✓ ไม่มี annotation Node 20 · `actions:check` 26 refs ✓ · BUG-020/021/024 fixed |
| **OMX-060a** (ยืนยันยอด) | ❌ **ยังไม่** (ใกล้แล้ว) | flow หลักทั้งหมดผ่าน (TC-231) · BUG-026..032 fixed · แต่ **BUG-033 (Medium, WCAG 2.4.11 AA)**: desktop 1280×900 focus 5 จุดถูก sticky footer บังทั้งตัว — เกณฑ์เดียวกับที่ทำให้ BUG-030 ต้องแก้ และแก้เล็ก (ให้ `ActionFooter` ครอบ sticky ด้วย) · ถ้า PO ยอมรับเป็น known issue (desktop เป็น secondary ของ PWA มือถือ) merge ได้โดย QA ไม่คัดค้าน แต่ QA แนะนำแก้ก่อน · BUG-034 (Low) แก้ทีหลังได้ |

### 17.2 Regression BUG-022..032

| Bug | ผล |
|---|---|
| 022, 024, 025, 026, 027, 028, 029 | คงผล **Fixed in branch, verified** — e2e/unit ทั้งหมดผ่าน |
| 023 | **Fixed** (`81c262b`) — Add ระหว่างอ่านสลิป EN/TH 200% = 390px |
| 030 | **Fixed (mobile)** (`523cece`) — desktop แยกเป็น BUG-033 |
| 031 | **Fixed** (`c54ff40`) — focus อยู่ในการ์ดเดิม |
| 032 | **Fixed** (`11ebf0c`) — ตัดหลัง comma เท่านั้น · ขนาดแยกเป็น BUG-034 |

`qa.spec.ts`: ลบ `test.fail` ของ BUG-030/031/032 (ผ่านจริง, `--repeat-each=5` เสถียร) · เพิ่ม `test.fail` BUG-033 (desktop) / BUG-034 (mobile) — ตรวจแล้วว่าล้มด้วยเหตุผลที่ถูก (ถอด marker → ได้ list focus ที่ถูกบัง / 20.4 < 32)

### 17.3 กฎ footer 30% (ที่ Dev ขอให้เน้น)

| หน้า | 320×640–800 100% | 320 200% | 390×844 100% | 390×844 200% | 1280 |
|---|---|---|---|---|---|
| Review (3 ใบ) | fixed 20–27% | **static** (96–104%) | fixed 20% | **static** (76–88%) | sticky (18%) → BUG-033 |
| Add (มีคิว) | fixed 11% | static 37% | fixed 9% | fixed 19% | sticky |
| ฟอร์มเพิ่มเอง | fixed 16–20% | static 36–45% | fixed 15% | fixed 25–26% | sticky |
| Home / Transactions / Settings | ไม่มี ActionFooter — bottom nav fixed เหมือนเดิม, h-scroll 0 | | | | |

- Focus ถูกบัง **0** ทุกชุด mobile (Tab 40–60 ครั้ง + `elementFromPoint`) · ปุ่มบันทึกไปถึงได้และกดได้ทุกชุด · 200% → 100% กลับเป็น fixed · landscape 844×390 100% ฟอร์ม 33% → static (ยอมรับได้ — จอเตี้ย)
- **ความเห็น UX — ต้องเลื่อนลงไปหาปุ่มบันทึกที่ 200%: ยอมรับได้** สำหรับ merge — ที่ 200% footer ของ Review สูง 76–104% ของจอ ถ้า fixed จะใช้งานไม่ได้เลย, static เป็นแนวทางที่ WCAG 1.4.10/2.4.11 ยอมรับ และลำดับ DOM/TalkBack ไม่เปลี่ยน · ข้อเสีย: 3 ใบ = หน้ายาว ~6,600px, สรุป "ยืนยันแล้ว x…" และ "ไปใบที่ยังไม่ตรวจ" ไปอยู่ท้ายสุดด้วย (live region ยังประกาศ) · ข้อเสนอ follow-up (Designer, ไม่ block): ตอน static ให้มีแถบย่อ fixed ≤ 15% (สรุปสั้น + ปุ่มบันทึก) หรือปุ่ม "ไปที่ปุ่มบันทึก" ใต้หัวหน้า · Add/ฟอร์มที่ 390/200% ยัง fixed จึงไม่กระทบเคสหลักของ S25 Ultra (~384–412px)
- **ตัวเลขยอดที่ 320/200%**: 20.4px < body 32px (และ < 28px ที่ 100%) — ยังอ่านได้ (bold) แต่ไม่ผ่านเกณฑ์ "≥ body" → BUG-034 (Low) · 390/200% 34.4px ✓ · 1280 = 28/56px ✓

### 17.4 Keyboard / screen reader / axe

- Keyboard: ข้าม → focus "ตรวจใบนี้ — รายการ n" · ตรวจใบนี้ → "ยอดตรง"/"กรอกยอด" · ยอดตรง/บันทึกซ้ำคง focus · Tab/แตะช่องยอดแล้วออก = ไม่นับ ✓
- aria-live: เฉพาะ `confirm-status` (polite) — ไม่เปลี่ยนเมื่อ footer static · `<wbr>` ไม่เข้า accessible text
- axe (wcag2a/aa/21/22aa): **0 critical/serious** ทั้ง 144 หน้า (6 หน้า × 24 ชุด)

### 17.5 CI / automated

- `npm run ci` ✓ — lint, typecheck, i18n, actions:check (26 refs), Vitest **494 passed + 1 skipped**, build, size 175.9 KB gz
- `PW_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` ✓ **169 passed / 55 skipped** (ก่อนเพิ่ม 033/034)
- GitHub CI run `49864934371` (HEAD `523cece`) ✓ 5 job — E2E 161 passed / 53 skipped · annotations: มีแค่ Playwright summary, **ไม่มี Node 20**

### 17.6 Checklist หลัง deploy (live)

1. post-deploy workflow (`har-live`, smoke) เขียว ไม่มี annotation Node 20 · PWA โหลดเวอร์ชันใหม่ (service worker update)
2. Review 3 สลิปสังเคราะห์บน live: ไม่มี checkbox · ยืนยัน/ข้าม/ตรวจใบนี้/แก้ยอด/บันทึก → ใบที่เหลือยังอยู่ · Tab ผ่านช่องยอดไม่นับ
3. 100%: footer Add/Review/ฟอร์ม fixed · ตัวอักษรใหญ่ (Chrome text scaling 200%) → Review footer static, ปุ่มบันทึกไปถึงได้
4. EN 200% Add ระหว่างโหลด/อ่านด้วย OCR จริง (สถานะค้างนานกว่า fake) ไม่มี h-scroll
5. ยอด 7 หลักบน Home/กล่องยืนยันตัดหลัง comma เท่านั้น

### 17.7 ต้องตรวจบน S25 Ultra + TalkBack (OMX-043)

1. TalkBack: กด "ข้ามไว้ก่อน"/"ตรวจใบนี้" → ประกาศปุ่มใหม่ในการ์ดเดิม (ไม่กระโดดไปต้นหน้า) · สรุปประกาศครั้งเดียวต่อการเปลี่ยน · อ่านยอด "1,200,000.00 บาท" ถูก
2. Android Font size/Display size สูงสุด: กฎ 30% ทำงานกับ text scaling ของ Chrome Android (วัดจริง ไม่ใช่ media query) · footer ไม่สลับ fixed/static ไปมาเมื่อยืนยันใบสุดท้าย
3. คีย์บอร์ดบนจอเปิด (innerHeight ลด) ขณะพิมพ์ยอด: footer ไม่บังช่องที่พิมพ์, layout ไม่กระโดด
4. Gesture bar / safe-area ล่าง: ปุ่มบันทึกไม่ถูกบัง · touch target ≥ 48dp
5. ผู้ใช้ทดสอบสลิปจริงของตัวเองบนเครื่อง (QA ไม่ใช้สลิปจริง)

## 18. Sprint 3 — ยืนยัน BUG-033/034

> Owner: QA · 2026-12-17 · `feat/s3-dev-061-064` @ `3af5ff0` (merge เข้า `qa/s3-061-064`) — **ยังไม่ merge** · commit ที่ตรวจ: `49fe89a` BUG-033 · `3af5ff0` BUG-034 · Playwright + system Chrome, `vite preview :4173` (QA เริ่มเอง — ไม่มี server เดิม), fake OCR สังเคราะห์ — **ไม่ใช้สลิปจริง** · 200% = root `font-size: 200%`

### 18.1 ผลตัดสินต่อ ticket

| Ticket | พร้อม merge? | เหตุผล |
|---|---|---|
| **OMX-060a** | ✅ **ใช่** | BUG-033/034 fixed, verified (ตัวกั้นสุดท้าย) · BUG-026..032 ไม่ถอย · ไม่มี bug เปิดของ 060a |
| **OMX-061** | ✅ **ใช่** (คงเดิม) | e2e reflow/qa ผ่านทั้งหมด · การแก้ 034 เปลี่ยนแค่ `.verify*` · BUG-035 มีมาก่อน (main) ไม่ใช่ regression → follow-up |
| **OMX-064** | ✅ **ใช่** (คงเดิม) | CI `49872982282` 5 job ✓ · ไม่มีไฟล์ workflow เปลี่ยน |

### 18.2 BUG-033 / BUG-034 (TC-241)

| ขนาด | footer | focus ทับ footer (Tab 70) | ยอด / body / หน่วย (px) | padding กล่อง |
|---|---|---|---|---|
| 1280×900 100% | sticky 163px (`--omx-sticky-footer-h` 164) | **0** | 28 / 16 / 16 | 12 |
| 1280×900 200% | **static** (305px > 30%) ✓ | **0** | 56 / 32 / 32 | 24 |
| 390×844 100% | fixed 163px | **0** | 28 / 16 / 16 | 12 |
| 390×844 200% | static | **0** | 44 / 32 / 32 | **12** ✓ |
| 320×640 100% | static | **0** | 28 / 16 / 16 | 12 |
| 320×640 200% | static | **0** | **32 / 32 / 32** ✓ | 12 |

- วัด overlap แนวตั้งของ control ที่ focus กับ footer ที่ pinned (นับแม้บางส่วน) + `elementFromPoint` · harness เดียวกันบน `523cece`: 1280/100% และ 1280/200% ถูกบังหลายสิบครั้ง → ยืนยันว่า harness จับ bug ได้ · TH/EN ใน sidebar ถูกนับในแนวตั้งที่ 1280/100% แต่อยู่คอลัมน์ sidebar (ไม่ทับในแนวนอน, `elementFromPoint` ไม่ใช่ footer) = false positive
- ภาพ (นอก repo `/tmp/qa-s3b/`): 1280/100% textarea focus เหนือ footer · 320/200% ยอดเต็มขนาด ตัดหลัง comma

### 18.3 ปุ่ม "เพิ่มรายการ" ใน sidebar ที่ 1280/200% → BUG-035

ถูกตัดจริง (51 vs 70px) · เปรียบเทียบด้วย `git checkout <rev> -- src` + build: `523cece` เหมือน HEAD, `origin/main` ตัดด้านขวา (nowrap) → **เกิดก่อนการแก้นี้** — Dev พูดถูก · Low, ไม่ block

### 18.4 Automated

- `npm run ci` ✓ — Vitest **494 + 1 skipped**, build, size 176.0 KB gz
- `PW_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` ✓ **179 passed / 65 skipped / 0 failed** (ไม่มี `test.fail` เหลือใน `qa.spec`)
- GitHub CI run `49872982282` (HEAD `3af5ff0`) ✓ 5 job

## 19. Sprint 3 — QA ของ PR #5 (062/058/060b)

> Owner: QA · 2026-12-30 · `main` @ `68af4a5` (PR #5 merge, deploy + post-deploy `50949019990` ✓ เมื่อ 22 ธ.ค. — ทำใน session อื่น ยังไม่ผ่าน QA ของทีมและไม่มี screenshot) · worktree `s3-qa-wt` (โค้ด = `main`) · `vite preview :4177` + system Chrome · fake OCR + ภาพสลิปสังเคราะห์ · **ไม่ใช้สลิปจริงใน UI** (สลิปจริงวัดผ่าน redacted text) · สมมติฐาน A-DQ1..6 ตาม sprint planning §2 (ผู้ใช้ยังไม่ตอบ DQ)

### 19.1 ผลตัดสินต่อ ticket

| Ticket | ผล | เหตุผล |
|---|---|---|
| **OMX-062** | ✅ **Pass** | AC1 placeholder light 5.96 / dark 6.70:1 (เดิม dark 3.74) + token ตาม audit §4.1 · AC2 `contrast:check` 80 คู่ใน CI (ต่ำสุด 4.64) · AC3 อัตโนมัติ/สว่าง/มืด ทำงานทั้ง device light/dark, จำหลัง reload, อีกแท็บตาม, envelope เก่าโหลดได้ · AC4 badge มี icon, forced-colors outline 2px · axe 0 · ภาพสองธีมตรวจแล้ว |
| **OMX-058** | ✅ **Pass** (มี follow-up) | AC1/AC2/AC3/AC8 picker/รายการ/Dashboard/filter/CSV TH-EN/backup round-trip ✓ · icon + tint ตาม A-DQ4/5 ทั้งสองธีม · AC5 สลิปจริง r10 = donation, r14 = travel, **11/16** · AC4 negatives ใน fixture ผ่าน แต่ exploratory พบ false positive แบบ High → **BUG-039 (Medium)** — ไม่กระทบยอดเงิน, ไม่ block (แนวเดียวกับ BUG-017) แต่ควรแก้ก่อน UAT |
| **OMX-060b** | ❌ **Fail** | AC1/AC3/AC4/AC5 + desktop list ✓ · focus ไม่ตก body · BUG-026/030/031/033 ไม่ถอย · **AC2: ภาพอยู่เหนือกล่องจริง แต่ดันยอดที่อ่านได้ลงไปใต้ footer** — กด "ยอดตรง ไปใบถัดไป" ได้โดยไม่เห็นยอดที่จะบันทึก (390: เห็น 2/5 ใบ, 320: 0/5, 200%: 0/5) → **BUG-036 (High)** · BUG-037 (Low) ใบเสี่ยงที่อ่านเสร็จหลังเปิด Review ไม่เปิดฟอร์ม |

### 19.2 OMX-060b — flow ทีละใบ (320 / 390 / 768 × light/dark, 1280 list)

| ตรวจ | ผล |
|---|---|
| แถบสถานะ | ปุ่มต่อใบ 48–50×44 · รูปทรง ○ ยังไม่ตรวจ / △ ต้องตรวจ / ✓ ยืนยันแล้ว / ↷ ข้าม + เลข · ชื่อ "ใบที่ n — สถานะ" · `aria-current="step"` · > 8 ใบ → ก่อนหน้า/ถัดไป/สรุป (ก่อนหน้า disabled ที่ใบ 1) |
| "ใบที่ x จาก n" | `aria-live="polite"` atomic เฉพาะตำแหน่ง ✓ · *สังเกต:* สรุปใน footer (060a AC7) ก็ live → TalkBack จะอ่าน 2 ข้อความต่อการตัดสินใจ (ตรวจใน OMX-043) |
| Footer | 2 ปุ่ม 175×56 / ปุ่มเดียว 358×48 · ยืนยัน/ข้าม → ใบที่ยังไม่ตรวจถัดไป (วนกลับได้) → ครบแล้วไปสรุป · ใบซ้ำ "บันทึกซ้ำ ยอดตรง" · ไม่มียอด = ข้าม + "กรอกยอด" ในกล่อง |
| Focus | หลังตัดสินใจ focus อยู่ที่ปุ่มของใบถัดไป · ใบสุดท้าย → h2 "สรุปก่อนบันทึก" · ไม่ตก `<body>` ทุกชุด |
| สรุป + บันทึก | "ยืนยันแล้ว 3 · ข้าม 0" · แถวกดกลับไปใบได้ · บันทึกเฉพาะที่ยืนยัน (ใบบริจาคเก็บ `donation`) |
| ยอดบนจอเมื่อเปิดใบ | **❌ BUG-036** (ตารางใน bug-report) |
| ใบเสี่ยงเปิดฟอร์ม | ✓ เมื่อ OCR ครบก่อนเปิด Review · ❌ เมื่อเปิดระหว่างอ่าน (BUG-037) |
| 200% | h-scroll 0 · ปุ่มอยู่ในจอ · บรรทัดหมวด/วันที่ในการ์ดถูกตัด → BUG-038 (Low, น่าจะมีก่อนแล้ว) |
| Desktop 1280 | ไม่มีแถบ · list + footer เดิม · axe 0 |
| axe | 0 violations ที่ใบ + สรุป (320/390/768 × light/dark) |

### 19.3 สลิปจริง (n = 16, redacted OCR text — `realSlips.test.ts`)

| Field | ผล | BASELINE | เทียบก่อน PR #5 |
|---|---|---|---|
| type | 16/16 | 16 | = |
| amount | 15/16 (r14 = BUG-012) | 15 | = |
| ยอดผิดแบบเงียบ | 0/16 | 0 | = |
| date / time | 16/16 / 16/16 | 16 / 16 | = |
| payee | 12/16 | 12 | = |
| category | **11/16** (r10 donation ✓, r14 travel ✓) | 11 (เดิม 9/14) | +2 · ที่เหลือ r06/r09 (BUG-018), r08 (OMX-039), r11 (BUG-017), r15 (OCR) |

ไม่มีการ copy รูปจริงเข้า worktree · `ocr-raw.local.json` ไม่มีในเครื่อง → เคส "redaction ไม่เปลี่ยนผล" skip (เหมือน CI)

### 19.4 Automated

- `npm run ci` ✓ — typecheck, lint, i18n 397 keys, contrast 80 คู่, actions, Vitest **570 passed + 1 skipped** (26 files, statements 98.1%), build, size **179.6 KB gz** (≤ 300)
- `PW_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` (config ชั่วคราว port 4179 เพราะ Dev ใช้ preview อีกพอร์ต — ลบแล้ว) ✓ **180 passed / 72 skipped / 0 failed** (mobile, desktop, screens, real-ocr) · e2e ที่มีอยู่ไม่จับ BUG-036

### 19.5 ภาพสำหรับผู้ใช้ (นอก repo `/tmp/qa-s3b/`)

- `step-390-light-slip1.png` — Review ทีละใบ 390 light (เห็นปัญหา BUG-036: รูปบอก 65.00 แต่ยอดที่อ่านได้ 13.00 ถูก footer ตัด)
- `step-390-dark-slip1.png` — เหมือนกันใน dark
- `settings-theme-390-dark.png` — Settings → ธีม (มืด)
- (สำรอง) `summary-390-light.png`, `settings-theme-390-light.png`, `picker-390-dark.png`

### 19.6 Recommendation

- **060b:** Dev/Designer แก้ BUG-036 ก่อนถือว่า Done — ทางที่เล็กที่สุดคือใส่ยอดในปุ่ม ("ยอดตรง 13.00 บาท") + จำกัดความสูงภาพ · ตามด้วย BUG-037 · QA re-test ด้วย harness เดิม (`/tmp/qa-s3b-scripts/fold.mjs`) และขอเพิ่ม e2e "ยอดอยู่เหนือ footer เมื่อเปิดใบ"
- **058:** BUG-039 แก้ใน PR ถัดไป (keyword guard + negative fixtures) — ไม่ต้อง revert
- **062:** พร้อม · ตรวจบน S25 Ultra กลางแจ้งใน U-2/OMX-043
- live (`https://jaijimjim.github.io/spendy-project/`) มีโค้ดชุดนี้แล้ว → BUG-036 อยู่บน production · แนะนำ PO แจ้งผู้ใช้ให้เลื่อนดูยอดก่อนกด "ยอดตรง" จนกว่าจะแก้

## 20. OMX-057 AC1b — สลิปจริงรอบ 2 (n = 17)

> Owner: QA · 2026-12-30 · parser ของ `main` @ `68af4a5` · local-only: ไม่ commit รูป, OCR text (ดิบหรือ redacted), ground truth, ชื่อ หรือเลขบัญชี · ground truth QA อ่านจากรูปทุกใบ

| ธนาคาร | n | type | amount | ยอดผิดแบบไม่ว่าง | date | payee | category | พร้อมเปิด sync |
|---|---|---|---|---|---|---|---|---|
| Krungthai NEXT | 5 | 5/5 | 5/5 | 0 | 5/5 | 5/5 | 5/5 | **ได้แบบมีเงื่อนไข** — การอ่านผ่าน แต่ต้องตัดสิน BUG-044 ก่อนเปิดคู่กับ PaoTang |
| PaoTang | 9 | 9/9 | 8/9 | **1** | 4/9 | 0/9 | 9/9 | **ยังไม่พร้อม** — BUG-040, 042, 043, 044 |
| Krungsri | 3 | 3/3 | 3/3 | 0 | 0/3 | 3/3 | 1/3 | **ยังไม่พร้อม** — BUG-041 |

- **วันที่ผิดโดยไม่มี flag 2 ใบ:** PaoTang 1 (วันงวดสลาก), Krungsri 1 · อีก 6 ใบไม่พบวันที่และถูก highlight
- **Control:** รูป r01–r16 ผ่าน harness เดียวกันได้ amount 15/16, ยอดผิด 0, date 16/16 เท่ากับ BASELINE

**วิธีนับและข้อจำกัด**
- ยอดของ PaoTang = "จำนวนเงินที่ชำระ" (หลังหักสิทธิรัฐ) ไม่ใช่ราคาเต็ม — PO ควรยืนยัน
- payee ว่างนับว่าถูกเมื่อโอนเข้าบัญชีตัวเอง (กติกา r08) มี 1 ใบใน Krungsri
- หมวดของชุดนี้ผู้ใช้ยังไม่ยืนยัน: เติม G-Wallet = อื่น ๆ เทียบ r13 · สลาก = อื่น ๆ เป็นสมมติฐานของ QA
- ตัวอย่างแคบ: Krungthai NEXT มีแต่ใบเติมเงิน ไม่มีโอน/จ่ายบิล · Krungsri มี 3 ใบวันเดียวกัน · ไม่มีรายรับเลย
- AC1b ขอให้ commit redacted text ด้วย แต่รอบนี้สั่งห้าม → ยังไม่มี ratchet ใน CI สำหรับ 3 แอปนี้

**ลำดับแก้ที่เสนอ:** BUG-044 (กติกา) → 040 → 041/042 (ใช้วันที่ในชื่อไฟล์ช่วยยืนยัน) → 043 → 045 แล้ววัดซ้ำด้วยรูปชุดเดิม · BUG-036 ควรเสร็จก่อนเปิด sync ใด ๆ

## 21. OMX-065 และ re-test 060b / 058 @ `dece712`

> Owner: QA · 2026-12-30 · **ยังไม่พร้อมขึ้น `main`** เพราะ BUG-046 (Critical)

| Ticket / Bug | ผล | หลักฐาน |
|---|---|---|
| **OMX-065** | ✅ Pass (AC1–8) | TC-265–269 · AC5 บน live รอ deploy (TC-270) · AC9 เป็นงาน PO |
| **OMX-060b** | ❌ **Fail** | BUG-046 (TC-276) |
| **OMX-058** | ✅ Pass | BUG-039 แก้แล้ว |
| BUG-035, 036, 039, 040 | ✅ Fixed, verified | TC-271–275 |
| BUG-026, 030, 031, 033 | ✅ ไม่ถอย | Tab ทั้งใบ 4 ขนาด: focus ใต้ footer 0, ตก body 0 (ยกเว้นทางของ BUG-046) |
| BUG-047 (ใหม่) | Low | ไม่ block |

- **Regression:** e2e 252 passed / 144 skipped / 0 failed · Vitest 606 · ชุดนี้เขียวทั้งที่มี BUG-046 เพราะ test แก้ยอดใช้ `fill()` → เพิ่ม test แบบพิมพ์ทีละตัวใน `qa.spec.ts`
- **สลิปจริง:** 16 ใบเดิมเท่า BASELINE · 17 ใบใหม่ amount 17/17, ยอดผิด 0 (เดิม 1) · วันที่และผู้รับของ PaoTang/Krungsri ยังไม่แก้ (BUG-041–043)
- **ก่อนขึ้น `main`:** แก้ BUG-046 → QA ตรวจซ้ำเฉพาะส่วนที่เปลี่ยน · BUG-046 อยู่บน live แล้ว จึงควรขึ้นเป็นงานด่วน

## 22. Release candidate (PR #6) @ `7109d2c`

> Owner: QA · 2026-12-30 · **ผ่าน QA — พร้อมขึ้น `main`** เมื่อผู้ใช้อนุมัติ · ตรวจเฉพาะที่เปลี่ยนจาก `dece712` + regression หนึ่งรอบ

| เรื่อง | ผล | หลักฐาน |
|---|---|---|
| BUG-046 (Critical) | ✅ Fixed, verified | TC-278: 287/288 แล้วรันเคสที่ล้มซ้ำ 40/40 · ยอดผิด 0 · control บน build เก่าล้ม 15/18 (TC-279) |
| BUG-037 | ✅ Fixed, verified | TC-280: 12/12 |
| OMX-060b | ✅ Pass | BUG-036, 046 แก้แล้ว |
| OMX-066a (ทดลอง) | ✅ Pass บน Chrome desktop | TC-281–284 · เครื่องจริงยังไม่ได้ตรวจ (TC-285) |
| Regression | ✅ | Vitest 630 + 1 skipped · e2e 312 / 176 skipped / 0 failed · typecheck, lint, format, build · JS 183.9 KB gz (≤ 300) |
| CI PR #6 | ✅ success | run `52803367219` · commit ก่อนหน้า (run `52802827532`) ล้มที่ lint ของเครื่องมือบอร์ด แก้แล้วใน `60cd777` |

- **สลิปจริง:** ไม่ได้วัดซ้ำ เพราะ `src/domain` และ `src/services/ocr` ไม่เปลี่ยนจาก `dece712` (33 ใบ ยอดผิดเงียบ 0)
- **ยังเปิดอยู่:** BUG-044 High — เติม G-Wallet ยังนับเป็นรายจ่าย จึงนับซ้ำถ้าอัปสลิป PaoTang เองด้วย (Dev 1, S4) · sync ล็อก PaoTang ไว้
- **ข้อจำกัด sync:** ทดสอบด้วยโฟลเดอร์จำลอง (OPFS) ซึ่งได้สิทธิ์เสมอ การถามสิทธิ์ซ้ำมีแค่ unit test
- **หลัง deploy:** ตรวจ BUG-046 และ TC-270 (ไม่มี request ไป Google) บน live
