# Bug Report — Omnitrix Money MVP_0001 (Sprint 1)

> Owner: QA · อัปเดตล่าสุด **2027-01-01 (`d797a9e`: BUG-072 – 075 verified · เพิ่ม BUG-076 High, 077 – 079 Medium, 080, 081 Low)** · *ก่อนหน้า:* **2026-12-31 (`bd9e09d`: BUG-068 – 071 verified · เพิ่ม BUG-072 Medium, 073 – 075 Low)** · *ก่อนหน้า:* **2026-12-31 (`81d0bce`: BUG-063 – 067 verified · เพิ่ม BUG-068, 070 High, 069 Medium, 071 Low)** · *ก่อนหน้า:* **2026-12-31 (`f1c8e63`: หารบิล · BUG-062 verified · เพิ่ม BUG-063, 064 High, 065 Medium, 066, 067 Low)** · *ก่อนหน้า:* **2026-12-31 (`e62d29c`: BUG-059, 060 verified · เพิ่ม BUG-062 Low)** · *ก่อนหน้า:* **2026-12-31 (`8e1ffd8`: RC sprint 4 · BUG-054, 055, 057, 058 verified · เพิ่ม BUG-059, 060, 061)** · *ก่อนหน้า:* **2026-12-31 (`5515f40`: BUG-048 Fixed in branch, verified · เพิ่ม BUG-056, 057 High, BUG-058 Medium)** · *ก่อนหน้า:* **2026-12-31 (เพิ่ม BUG-048, 049, 050 ในตาราง ยังเปิด 16 ตัว ตรงกับบอร์ด)** · *ก่อนหน้า:* **2026-12-30 (`7109d2c`: BUG-046 และ BUG-037 Fixed in branch, verified · ไม่มี bug ใหม่)** · *ก่อนหน้า:* **2026-12-30 (`dece712`: BUG-046 Critical, BUG-047 Low · BUG-035/036/039/040 Fixed in branch, verified)** · *ก่อนหน้า:* **2026-12-30 (OMX-057 AC1b — สลิปจริงรอบ 2: เพิ่ม BUG-040/044 High, 041/042/043 Medium, 045 Low)** · *ก่อนหน้า:* **2026-12-30 (Sprint 3 — QA ของ PR #5 (OMX-062/058/060b) บน `main` @ `68af4a5`** — เพิ่ม BUG-036 (**High**, 060b) · BUG-037 (Low) · BUG-038 (Low, น่าจะมีก่อนแล้ว) · BUG-039 (Medium, 058)) · *ก่อนหน้า: 2026-12-17 (Sprint 3 — ยืนยัน BUG-033/034 บน `feat/s3-dev-061-064` @ `3af5ff0`** + CI run `49872982282`: BUG-033/034 Fixed in branch, verified — รอ deploy · เพิ่ม BUG-035 (Low, มีอยู่ก่อนแล้วบน `main`)) · *ก่อนหน้า: 2026-12-16 ดึก (Sprint 3 — final QA before merge บน `feat/s3-dev-061-064` @ `523cece`** + CI run `49864934371`: BUG-023/030/031/032 Fixed in branch, verified — รอ deploy · เพิ่ม BUG-033 (Medium, desktop) / BUG-034 (Low)) · *ก่อนหน้า: 2026-12-16 ค่ำ (Sprint 3 — re-test 061/064/060a บน `feat/s3-dev-061-064` @ `786d22e`** + CI run `49854451658`: BUG-022/024/025/026/027/028/029 Fixed in branch, verified — รอ deploy · BUG-023 Partially fixed → Reopened (Low) · เพิ่ม BUG-030/031/032) · *ก่อนหน้า: 2026-12-16 (Sprint 3 Day 1 — QA ตรวจ `feat/s3-dev-061-064` @ `76a1766`** (OMX-061 `0b59c68`, OMX-064 `4341ee2`) + CI run `49699995586`: BUG-019/020/021 Fixed in branch, verified locally + CI — รอ deploy · เพิ่ม BUG-022/023/024/025) · *ก่อนหน้า: 2026-12-15 (Sprint 2 final QA — PR #3 @ `2999f61` + OMX-048 live run `49238028553`: BUG-014/015/017/018 partially fixed, BUG-017 Medium → Low, เพิ่ม BUG-020/021)* · *ก่อนหน้า: 2026-12-14 (**PR #3 re-test** @ `b562566`: BUG-016 Closed, เพิ่ม BUG-017/018/019, หลักฐาน live ของ BUG-011 ก่อนแก้) · *ก่อนหน้า: 2026-11-23 (**Sprint 2 Day 1 ค่ำ** — QA verify PR #3 `feat/s2-parser-fixes` @ `d53f573`: BUG-009/010/011/013 Fixed (local + CI), BUG-014 บางส่วน, เพิ่ม BUG-016) · *ก่อนหน้า: Sprint 2 Day 1 — เพิ่ม BUG-011 … BUG-015 และขยาย scope BUG-009/010 จาก OMX-042 สลิปจริง n = 16; B3 ปิดแล้ว) · Build: `main` @ `6ebe779` (deploy run `45208481550`) · Layer C = redacted OCR text ใน `tests/fixtures/real-slips/redacted/` (ไม่มีรูป/ชื่อจริงใน repo)
> *(ก่อนหน้า: 2026-11-23 Sprint 2 Day 0 — BUG-009/010 จาก FB-011, impediment B3, O6 · Build เดิม local `main` + `vite preview` (Chromium 1243) · CI run `43827185503`)*
> Severity ตาม grooming §2.3 — **Critical** data loss/leak/XSS · **High** flow หลักใช้ไม่ได้/ยอดรวมผิด · **Medium** extraction ผิดบางรูปแบบ, UI ผิดบางขนาดจอ, AC ไม่ครบแต่มี workaround · **Low** cosmetic
> Regression: ทุก bug มี automated test — ตัวที่ยัง Open รันเป็น `test.fail()` / `it.fails` (CI เขียว, จะแดงเมื่อแก้แล้ว → ลบ marker)

## Summary

| ID | Severity | Story | Title | Status | Owner |
|---|---|---|---|---|---|
| BUG-001 | Medium | OMX-008 | เดือนไทยที่ OCR อ่านเป็น "พุย." / "พ.ุย." ไม่ถูก parse → วันที่ตกเป็นวันนี้ | **Fixed** (QA, `849a999`) — Verified · Dev review OK | QA |
| BUG-002 | High | OMX-013 | Double-click "บันทึก/Save" สร้างรายการซ้ำ 2 รายการ | **Fixed** (QA, `4391555`) — Verified · Dev review OK | QA |
| BUG-003 | Medium | OMX-025 | Horizontal scroll ที่ 320px บน Transactions และ Add/Edit form | **Closed** (Dev `a1249eb`) — QA re-test Pass 2026-11-13 | Dev |
| BUG-004 | Medium | OMX-023 | CSV คอลัมน์ `category` เป็น id (`food`) แทนชื่อตามภาษา UI | **Fixed** (QA, `f023918`) — Verified · Dev review OK | QA |
| BUG-005 | Medium | OMX-027 | ปุ่ม TH/EN กว้าง 40px (< 44px touch target) | **Fixed** (QA, `202e6ab`) — Verified · Dev review OK | QA |
| BUG-006 | Medium | OMX-010 | OCR noise หน้าคำนำหน้าชื่อ ("แนายข", "นแนายข") → โอนให้บุคคลกลายเป็น "อื่น ๆ" | **Closed** (Dev `3ece298`) — QA re-test Pass 2026-11-13 | Dev |
| BUG-007 | Low | OMX-007 | ยอดเงินเลขไทย (๓๕๒.๕๐) ถูก Tesseract อ่านเพี้ยน → amount ว่าง | **Open → Dev (backlog)** | Dev |
| BUG-008 | Low | OMX-015 / 025 | Placeholder ช่องค้นหา EN ถูกตัดที่ 375px ("…or amour") | **Closed** (Dev `1852bed`) — QA re-test Pass 2026-11-13 | Dev |
| BUG-009 | High | OMX-009 / 010 → **OMX-049** | สลิป KBank / K PLUS: ชื่อผู้รับอยู่ใต้ลูกศร "↓" ไม่มีป้าย "ไปยัง/ถึง" → payee ว่าง (0/3) | **Fixed in PR #3, verified locally; re-verify on live after deploy** (OMX-049, `10e2593`) — payee real n = 16: 0 → **12/16**, ชื่อผู้โอน 0/16 · เหลือ r05/r09/r15/r16 = OCR เพี้ยนในชื่อร้าน (S3) | Dev |
| BUG-010 | High | OMX-010 → **OMX-050a/b** | Category ผิดบนสลิปจริง: "จ่ายบิล" ชนะชื่อร้าน/biller อาหาร (→ Bills) และ "บลูเพย-ลาชาดาเพย" → Other (1/3 ถูก) · *scope update Day 1:* n = 16 → หมวดถูก **0/9** ใบที่หมวดชัดเจน | **Fixed in PR #3, verified locally; re-verify on live after deploy** (OMX-050a `874e141` + 050b `a9625c5`) — category ใบชัด 0 → **6/9**, K PLUS จ่ายบิล → bills 4/4 → 0/4 · เหลือ r15 (ชื่อร้าน OCR เพี้ยน) | Dev |
| BUG-011 | High | OMX-007 | ยอดเงิน **ผิดแบบไม่ว่าง** (1.00 แทน 1,200.00 / 200.00) เมื่อบรรทัดถัดจาก "จำนวน" เป็นขยะที่มีตัวเลข หรือ "บาท" ถูก OCR เป็น "vn"/แยกบรรทัด (make 2/9) | **Fixed in PR #3, verified locally; re-verify on live after deploy** (OMX-053, `aaa662b`) — ยอดผิดแบบเงียบ 2 → **0/16**, amount 13 → 15/16 · **หลักฐาน live ก่อนแก้ (2026-12-14, ผู้ใช้ S25 Ultra):** make 5 ใบ ยอดถูก 1/5 (180.00 → 13.00, 90.00 → 1.00, 40.00 → 1.00, 12,000.00 → ว่าง) — รอรูป 5 ใบเพื่อยืนยันกับ parser ใหม่ (180 → 13 อาจเป็นรูปแบบใหม่) | Dev |
| BUG-012 | Low | OMX-007 | ยอดเงินถูก OCR แตกเป็นหลายบรรทัด ("21" / "3 .00 บาท") → amount ว่าง (1/16) | **Open → PO** | Dev |
| BUG-013 | Medium | OMX-008 | เดือน "พ.ย." ถูก OCR เป็น "w.g." (ละติน) → วันที่ตกเป็นวันนี้ (make 3/9) | **Fixed in PR #3, verified locally; re-verify on live after deploy** (OMX-054, `9bfbf68`) — date 13 → **16/16** | Dev |
| BUG-014 | ~~Medium~~ **Low** | OMX-010 | Category keyword/rule gaps นอก scope 050a/b: Rabbit top-up → Other, โอนให้บุคคล/บัญชีตัวเองไม่ได้ `transfer` เพราะไม่มี payee, memo "ค่า…" ไม่ถูกใช้ | **Partially fixed in PR #3, verified locally + CI (2026-12-15)** — ✓ r01/r02 → transfer (049) · ✓ r05/r16 Rabbit → transport (050b) · ✓ **r12 memo "ค่ากางเกง" → shopping (050a `857f356`)** · ✗ r08 โอนเข้าบัญชีตัวเอง (→ OMX-039, S3) · คงเปิด Low | Dev |
| BUG-015 | Low | OMX-006 / 009 | Secondary fields บนสลิปจริง: memo ของ make ไม่ถูกอ่าน (ไม่มี label) และ disclaimer "หมายเหตุ:" ถูกอ่านเป็น memo · bank = null บน make 6/9 + Krungthai · type confidence Low 5/16 | **Partially fixed in PR #3, verified locally + CI (2026-12-15)** — ✓ (a) memo ไม่มีป้ายของ make อ่านได้ 4/4 (r04, r08, r12, r14), ขยะ 0/5 ใบที่ไม่มี memo (`857f356`) · ✗ (b) disclaimer "หมายเหตุ:" K PLUS r10 ยังเป็น memo · ✗ (c) bank · ✗ (d) type confidence → **Open → OMX-056 (S3)** | Dev |
| BUG-016 | Low | OMX-012a / 025 | Review card ที่ 320px: ปุ่ม X (ปิด/ยุบการ์ด) มุมขวาบนทับคำว่า "รายจ่าย" ข้างยอดเงิน | **Closed** — Dev `b562566`, QA re-test 2026-12-14: ปุ่ม 44px ไม่ทับยอด/ข้อความแล้ว (TC-185, `qa.spec.ts` BUG-016) · ผลข้างเคียง: คำบอกประเภทถูกตัดจนหาย → **BUG-019** | Dev |
| BUG-017 | ~~Medium~~ **Low** | OMX-010 / 050a | ชื่อห้าง "Siam Paragon" → `shopping` แบบ **High** (ไม่ highlight) แต่ผู้ใช้ยืนยันว่า r11 (KSHER_SIAM PARAGON ONLINE, 30 บาท) = `other` | **Partially fixed in PR #3, verified locally + CI (2026-12-15)** — ชื่อห้างเป็น tier `broad` → r11 `shopping` **Medium + highlight** (ไม่ผิดแบบเงียบแล้ว, TC-190) · หมวดยังไม่ตรงที่ผู้ใช้ยืนยัน (`other`) → **Medium → Low**, Open → OMX-035 (จำหมวดจากการแก้ของผู้ใช้, S3) | Dev |
| BUG-018 | Low | OMX-010 | หมวดที่ผู้ใช้ยืนยันแต่ไม่มี rule: r04 ล้างแอร์ → `housing`, r06 TrueMoney Shop (นัวสะเด็ด) → `food`, r09 มณี SHOP (โจนมุมตึก) → `food` — parser ให้ `other` (Low confidence → highlight ให้แก้) | **Partially fixed in PR #3, verified locally + CI (2026-12-15)** — ✓ r04 → `housing` จาก memo "ล้างแอร์" + คำบริการทั่วไป (ไม่ใช่ชื่อร้าน) · ✗ r06, r09 → `other` Low (highlight) — ชื่อร้านไม่มีคำบอกประเภท → **Open → OMX-035 (S3)** | Dev |
| BUG-019 | Low | OMX-012a / 025 | Review card: คำบอกประเภท "รายจ่าย/Expense" ถูก ellipsis จนกว้าง 0px ที่ 320px (และ 360/375px เมื่อยอด 7 หลัก) หลังแก้ BUG-016 | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (OMX-061 `0b59c68`) — คำบอกประเภทขึ้นบรรทัดใต้ยอด 320/360/375 TH/EN ✓ (TC-192) | Dev |
| BUG-020 | Low | OMX-028 / 048 / 031 | Tech debt: GitHub Actions ที่ใช้ target Node.js 20 (deprecated — runner บังคับรันบน Node 24): `actions/checkout`, `setup-node`, `upload-artifact` (pin SHA v4.x ใน `post-deploy.yml`; `@v4` ใน `ci.yml`/`deploy.yml`) + `gitleaks/gitleaks-action@v2` | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (OMX-064 `4341ee2`) — 8 actions รุ่น Node 24 pin SHA, CI run `49699995586` ไม่มี annotation Node 20 (TC-198) · `deploy.yml`/`post-deploy.yml` รันจริงหลัง merge | Dev |
| BUG-021 | Low | OMX-048 (test infra) | `npx playwright test` / `npm run e2e` ในเครื่องล้ม: project `live` (`live-har.spec.ts`) รันกับ `vite preview` แล้ว visit 2 โหลด Tesseract worker/core ซ้ำ | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (OMX-064 `4341ee2`) — ไม่มี `E2E_BASE_URL` → ไม่มี project `live` (TC-191 Pass) | Dev |
| BUG-022 | Low | OMX-061 / OMX-018 | Home: ยอดในไทล์รายรับ/รายจ่าย 7 หลักขึ้นไปตัดบรรทัด**กลางตัวเลข** ("+4,620,000.⏎00", "−11,235,999.8⏎8") ที่ขนาดตัวอักษรปกติ — ผลข้างเคียงของ OMX-061 (`white-space: normal` + `overflow-wrap: anywhere`) | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (`430a65e` — `<wbr>` หลัง comma) · 7/8 หลัก 320–412px light/dark ตัดเฉพาะหลัง comma ("−11,235,⏎999.88") — TC-197 | Dev |
| BUG-023 | ~~Medium~~ **Low** | OMX-061 AC2 / OMX-027 | Text 200% ที่ 390px **ภาษา EN** ยังมี scroll แนวนอน: Settings 485px, Add (มีคิว 1 รูป) 417px, Transactions 392px, bottom nav "Settings" ล้น 3px ทุกหน้า — TH ผ่านทุกหน้า | **Fixed in branch, verified** (`81c262b`) — Add ระหว่างอ่านสลิป EN/TH 200% = 390 (`reflow.spec` AC2) · matrix 320/390 EN 200% ทุก route ไม่มี h-scroll · รอ deploy · ~~Partially fixed — Reopened (`a8e8279`)~~ | Dev |
| BUG-024 | Low | OMX-064 AC1 (CI guard) | `npm run actions:check` ข้ามบรรทัด `uses:` ที่ comment มีหลายคำ (`@v4 # pin later`) หรือเป็น flow mapping (`- { uses: …@v4 }`) โดยไม่เตือน → tag ลอยผ่าน check ได้ · ไม่ตรวจว่า SHA ตรงกับ `# vX.Y.Z` | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (`7a2af84`) — `@v4 # pin later`, `- { uses: …@v4 }`, quoted, `@main # x y` → exit 1 · SHA v4.2.2 + comment หลายคำ → "targets Node 20" · TC-199 | Dev |
| BUG-025 | Low | OMX-013/016 (test infra) | e2e `app.spec.ts:96` (mobile) flaky: หลังแก้ยอดเป็น 80 ได้ "−801,000.00" (`fill` ต่อท้ายค่าเดิม) — ล้ม 1/2 รอบของ full run ในเครื่อง, ผ่าน 16/16 เมื่อรันเดี่ยว, CI ผ่าน | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (`3fd7ede` useRouteFocus ไม่แย่ง focus + unit test) — `app.spec.ts` mobile+desktop `--repeat-each=10` (440 runs ขนาน): edit/delete test 20/20 ✓ · full run 150 passed · TC-229 | Dev |
| BUG-026 | **High** | OMX-060a AC2/AC3 | แค่ focus แล้วออกจากช่องยอด (Tab / แตะช่องแล้วแตะที่อื่น / กด "แก้ยอด" แล้วไม่พิมพ์) = **ยืนยันยอด + ติ๊กให้** → สลิป 13.00 (จริง 180.00) ถูกบันทึกโดยผู้ใช้ไม่ได้ยืนยัน — `AmountInput` onBlur เรียก `onChange` (จัดรูปแบบ) เสมอ + `updateDraft` นับทุก patch ที่มี `amount` เป็นการยืนยัน | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (`918f3ec` + `786d22e`) — แก้ยอด→Tab, แตะช่อง→แตะที่อื่น, พิมพ์ "13" ซ้ำ (reformat 13.00), Tab 60 ครั้งผ่านทั้งหน้า → ทุกใบยัง `pending`, ปุ่ม "บันทึก 0 รายการ" · TC-205 | Dev |
| BUG-027 | Medium | OMX-060a / OMX-061 AC2 | Text 200% (390/320px): ปุ่ม "ยอดตรง"/"แก้ยอด" ล้นกล่องยืนยันยอดและถูก card ตัด (ไม่มี h-scroll จึงไม่ถูกจับใน `reflow.spec.ts`) — `flex: 1 1 8rem` = 256px ที่ 200% | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (`8797dcd`) — ปุ่มในกล่องยืนยันอยู่ในกล่องทุกชุด 320/390 × light/dark × TH/EN × 200% · *เหลือ (นอก AC): ป้ายวันที่ "13 พ.ย. 2569" ในฟอร์มที่ 320px/200% ล้นการ์ด 13px* · TC-215 | Dev |
| BUG-028 | Low | OMX-060a AC3 | ลบยอดจนว่าง/พิมพ์ยอดที่ไม่ถูกต้อง → กล่องขึ้น "ยืนยันยอดแล้ว · ยอดที่แก้แล้ว —" และนับใน "ยืนยันยอดแล้ว x จาก n ใบ" (บันทึกยังถูก validation กัน) | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (`3259d5c`) — ยอดว่าง / 0 / "1.234" → `pending` + "อ่านยอดไม่ได้ … กรอกยอด", ไม่นับ · TC-208 | Dev |
| BUG-029 | Low (UX) | OMX-060a AC2 | สถานะ "ติ๊ก" กับ "ยืนยันยอด" สับสน: ใบที่ติ๊กแต่ยังไม่ยืนยัน (ค่าเริ่มต้นของใบ High + "เลือกทั้งหมด") ไม่ถูกบันทึกโดยไม่มีข้อความเฉพาะ · ใบซ้ำที่ยืนยันแล้วนับใน "ยืนยันแล้ว 1 จาก 5" แต่ปุ่มเป็น (0/5) | **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (`786d22e` — PO/Designer เลือกโมเดลสถานะเดียว `pending|confirmed|skipped`, ไม่มี checkbox) — TC-218–223 | PO/Des |
| BUG-030 | Medium | OMX-060a / OMX-061 AC2 / OMX-063 | Review: `ActionFooter` (สรุป + คำอธิบาย + เหตุผล + 2 ปุ่ม) กินจอ **49–61%** ที่ 390×844/200%, **94%** ที่ 320×640/200% (เหลือเห็นเนื้อหา 38px) และ focus ของคีย์บอร์ดไปอยู่**ใต้** footer (WCAG 2.4.11) — 390/200% 41/44 tab stops, 390/100% 13/43, 320×568/100% 31/43 | **Fixed in branch (mobile), verified** (`523cece`) — footer > 30% ของจอ → static ต่อท้ายรายการ (Review 200%: 76–104%), ≤ 30% fixed + `scroll-padding-bottom` + focus nudge → focus ถูกบัง 0 ที่ 320/390 × 100/200% · Add/ฟอร์ม/หน้าอื่นไม่ถอยหลัง · desktop sticky footer → **BUG-033** · รอ deploy | Des/Dev |
| BUG-031 | Medium | OMX-060a (a11y) / OMX-027 | กด "ข้ามไว้ก่อน" หรือ "ตรวจใบนี้" (คีย์บอร์ด/คลิก) → ปุ่มหายแล้ว focus ตกไป `<body>` (WCAG 2.4.3) — screen reader หลุดตำแหน่ง | **Fixed in branch, verified** (`c54ff40`) — ข้าม → focus "ตรวจใบนี้" · ตรวจใบนี้ → "ยอดตรง"/"กรอกยอด" ในการ์ดเดิม · รอ deploy + TalkBack (OMX-043) | Dev |
| BUG-032 | Low | OMX-060a / OMX-061 (BUG-022 ซ้ำในกล่องยืนยัน) | Text 200%: ยอดในกล่อง "ยอดที่อ่านได้" ตัดกลางตัวเลข — 390px "1,200,⏎000.0⏎0", 320px "1,⏎200⏎,⏎000⏎.00", "13.⏎00", "บ⏎าท" | **Fixed in branch, verified** (`11ebf0c`) — ตัดหลัง comma เท่านั้น ("1,200,⏎000.00⏎บาท") · หน่วย nowrap · ขนาดยอดที่ 320/200% เล็กกว่า body → **BUG-034** · รอ deploy | Dev |
| BUG-033 | Medium | OMX-060a (a11y) / OMX-027 | **Desktop** (≥ 1024px, 100%): footer ของ Review เป็น `sticky` (`data-omx-footer="inline"`) สูง ~18% ของ 1280×900 แต่ไม่อยู่ใน `scroll-padding-bottom` และ focus nudge ทำงานเฉพาะ `fixed` → Tab ไปช่องประเภท/หมวดหมู่/ดูรูปสลิป/"ข้อความจาก OCR"/"ทิ้ง" แล้ว**ถูก footer บังทั้งตัว** (WCAG 2.4.11) | **Fixed in branch, verified** (`49fe89a`) — sticky footer publish `--omx-sticky-footer-h` → `scroll-padding-bottom` + focus nudge สำหรับ fixed/sticky · Tab 70 ครั้งที่ 1280×900 / 390×844 / 320×640 × 100/200% → focus ถูกบัง **0** (แม้บางส่วน) · 1280/200% footer = static · รอ deploy | Dev |
| BUG-034 | Low | OMX-060a / OMX-061 AC2 (ต่อจาก BUG-032) | 320px + text 200%: ยอดในกล่อง "ยอดที่อ่านได้" ย่อด้วย `min(2xl, 20cqi)` เหลือ **20.4px** — เล็กกว่าข้อความ body (32px), เล็กกว่ายอดที่ 100% (28px) และเล็กกว่าหน่วย "บาท" (32px) · 390px/200% = 34.4px ✓ | **Fixed in branch, verified** (`3af5ff0`) — `max(text-md, min(2xl, 20cqi))` → 320/200% **32px** = body · 390/200% 44px · 100% 28px · 1280/200% 56px · หน่วย ≤ ยอดทุกขนาด · padding กล่องจอแคบ 12px · รอ deploy | Des/Dev |
| BUG-035 | Low | OMX-027 / OMX-061 AC2 | **Desktop 1280×900 + text 200%:** ปุ่ม "เพิ่มรายการ" ใน sidebar ถูกตัด — sidebar `height: 100dvh` flex column ไม่มี overflow → ปุ่มถูกบีบเหลือ 51px ขณะข้อความ 2 บรรทัดสูง 70px (ข้อความขาวล้นออกนอกปุ่มบน/ล่าง อ่าน "เพิ่ม" ไม่ได้) · **มีอยู่ก่อนแล้ว** (`main` = ตัดด้านขวา nowrap, `523cece` = ตัดบน/ล่าง เหมือน HEAD) — ไม่ได้มาจาก 49fe89a/3af5ff0 | **Fixed in branch, verified** (QA 30 ธ.ค., `dece712`) — 1024/1280 × 100/200% × TH/EN ข้อความใน sidebar ถูกตัด 0, ยอด 7 หลักหน้า Home ไม่ถูกตัด (TC-273) | Dev |
| BUG-036 | **High** | OMX-060b AC2 / OMX-060a | **มือถือ: เปิดสลิปแล้วยอดที่อ่านได้อยู่ใต้ footer** — ภาพสลิป fit-width (`max-height: 55dvh`) ดันกล่อง "ยอดที่อ่านได้" ลงไปใต้ปุ่ม "ยอดตรง ไปใบถัดไป" ที่ fixed: 390×844 เห็นยอด 1–2 จาก 5 ใบ, 320 = 0/5, 360 = 1/5, 200% ทุกความกว้าง 0/5 → กด "ยอดตรง" ได้โดยไม่เห็นยอดที่จะบันทึก (13.00 vs สลิป 65.00) | **Fixed in branch, verified** (QA 30 ธ.ค., `dece712`) — แนวตั้งที่ 100% เห็นยอดและภาพเต็มทุกใบ, ที่ 200% ยอดอยู่ในปุ่มยืนยันเสมอ (TC-271/272) · การพิมพ์แก้ยอด → BUG-046 | Dev |
| BUG-037 | Low | OMX-060b (audit §6 กติกา 3) | เปิด Review ระหว่างที่ OCR ยังอ่านไม่ครบ → ใบเสี่ยง (ไม่มียอด/ยอดผิดปกติ/Low) ที่อ่านเสร็จทีหลัง**ไม่เปิดฟอร์มให้เอง** (ชุด `expanded` คำนวณครั้งเดียวตอน mount) | **Fixed in branch, verified** (QA 30 ธ.ค., `7109d2c`, TC-280) | Dev |
| BUG-038 | Low | OMX-012a / OMX-061 AC3 (เห็นชัดขึ้นใน 060b) | Text 200% ที่ 320–390px: บรรทัดหมวด/วันที่·เวลาในการ์ด Review ถูก**ตัดแข็ง** ไม่มี "…" ("อาหารและเครื่ื", "13 พ.ย. 2569 · 1") — `.metaLine` `nowrap + overflow: hidden` บน flex (ไม่ได้เปลี่ยนใน PR #5 → น่าจะมีก่อนแล้ว) | **Fixed in branch, verified** (QA 31 ธ.ค., `60fa6ab`) — 0/96 หน้าจอถูกตัด | Dev |
| BUG-039 | Medium | OMX-058 AC4 | Keyword หมวดใหม่ false positive แบบ **High** (ไม่ highlight): ชื่อบุคคลที่นามสกุลขึ้นต้น "วัด" ("นาง สมศรี วัดแก้ว") → บริจาค · "ทัวร์นาเมนต์" → ท่องเที่ยว · ร้าน "ที่พักใจ" → ท่องเที่ยว · "ห้องอาหาร โรงแรม…" → ท่องเที่ยว | **Fixed in branch, verified** (QA 30 ธ.ค., `dece712`) — กรณีเดิมทุกแบบถูก, positive ไม่ถอย (TC-274) | Dev |
| BUG-040 | **High** | OMX-057 AC1b / OMX-007 | PaoTang สลิปซื้อสลาก: "จำนวนสลากฯ N ใบ" ถูกใช้เป็นยอดเงิน (80 บาท → **1.00**) ช่องยอดไม่ถูก highlight | **Fixed in branch, verified** (QA 30 ธ.ค., `dece712`) — synthetic 12 แบบ + PaoTang ในเครื่อง amount 9/9, ยอดผิด 0 (TC-275) | Dev |
| BUG-041 | Medium | OMX-057 AC1b / OMX-008 | Krungsri: วันที่ถูก 0/3 — 2 ใบไม่พบวันที่ (ตกเป็นวันนี้ + highlight), 1 ใบ**ผิดแบบเงียบ** (วันที่ 30 → 5) | **Fixed in branch, verified** (QA 31 ธ.ค., `60fa6ab`) — ผิดแบบเงียบ 1→0 จาก 3 ใบ, ธนาคารอื่นไม่เตือนเพิ่ม 0/30; วันที่ยังอ่านถูก 0/3 | Dev |
| BUG-042 | Medium | OMX-057 AC1b / OMX-008 | PaoTang: วันที่ถูก 4/9 — "ต.ค." OCR เป็นละติน 4 ใบ (ตกเป็นวันนี้), สลิปสลากได้**วันงวด**แทนวันทำรายการแบบเงียบ 1 ใบ · เวลาหาย 3 ใบ | **Open → Dev (block sync PaoTang)** | Dev |
| BUG-043 | Medium | OMX-057 AC1b / OMX-009 | PaoTang: ชื่อร้านว่างทุกใบ (0/9) — layout ไม่มีป้าย "ไปยัง" และลูกศรไม่ถูก OCR | **Open → Dev** | Dev |
| BUG-044 | **High** | OMX-057 / OMX-066 (sync) | **นับรายจ่ายซ้ำข้ามแอป:** เติม G-Wallet ใน Krungthai NEXT = รายจ่าย และการใช้จ่ายจาก G-Wallet ใน PaoTang = รายจ่ายอีกครั้ง | **Fixed in branch, verified** (QA รอบ 2, 31 ธ.ค., `6f4c667`) — รอ deploy · AC7 หลังปิดแล้วเปิดแอปใหม่ ทำต่อใน OMX-066b | Dev |
| BUG-045 | Low | OMX-057 / OMX-010 | Krungsri: โอนให้บุคคลชื่อละตินไม่มีคำนำหน้า และโอนเข้าบัญชีตัวเอง → "อื่น ๆ" (Low, highlight) แทน "โอนให้บุคคล" · ไม่รู้จักธนาคาร | **Open → Dev** (บัญชีตัวเอง = OMX-039) | Dev |
| BUG-046 | **Critical** | OMX-060b / OMX-060a AC3 | **มือถือ: พิมพ์แก้ยอดในใบที่เปิดอยู่ใบแรก แล้วเด้งไปใบถัดไปหลังตัวเลขตัวแรก** — 13.00 → พิมพ์ "180" ได้ **1.00** และนับว่ายืนยันแล้ว (อยู่บน live) | **Fixed in branch, verified** (QA 30 ธ.ค., `7109d2c`, TC-278/279) — **ยังอยู่บน live จนกว่าจะ deploy** | Dev 2 |
| BUG-047 | Low | OMX-060b / OMX-011 | คำเตือน "อาจซ้ำ" / "ไม่แน่ใจยอดนี้" อยู่ใต้ footer เมื่อเปิดใบที่ 320px และที่ตัวอักษร 200% | **Fixed in branch, verified** (QA 31 ธ.ค., `60fa6ab`) — 48/48 หน้าจอเห็นคำเตือนโดยไม่เลื่อน | Dev |
| BUG-048 | **High** | OMX-057 | สลิป MAKE อ่านยอดไม่ออกหรืออ่านผิด | **Fixed in branch, verified @ `5515f40`** | — |
| BUG-049 | **High** | BUG-044 | ใบเติม G-Wallet ที่มี memo สั้น (`เติมเงิน`, `เติม`, `-`) ไม่ถูกข้าม จึงนับเป็นรายจ่ายซ้ำ | **Fixed in branch, verified** (QA รอบ 2, 31 ธ.ค., `6f4c667`) — รอ deploy | Dev |
| BUG-050 | Medium | BUG-044 | เติมบัตรอื่นใน MAKE ถูกข้ามผิด เมื่อ OCR อ่านบรรทัดสแกนไม่ออกและ memo เป็น "เติมเงิน G-Wallet" | **Fixed in branch, verified** (QA รอบ 2, 31 ธ.ค., `6f4c667`) — รอ deploy | Dev |
| BUG-051 | Medium | BUG-044 | ใบเติม G-Wallet ไม่ถูกข้าม เมื่อ OCR อ่านไอคอนลูกศรเป็นคำ 3 ตัวอักษรขึ้นไป (ถอยจาก `6f4c667`) | **Open → Dev** — พบด้วยข้อความสังเคราะห์ · สลิปจริงยังไม่เจอ | Dev |
| BUG-052 | Medium | BUG-044 | ใบเติม G-Wallet ไม่ถูกข้าม เมื่อมีตัวเลขแบบยอดเงินอยู่เหนือผู้รับ: ยอด, นาฬิกา "09.41", เวลา "12.41" (ถอยจาก `6f4c667`) | **Open → Dev** — พบด้วยข้อความสังเคราะห์ | Dev |
| BUG-053 | Low | BUG-044 | ใบเติม G-Wallet ไม่ถูกข้าม เมื่อ memo อยู่คนละบรรทัดกับป้ายและเป็น "โอนเงินสำเร็จ" หรือ "G-Wallet: …" (มีก่อน `6f4c667`) | **Open → Dev** | Dev |
| BUG-054 | Medium | OMX-060b | ใบที่ไม่แน่ใจแค่วันที่ แต่คำเตือนบอกว่าไม่แน่ใจยอด | **Fixed in branch, verified** (QA 31 ธ.ค., `8e1ffd8`) | Dev |
| BUG-055 | Low | OMX-078 | หารบิล: ส่วนลดรายคนในบรรทัดที่มาเป็น −0.01 ได้ | **Fixed in branch, verified** (QA 31 ธ.ค., `8e1ffd8`) | Dev |
| BUG-056 | **High** | BUG-048 | ยอดต่ำกว่า 1,000 ที่อ่านผิดเหมือนกันทั้งสองรอบ ไม่มีคำเตือน (พบเฉพาะภาพสังเคราะห์ที่มีรอยบนตัวเลข) | **Open → PO** — แก้บางส่วน: ผิดเงียบ 22 → 6 จาก 50 ภาพสังเคราะห์ (QA 31 ธ.ค., `8e1ffd8`) | Dev |
| BUG-057 | **High** | BUG-048 | การอ่านยอดซ้ำล้มเหลว แอปใช้ยอดรอบแรกโดยไม่เตือน (พบเมื่อบังคับให้ล้มเหลว) | **Fixed in branch, verified** (QA 31 ธ.ค., `8e1ffd8`) | Dev |
| BUG-058 | Medium | BUG-048 | บรรทัดยอดหายและค่าธรรมเนียมไม่ใช่ 0 → แสดงค่าธรรมเนียมเป็นยอด (มีคำเตือน) | **Fixed in branch, verified** (QA 31 ธ.ค., `8e1ffd8`) | Dev |
| BUG-059 | Medium | OMX-060b | ตัวอักษร 200% ที่จอ 320 และ 360: ช่องวันที่ในการ์ดตรวจกว้าง 0 px จึงแตะแก้วันที่ไม่ได้ (มีบนเว็บจริงแล้ว) | **Fixed in branch, verified** (QA 31 ธ.ค., `e62d29c`) — รอ deploy | Dev |
| BUG-060 | Low | BUG-054 | แก้วันที่แล้ว ป้าย "ตรวจวันที่" ใต้แถบใบยังค้าง (จอแคบหรือตัวอักษรใหญ่) | **Fixed in branch, verified** (QA 31 ธ.ค., `e62d29c`) — รอ deploy | Dev |
| BUG-061 | Medium | Privacy | test ของ BUG-041 มีบรรทัดวันที่จาก OCR ของสลิปจริง (เวลาจริงถึงวินาที) แต่เขียนว่าเป็นข้อความสังเคราะห์ | **Fixed** ก่อน push — เปลี่ยนเป็นค่าสมมติแล้ว | Dev |
| BUG-062 | Low | BUG-059 | ตัวอักษร 200%: ที่จอ 320 ปีในช่องวันที่ถูกไอคอนปฏิทินบัง และป้ายวันที่ชิดขอบล่างของช่องทุกจอ | **Fixed in branch, verified** (QA 31 ธ.ค., `f1c8e63`) — รอ deploy | Dev |
| BUG-063 | **High** | OMX-079, 082 | แก้บิลที่ยืนยันแล้ว แม้พิมพ์เลขเดิม ยอด "รอรับคืน" หายจากหน้าหารบิล และขึ้น "ไม่มีค้าง" โดยไม่บอก | **Fixed in branch, verified** (QA 31 ธ.ค., `81d0bce`) — รอ deploy | Dev |
| BUG-064 | **High** | OMX-080, 082 | แตะชื่อคนที่จ่ายคืนแล้วหนึ่งครั้ง เครื่องหมายจ่ายแล้วและรายการของเขาหาย ไม่ถามและเลิกทำไม่ได้ | **Fixed in branch, verified** (QA 31 ธ.ค., `81d0bce`) — รอ deploy | Dev |
| BUG-065 | Medium | OMX-079, 082 | เปิดบิลเดียวกันสองแท็บ: แท็บที่เปิดค้างเขียนทับเครื่องหมายจ่ายแล้ว และทำให้บิลที่ลบแล้วกลับมา | **Fixed in branch, verified** (QA 31 ธ.ค., `81d0bce`) — รอ deploy | Dev |
| BUG-066 | Low | OMX-079 | ปุ่มย้อนของเครื่อง: จากหน้าแจกของบิลที่เพิ่งยืนยันข้ามไปหน้าสรุป · แผ่นรายชื่อเปิดอยู่แล้วกดย้อน จะออกจากหน้าแทนการปิดแผ่น | **Fixed in branch, verified** (QA 31 ธ.ค., `81d0bce`) — รอ deploy | Dev |
| BUG-067 | Low | OMX-080 | คีย์บอร์ด: ปิดแผ่นรายชื่อที่เปิดเองตอนเข้าหน้าแจก แล้ว focus ไปอยู่ต้นหน้า | **Fixed in branch, verified** (QA 31 ธ.ค., `81d0bce`) — รอ deploy | Dev |
| BUG-068 | **High** | OMX-079 | กดเลิกทำการลบรายการหลังเอาคนกินออกจากบิล: รายการกลับมาบนจอแต่ไม่ถูกบันทึก และทุกอย่างที่แก้ต่อหายหมด | **Fixed in branch, verified** (QA 31 ธ.ค., `bd9e09d`) — รอ deploy | Dev |
| BUG-069 | Medium | OMX-079 | ออกจากหน้ารายการทั้งที่มีช่องแดง: เศษปัดหาย หรือจำนวนค้างที่เลขตัวแรก ๆ แต่บิลยังนับในยอดโดยหน้าหารบิลไม่เตือน | **Fixed in branch, verified** (QA 31 ธ.ค., `bd9e09d`) — รอ deploy | Dev |
| BUG-070 | **High** | OMX-080 | แตะจานสองครั้ง สัดส่วนที่ตั้งไว้ (เช่น 1:1:2) กลายเป็นเท่ากัน ยอดของแต่ละคนเปลี่ยนโดยไม่มีข้อความและเลิกทำไม่ได้ | **Fixed in branch, verified** (QA 31 ธ.ค., `bd9e09d`) — รอ deploy | Dev |
| BUG-071 | Low | BUG-064 | จอ 320 ตัวอักษร 200% ชื่อยาว: ปุ่มเลิกทำในข้อความล้นขอบขวา อ่านไม่ครบแต่ยังกดได้ | **Fixed in branch, verified** (QA 31 ธ.ค., `bd9e09d`) — รอ deploy | Dev |
| BUG-072 | Medium | BUG-069 | ช่องราคาหรือจำนวนขึ้นแดง แล้วกด Enter เพิ่มรายการ หรือแตะรายการอื่น: ข้อความแดงหาย ตัวเลขกลับเป็นค่าเดิม บิลยังนับโดยไม่บอก | **Fixed in branch, verified** (QA 1 ม.ค., `d797a9e`) — รอ deploy | Dev |
| BUG-073 | Low | BUG-070 | เอาคนออกจากบิลแล้วเพิ่มกลับ แตะจานแล้วได้สัดส่วนเก่า (เช่น 2) แทน 1 | **Fixed in branch, verified** (QA 1 ม.ค., `d797a9e`) — รอ deploy | Dev |
| BUG-074 | Low | OMX-080 | มือถือ: ข้อความหลังกด "หารเท่ากันทุกคน" บังแถบชื่อและยอด เมื่อรายการมีจำนวนพอดีจอ | **Fixed in branch, verified** (QA 1 ม.ค., `d797a9e`) — รอ deploy | Dev |
| BUG-075 | Low | BUG-068 | ข้อความ "พื้นที่เต็ม" ไม่บอกว่าต้องทำอะไร และไม่บอกว่าสิ่งที่แก้จะหายถ้าออกจากหน้า | **Fixed in branch, verified** (QA 1 ม.ค., `d797a9e`) — รอ deploy | Dev, Designer |
| BUG-076 | **High** | OMX-066b | เปิดแอปสองแท็บ ใบเดียวกันเข้าคิวทั้งสองแท็บ บันทึกแล้วในแท็บหนึ่ง อีกแท็บยังขึ้นเป็นสลิปใหม่และบันทึกซ้ำได้โดยไม่เตือน | **Fixed in branch, verified** (QA 1 ม.ค., `eae0f77`) — รอ deploy | Dev |
| BUG-077 | Medium | OMX-066b | หน้าหลักและแถบดึงสลิปดูค้างตอนโหลดตัวอ่าน: แถบอยู่ที่ 0% ไม่ขยับ และไม่บอกว่ากำลังโหลด | **Fixed in branch, verified** (QA 1 ม.ค., `eae0f77`) — รอ deploy | Dev, Designer |
| BUG-078 | Medium | OMX-066b | เน็ตช้า (128 kbps) ถูกตัดที่ 60 วินาทีทั้งที่ยังโหลดตัวอ่านอยู่ อ่านไม่ได้สักใบ | **Fixed in branch, verified** (QA 1 ม.ค., `eae0f77`) — รอ deploy | Dev |
| BUG-079 | Medium | OMX-066b | รูปเสียในโฟลเดอร์กลับมาเป็น "พบสลิปใหม่" ทุกครั้งที่เปิดแอป และไม่มีปุ่มเอาออก | **Fixed in branch, verified** (QA 1 ม.ค., `eae0f77`) — รอ deploy | Dev, Designer |
| BUG-080 | Low | OMX-066b | เปิดสองแท็บ ใบที่ข้ามในแท็บหนึ่งกลับมาอีกเมื่อเปิดแอปใหม่ | **Fixed in branch, verified** (QA 1 ม.ค., `eae0f77`) — รอ deploy | Dev |
| BUG-081 | Low | OMX-066b | "เหลืออีก N ใบ" นับใบที่เคยอัปโหลดเองและบันทึกแล้วด้วย | **Fixed in branch, verified** (QA 1 ม.ค., `eae0f77`) — รอ deploy | Dev |
| BUG-090 | Low | BUG-076 | รายการที่กรอกเองในสองแท็บ ถ้าบันทึกห่างกันไม่เกินราว 15 มิลลิวินาที เหลือรายการเดียว | **Open** (QA 1 ม.ค., `eae0f77`) ไม่บล็อกการขึ้นเว็บ | Dev |

**เพิ่มหลังตารางนี้ (`f1c8e63`):** BUG-062 แก้แล้ว · BUG-063 – 067 เปิดใหม่ (High 2 · Medium 1 · Low 2) รวม 64 bugs

**เพิ่มหลังตารางนี้ (`81d0bce`):** BUG-063 – 067 แก้แล้ว · BUG-068 – 071 เปิดใหม่ (High 2 · Medium 1 · Low 1) รวม 68 bugs · ตัวเลขด้านล่างยังไม่รวมสามชุดนี้

**เพิ่มหลังตารางนี้ (`bd9e09d`):** BUG-068 – 071 แก้แล้ว · BUG-072 – 075 เปิดใหม่ (Medium 1 · Low 3) รวม 72 bugs

**เพิ่มหลังตารางนี้ (`d797a9e`):** BUG-072 – 075 แก้แล้ว · BUG-076 – 081 เปิดใหม่ (High 1 · Medium 3 · Low 2) รวม 78 bugs

**Totals (2026-12-31):** 59 bugs · ตาม severity (ปัจจุบัน): **Critical 1 · High 12 · Medium 19 · Low 27** · *หมายเหตุ:* bug ที่เคยเป็น "Fixed in branch — รอ merge/deploy" ของ `feat/s3-dev-061-064` merge + deploy แล้วก่อน PR #5 (ไม่ได้ re-verify บน live ในรอบนี้ — คงสถานะเดิมในตาราง)

| Severity | ทั้งหมด | Closed | Fixed in branch (verified locally + CI) — รอ merge/deploy | **ยังเปิด** (รวม Partially fixed) |
|---|---|---|---|---|
| Critical | 1 | 0 | 1 (046) | **0** |
| High | 12 | 1 (002) | 9 (009, 010, 011 — PR #3 · 026 — `feat/s3-dev-061-064` · 036, 040, 044, 048, 049) | **2** — 056, 057 |
| Medium | 19 | 5 (001, 003, 004, 005, 006) | 7 (013 — PR #3 · 027, 030, 031, 033 · 039, 050) | **7** — 041, 042, 043, 051, 052, 054, 058 |
| Low | 26 | 2 (008, 016) | 13 (037, 035, 019, 020, 021, 022, 023, 024, 025, 028, 029, 032, 034 — `feat/s3-dev-061-064`) | **11** — 007, 012, 014*, 015*, 017*, 018*, 038 *(ใหม่, น่าจะมีก่อนแล้ว)*, 045, 047, 053, 055 |
| **รวม** | **58** | **8** | **30** | **20** (* = partially fixed ใน PR #3) |

> *Totals 2026-12-17 (ยืนยัน BUG-033/034 @ `3af5ff0`):* 35 bugs · High 5 · Medium 10 · Low 20 · ยังเปิด 7 (Low ทั้งหมด)

> *Totals 2026-12-16 ดึก (final QA @ `523cece`):* 34 bugs · High 5 · Medium 10 · Low 19 · ยังเปิด 8 (Medium 1: 033)

> *Totals 2026-12-16 ค่ำ (re-test @ `786d22e`):* 32 bugs · High 5 · Medium 9 · Low 18 · ยังเปิด 10 (Medium 2: 030, 031)

> *Totals 2026-12-16 (Sprint 3 Day 1, OMX-060a @ `3f044e9`):* 29 bugs · High 5 · Medium 8 · Low 16 · ยังเปิด 14 (High 1: 026)

> *Totals 2026-12-16 เช้า (061/064 @ `76a1766`):* 25 bugs · High 4 · Medium 7 · Low 14 · ยังเปิด 10

> *Totals 2026-12-15 (Sprint 2 final QA, PR #3 @ `2999f61`):* 21 bugs · Critical 0 · High 4 · Medium 6 · Low 11 · Closed 8 · Fixed in PR #3 รอ live 4 · ยังเปิด 9 (Low ทั้งหมด: 007, 012, 014*, 015*, 017*, 018*, 019, 020, 021)

> แผนแก้ของ bug ที่ยังเปิด (สำหรับ Sprint Report §5.1 — PO ยืนยัน sprint/effort): BUG-007 → OMX-040 (S3, 2) · BUG-012 → OMX-055 (S3) · BUG-014 (r08) → OMX-039 AC5 (S3) · BUG-015 → OMX-056 (S3) · BUG-017 + 018 → OMX-035 จำหมวดจากการแก้ของผู้ใช้ (S3) · ~~BUG-019/020/021~~ → แก้แล้วใน OMX-061/064 (รอ merge + deploy) · **BUG-023 (Medium) → Dev แก้ใน OMX-061 ก่อน accept** (AC2 EN) · BUG-022 → Dev พร้อม BUG-023 (~0.5) · BUG-024 → backlog (~0.5) · BUG-025 → Dev/QA รอบถัดไป · **High/Critical ที่ยังเปิด = 0** → DoD #6 ผ่านเมื่อ PR #3 merge + deploy และ re-verify BUG-009/010/011/013 บน live

> *Totals 2026-12-14 (PR #3 re-test):* 19 bugs · Critical 0 · High 4 (BUG-002 Fixed S1 · 009/010/011 Fixed in PR #3, verified locally — re-verify on live) · Medium 7 · Low 8 · **Closed 8** (+BUG-016) · Fixed in PR #3 รอ live 4 (009, 010, 011, 013) · Partially fixed 1 (014) · **Open 6: BUG-017 (Medium) · BUG-007, 012, 015, 018, 019 (Low)** · ⚠️ BUG-017/018 ทำให้ category สลิปจริง (หมวดที่ผู้ใช้ยืนยัน, มีในแอป) = 7/14 < 60% (050a AC10c) · หมวดใหม่ donation/travel = feature (OMX-058) ไม่ใช่ bug

> *Totals 2026-11-23 ค่ำ:* 16 bugs · Critical 0 · High 4 (BUG-002 Fixed ตั้งแต่ S1 · 009/010/011 Fixed in PR #3) · Medium 6 · Low 6 · **Closed 7** · **Fixed in PR #3 — verified locally, รอ re-verify บน live 4: BUG-009, 010, 011 (High), BUG-013 (Medium)** · **Partially fixed 1: BUG-014 (Medium → Low)** · **Open 4: BUG-007, 012, 015, 016 (Low)** · ⚠️ **High ที่ยังไม่แก้ = 0** หลัง PR #3 merge + deploy (DoD #6) — ปิดเป็น Closed เมื่อ re-verify บน Pages ผ่าน (`realSlips.test.ts` ใน CI + live smoke) · BUG-012 → OMX-055 (S3), BUG-015 → OMX-056

> *Totals Day 1 (ก่อน PR #3):* 15 bugs · Critical 0 · **High 4** · Medium 7 · Low 4 · **Closed 7** · **Open 8: BUG-009, 010, 011 (High) · BUG-013, 014 (Medium) · BUG-007, 012, 015 (Low)** · ⚠️ **3 High open** — ทั้งหมดพบจากสลิปจริง (OMX-042 Layer C, n = 16) ไม่ใช่ regression ของ build: Layer A/B synthetic ยัง 100% · BUG-011 … 015 **ยังไม่มี OMX ticket** — PO ตัดสินว่าจะเพิ่ม OMX ใหม่หรือรวมเข้า 049/050a/050b (ข้อเสนอ QA ดู [`test-summary-report.md` §9.6](test-summary-report.md#96-ข้อเสนอต่อ-po--ticket-และคำถามถึงผู้ใช้))
>
> *Totals เดิม (Day 0):* 10 bugs · Critical 0 · High 3 · Medium 5 · Low 2 · **Closed 7** (QA-fixed: 001, 002, 004, 005 · Dev-fixed: 003, 006, 008 — all re-tested) · **Open 3: BUG-009 (High), BUG-010 (High) → Sprint 2 (OMX-049/050) · BUG-007 (Low, backlog / known limitation)** · ⚠️ **2 High open** (พบจากสลิปจริง ไม่ใช่ regression ของ build — synthetic Layer A/B ยังผ่าน 100%)

> **Impediment (ไม่ใช่ product bug):** **B3** — *ปิดแล้ว 2026-11-23 (repo public, Pages Source = GitHub Actions, run `45208481550` เขียว, live URL `https://jaijimjim.github.io/spendy-project/` HTTP 200)* · บันทึกเดิม: GitHub Pages ยังไม่เปิด (repo private, Pages Source ต้องเป็น GitHub Actions) → `deploy.yml` job "Build for Pages" ล้มที่ `actions/configure-pages@v5` ("Get Pages site failed … Not Found"), Deploy skip, `https://jaijimjim.github.io/omnitrix-project/` ตอบ 404. โค้ดและ CI ไม่มีปัญหา (job ของ `ci.yml` ✓ ทั้งหมด) — repo owner ต้องเปิด Pages เอง (หมายเหตุ: Pages บน repo private ต้องใช้ plan ที่รองรับ ไม่เช่นนั้นต้องเปลี่ยน repo เป็น public) · ติดตามใน FB-012 / OMX-028 / OMX-048 · กระทบ TC-137, 139, 135, 008

---

## BUG-001 — OCR month "พุย." not recognised → date falls back to today
- **Severity:** Medium · **Story:** OMX-008 AC1/AC8 · **Found by:** Layer B benchmark (run 1: date 60%) · **Status:** Fixed & verified
- **Steps:** 1) Import `tests/fixtures/slips/images/b01-transfer-th-person.png` (slip shows `12 พ.ย. 69 09:12 น.`) with real OCR 2) Open Review
- **Expected:** Date = 2026-11-12
- **Actual (before fix):** Tesseract `tha` returns `12 พุย. 69` (dot read as below-vowel ุ U+0E38) → no date match → today + "No date found" hint. Affected 6/15 Layer B images
- **Fix:** `src/domain/slip/slipDate.ts` — abbreviation separator accepts `[.ุ]{0,2}` · Regression: Layer A `qa-ocr-month-*`, `rec-b01/b02/b05/b07/b08/b12` · Layer B date accuracy 60% → **100%**

## BUG-002 — Double-click Save creates two transactions
- **Severity:** High (ยอดรวมผิด) · **Story:** OMX-013 AC2 · **Status:** Fixed & verified
- **Steps:** 1) `#/transactions/new` 2) Amount 55, Category Food 3) Double-click "Save"
- **Expected:** 1 transaction · **Actual (before fix):** 2 identical transactions (guard `if (saving)` reads stale React state in same tick)
- **Fix:** `TransactionFormPage.tsx` — synchronous `useRef` guard · Regression: `tests/e2e/qa.spec.ts` TC-088

## BUG-003 — Horizontal scroll at 320px (Transactions, Add/Edit form)
- **Severity:** Medium (320px = AC1 ขอบล่าง; 360px+ ผ่าน) · **Story:** OMX-025 AC1 (WCAG 1.4.10) · **Status:** Closed (re-test Pass)
- **Steps:** 1) Viewport 320×640, seed sample data 2) Open `#/transactions` 3) Open `#/transactions/new`
- **Expected:** `scrollWidth ≤ clientWidth` (320)
- **Actual:** `#/transactions` scrollWidth = 343 — filter button (`_btn_ _secondary_`) right edge = 343px, search row ไม่ shrink · `#/transactions/new` scrollWidth = 363 — type segmented control / date row กว้างเกิน (ทั้ง TH และ EN)
- **Suggestion:** search input `min-width: 0; flex: 1`, filter button fixed 44px; segmented control `min-width: 0` + label wrap
- **Regression:** `tests/e2e/qa.spec.ts` TC-120 (2 routes × 2 projects)
- **Fix (Dev, Day 4):** grid/flex children get `min-width: 0` (`.field`, `.control`, `.segment`, form/two-column grid items) so inputs can shrink below their intrinsic width; search box `min-width: 0` and a compact fixed filter button. `scrollWidth = 320` on Dashboard, Transactions, Add/Edit form, Add slip and Settings in TH and EN. TC-120 `test.fail` markers removed → normal passing tests

## BUG-004 — CSV category column is the id instead of the localized name
- **Severity:** Medium · **Story:** OMX-023 AC1 · **Status:** Fixed & verified
- **Steps:** Settings → Export → CSV (UI = ไทย) → open file
- **Expected:** `category` = `อาหารและเครื่องดื่ม` · **Actual (before fix):** `food`
- **Fix:** `toCsv(txs, categoryName)` + Settings passes `t('categories.<id>')` · Regression: TC-114

## BUG-005 — Language switch options narrower than 44px
- **Severity:** Medium (a11y AC) · **Story:** OMX-027 AC8 · **Status:** Fixed & verified
- **Actual (before fix):** TH/EN buttons 40×36 (hit area 40×44 via `::after`) · **Fix:** `min-width: 44px` → hit area 44×44 · Regression: TC-132

## BUG-006 — OCR noise before the person prefix → "Transfer to person" becomes "Other"
- **Severity:** Medium (ผู้ใช้แก้หมวดเองได้บน Review) · **Story:** OMX-010 AC5 · **Status:** Closed (re-test Pass)
- **Steps:** Import `b08-received-looks-like-sender.png` or `b12-transfer-th-xss-memo.png` with real OCR → Review
- **Expected:** category = `transfer` (recipient "นาย ทดสอบ ระบบ")
- **Actual:** Tesseract reads the recipient line as `แนายข ทดสอบ ระบบ` / `นแนายข ทดสอบ ระบบ` → `PERSON_PREFIX` (anchored `^`) ไม่ match → category `other`. 2/27 Layer B images (category accuracy 92.6%)
- **Suggestion (Dev):** ใน `parties.ts` ยอม junk ≤ 2 ตัวอักษรไทยก่อนคำนำหน้า (`^[฀-๿]{0,2}(?:นาย|…)`) หรือ cleanup ตัวอักษรเดี่ยวหน้า/หลังคำนำหน้า; ระวัง false positive กับชื่อร้าน — เพิ่ม fixture ทั้งสองทาง
- **Regression:** Layer A `qa-ocr-prefix-noise-nai`, `rec-b08…`, `rec-b12…` (now normal passing cases, `knownBug: []`)
- **Fix (Dev, Day 4):** `looksLikePerson()` in `parties.ts` also accepts a noisy prefix: 1–2 stray Thai glyphs before นาย/นาง/นางสาว/น.ส., and the OCR variant "นาข/นาซ" (ย misread) only after such junk and not before a vowel/tone mark. The strict `PERSON_PREFIX` (used by `normalizePayee`) is unchanged. New golden fixtures both ways: `dev-bug006-junk-before-nangsao` (→ transfer), `dev-bug006-no-false-positive-shop-name` ("นาขวัญ ฟาร์มสุข" → other), `dev-bug006-no-false-positive-nai-inside-word` ("สวนนายเฒ่า" → other), plus unit tests in `typeAndCategory.test.ts`

## BUG-007 — Thai-digit amount misread by OCR → amount empty
- **Severity:** Low (สลิปธนาคารจริงแทบไม่ใช้เลขไทย; Review แสดง "ไม่พบยอดเงิน" ให้กรอกเอง) · **Story:** OMX-007 AC5 · **Status:** Open → Dev (backlog)
- **Steps:** Import `b16-bill-water-thai-digits.png` (`๓๕๒.๕๐ บาท`) with real OCR
- **Expected:** 352.50 · **Actual:** OCR text `๓๕๒.๕6๐ บาท` (Thai/Arabic mix + extra digit) → amount = null, flagged. Parser itself handles clean Thai digits (Layer A `qa-thai-digits-amount` passes)
- **Suggestion:** ไม่ต้องแก้ใน MVP; ถ้าจะแก้ — normalize mixed digits และ prefer 2-decimal candidate; บันทึกเป็น known limitation

## BUG-008 — EN search placeholder truncated at 375px
- **Severity:** Low (cosmetic) · **Story:** OMX-015 / OMX-025 · **Status:** Closed (re-test Pass)
- **Steps:** EN, 375px, `#/transactions` · **Expected:** placeholder อ่านได้ครบ · **Actual:** "Search payee, note or amour" (ตัด) · **Suggestion:** copy สั้นลง เช่น "Search payee, note, amount" หรือ "Search"
- Evidence: `test-results/qa-explore/en-*-375-_transactions.png` (generated by `tests/e2e/qa-explore.spec.ts`)
- **Fix (Dev, Day 4):** EN copy shortened in `design/copy-deck.json` → `transactions.searchPlaceholder` = "Search name, note, amount" (Designer approved); TH unchanged

## BUG-009 — KBank / K PLUS: recipient under the "↓" arrow is not extracted
- **Severity:** High (ผู้ใช้ต้องพิมพ์ชื่อผู้รับเองทุกใบบนสลิปของธนาคารเป้าหมายหลัก; กระทบ category "โอนให้บุคคล" ด้วย) · **Story:** OMX-009 (payee), OMX-010 AC5 · Backlog: **OMX-049** · **Found by:** ผู้ใช้ทดสอบสลิปจริงของตัวเอง 3 ใบ (FB-011, 2026-11-14) — TC-163 · **Status:** Open → Sprint 2
- **Steps:** 1) Import สลิปโอนเงิน "make by KBank" หรือ K PLUS (real OCR, บนเครื่องผู้ใช้) 2) เปิด Review
- **Expected:** Payee = ชื่อผู้รับ (บรรทัดใต้ลูกศร "↓" / บรรทัดหลังเลขบัญชีผู้โอนแบบ masked `XXX-X-X####-X`)
- **Actual:** payee ว่าง **0/3** — layout ของ KBank ไม่มีป้าย "ไปยัง/ถึง/To" ที่ parser ใช้ anchor; ชื่อผู้รับอยู่ใต้ลูกศร "↓" ต่อจากบล็อกผู้โอน
- **Suggestion (Dev):** ใน `parties.ts` เพิ่ม layout rule: เมื่อไม่มี label ให้หา masked account pattern ตัวแรก (`[X\d]{3}-[X\d]-[X\d]{5}-[X\d]` แบบทน OCR noise) แล้วเอาบรรทัดชื่อถัดไปเป็นผู้รับ; ลูกศร "↓" อาจหายหรือถูก OCR อ่านเป็นตัวอื่น จึงห้ามพึ่งลูกศรอย่างเดียว · ระวังไม่หยิบชื่อผู้โอน/ชื่อธนาคาร
- **Test data:** ใช้ได้เฉพาะ OCR text ที่ **ปิดชื่อและเลขบัญชีแล้ว** เป็น fixture — **ห้าม commit รูปสลิปจริง** (ดู [`grooming/sprint-2-qa.md`](../agile/grooming/sprint-2-qa.md))
- **Regression (plan):** Layer A fixtures `real-kbank-arrow-*` + negative (ไม่หยิบชื่อผู้โอน) · Layer B template ใหม่แบบ "↓ layout" (ธนาคารสมมติ)

- **Scope update (2026-11-23, Sprint 2 Day 1 — OMX-042, n = 16):** payee **0/16** บน **ทุกแอปที่มี** — make by KBank 0/9 · K PLUS 0/6 · Krungthai 0/1 — และไม่ใช่แค่โอนให้บุคคล: ใบ "ชำระเงิน / จ่ายบิล / เติมเงิน" ที่ผู้รับเป็นร้าน/biller/บริษัท ก็ว่างเหมือนกัน (13/16 เป็นร้าน/หน่วยงาน). Layout เดียวกันทุกแอป = ชื่อผู้รับคือ *บรรทัดชื่อแรกหลังบรรทัดเลขบัญชี masked ของผู้โอน* → rule ของ OMX-049 ครอบคลุมได้ถ้า (1) ใช้กับ make/Krungthai ด้วย (2) ทน mask ที่ OCR เพี้ยน `2๐๐-%-%4417-%`, `2๐๐๐%-%4417-%`, `XXX=-X-XXXXXX8804-x`, `9๐๐๐%-๐๐๐๐๐%9183-%` (3) ข้ามบรรทัดชื่อธนาคาร "ธ.กสิกรไทย" / "กรงไทย" และ junk ลูกศร (`J`, `ง`, `ง/`, `WV`, `๐9`, `(ๆ`, `oy`, `dD`, `1โโธ(`) (4) ชื่อร้านสองบรรทัด (r05/r16 "บริษัท บางกอก สมาร์ทการ์ด" + "ซิสเทม จำกัด", r11 "KSHER_SIAM PARAGON" + "ONLINE", r15 "… สาขา" + "ประชาอุทิศ") · Severity คง **High** · ตัวเลขวัดซ้ำได้ด้วย `src/domain/slip/realSlips.test.ts` (ratchet `BASELINE.payee = 0`)
- **Evidence (redacted, r01 make — โอน PromptPay ให้บุคคล):**
  ```
  O) ปรึยานุชส
  XXX-X-X4417-X
  นายชัยพร ดําเนิน                     ๑๑
  X=XXXX-XXXX0-61-8                        wn
  ```
  **(redacted, r13 Krungthai — ลูกศรจุดถูก OCR เป็น "WV"):** `น.ส.ปรียานุช ส* **` → `“2” กรงไทย` → `XXX-X-XX382-6` → `WV` → `(G)    เติมเงิน G-Wallet` → `(G-WALLET)`

## BUG-010 — Category wrong on real slips (transaction-type phrase beats merchant; Lazada not matched)
- **Severity:** High (real-world category 1/3 = 33% < MVP metric 60%; ยอดรวมรายหมวดบน Dashboard ผิด) · **Story:** OMX-010 · Backlog: **OMX-050** · **Found by:** FB-011 — TC-163 · **Status:** Open → Sprint 2
- **Case A — Steps:** Import สลิป "จ่ายบิลสำเร็จ" ที่ชื่อร้านมีคำว่า "ไก่ย่าง" และ biller ลงท้าย "…FOOD" → **Expected:** Food & Drink · **Actual:** Bills — keyword ประเภทธุรกรรม "จ่ายบิล" ได้น้ำหนักมากกว่าชื่อร้าน/biller
- **Case B — Steps:** Import สลิป "ชำระเงินสำเร็จ" ของ "บลูเพย์-ลาซาด้าเพย์" ซึ่ง OCR อ่านเป็น "บลูเพย-ลาชาดาเพย" → **Expected:** Shopping · **Actual:** Other — ไม่มี keyword Lazada และไม่ทน OCR variant (ซ↔ช, ไม้หันอากาศ/การันต์หาย)
- **OCR noise ที่พบร่วม:** "พ.ย." → "พ.ุย." (BUG-001 รองรับแล้ว), "ชำระเงิน" → "ชําระเจิน", ตัวอักษรขยะจากรูปการ์ตูน/QR code
- **Suggestion (Dev):** ลำดับ precedence: merchant/biller keyword > transaction-type phrase ("จ่ายบิล/ชำระเงิน" ใช้เป็น fallback → Bills เฉพาะเมื่อไม่มี merchant match) · เพิ่ม fuzzy keyword: Lazada/ลาซาด้า/ลาชาดา/LazPay, Shopee/ช้อปปี้/ShopeePay · ระวัง false positive: บิลค่าน้ำ/ไฟ/โทรศัพท์ที่ biller มีคำว่า FOOD ไม่ควรเกิด, "ไก่" ในชื่อบริษัทที่ไม่ใช่ร้านอาหาร
- **Regression (plan):** Layer A fixtures (redacted) Case A/B + guard ไม่ให้ b05/b06/b16 (Bills) เปลี่ยนเป็นหมวดอื่น · Layer B ต้องยังได้ category 100% (27/27)

- **Scope update (2026-11-23, Sprint 2 Day 1 — OMX-042, n = 16):** category ตรงกับหมวดที่เสนอ **2/16 (12.5%)** · เฉพาะใบที่หมวดชัดเจน **0/9 (0%)** ≪ MVP 60% · ใบที่รอผู้ใช้ยืนยัน 2/7. ส่วนที่เป็น BUG-010 โดยตรง (precedence "จ่ายบิล" → `bills`, keyword `จ่ายบิล` confidence Medium): **r03** ถุงเงิน (ก๋วยเตี๋ยวเรือ…) → `bills` (ควร `food`) · **r10** ถุงเงิน เติมบุญ (วัด…) บริจาค → `bills` (ควร `other`) · **r06** TrueMoney Shop (นัวสะเด็ด) → `bills` (เสนอ `food`, รอยืนยัน) · **r09** SCB มณี SHOP (…) → `bills` (เสนอ `other`, รอยืนยัน) = K PLUS "จ่ายบิล" **4/4 ใบเป็น `bills` ทั้งหมด**. คำอาหารไทยที่ขาด (อยู่ใน scope OMX-050a): "ก๋วยเตี๋ยว/ก๋วยเตียว" (r03, OCR หาย ๋ บน เตี๋ยว), "ลูกชิ้นปลา" (r15 OCR "ลูกช์แปลา" → ต้อง fuzzy), "นัว/ร้าน…" (r06) · ส่วนที่ **ไม่ใช่** precedence/fuzzy → แยกเป็น BUG-014
- **Evidence (redacted, r03 K PLUS):**
  ```
  @๑  จ่ายบิลสําเร็จ                     1<
  ...
  ๐9 ถุงเงิน (ก๋วยเตียวเรือธิดาสมุทร) |
  1441495817509208685            ว     น
  MISSPRANEEWANSUKDEE    ด  ล ใน
  ```
  → `category = bills`, `categoryResult = { field: 'text', keyword: 'จ่ายบิล', confidence: 'medium' }`

## BUG-011 — Wrong (non-empty) amount when junk follows the amount label or "บาท" is misread / on its own line
- **Severity:** **High** — ยอดเงินผิดแต่ field **ไม่ว่าง** ผู้ใช้อาจไม่สังเกตแล้วกด Save → ยอดรวม Dashboard ผิด (แย่กว่า null ที่บังคับให้กรอก; grooming §2.3 "ยอดรวมผิด" = High) · r04 ได้ `source: 'label'` → **ไม่มี highlight `amountFallback`** (มีแค่ badge Low จาก type) · **Story:** OMX-007 AC1/AC3 · **Found by:** OMX-042 Layer C (n = 16) — TC-163 · **Status:** Open → PO (ticket)
- **Steps:** `parseSlip(text, '2026-11-23')` กับ `tests/fixtures/real-slips/redacted/r04.txt` และ `r05.txt` (หรือ `npx vitest run src/domain/slip/realSlips.test.ts`)
- **Expected:** r04 = 1,200.00 (`120000`) · r05 = 200.00 (`20000`)
- **Actual:** r04 = **1.00** (`100`) · r05 = **1.00** (`100`) — 2/9 ใบของ make (12.5% ของทั้งหมด)
- **Root cause (QA analysis):**
  - **r04:** label `จำนวน` อยู่บรรทัดเดียว → `valueNear()` ใช้บรรทัดถัดไป = ขยะจากรูปการ์ตูน `[ต1ขะ5ต]` → token แรก `1` (ข้างหน้าเป็นอักษรไทยจึงไม่ถูกตัด) = 1.00 · ยอดจริงอยู่บรรทัดถัดไปอีก `1,200.00 vn` โดย "บาท" ถูก OCR เป็น `vn`
  - **r05:** บรรทัดถัดจาก label ไม่มีตัวเลข → ไป fallback; ยอดจริง `200.00` อยู่บรรทัดหนึ่ง และ `บาท` ตกไปบรรทัดถัดไปพร้อม junk `๑` (→ `1` หลัง normalize เลขไทย) → fallback ชอบ token ที่ตามด้วย "บาท" (`1 บาท`) มากกว่า token 2 ตำแหน่งทศนิยม (`200.00`) · r11/r15 มี pattern `๑ บาท` เหมือนกันแต่รอดเพราะยอดอยู่บรรทัดถัดจาก label พอดี
- **Evidence (redacted):**
  ```
  r04:                          r05:
  จํานวน                         จํานวน
  [ต1ขะ5ต]                       [w]e [ต]
  1,200.00 vn                    200.00                                 = i
  STE                            ๑        บาท
  ```
- **Suggestion (Dev):** (1) ใน `valueNear()` ให้ค้นหาได้ ≤ 2–3 บรรทัดหลัง label และ **ข้ามบรรทัดที่ไม่มี token แบบเงิน** (ไม่มีทศนิยม 2 ตำแหน่ง/ไม่มี currency) แทนที่จะรับ token แรก · (2) ให้ token ที่มีทศนิยม 2 ตำแหน่ง ชนะเลขจำนวนเต็มหลักเดียวที่ติดขยะ · (3) ยอมรับ OCR variant ของ "บาท": `vn`, `um`, `vm`, `unm` เป็น currency · (4) junk เลขหลักเดียวก่อน "บาท" ที่อยู่ต้นบรรทัด (`๑ บาท`) ไม่ควรเป็น candidate ถ้าบรรทัดก่อนหน้ามี token 2 ตำแหน่ง · ถ้ามีหลาย candidate ขัดกัน → ตั้ง `amountFallback` ให้ Review highlight (ไม่เดาเงียบ)
- **Regression:** `realSlips.test.ts` (ratchet `BASELINE.amount = 13`, `amountWrong = 2` → Dev ยกเป็น 15 / 0) · ควรเพิ่ม Layer A fixture `real-redacted-r04/r05` ใน `qaGolden.ts` เมื่อแก้ · guard: Layer A `qa-balance-and-fee-excluded`, Layer B 27/27

## BUG-012 — Amount split across lines by OCR → amount empty
- **Severity:** Low (field ว่าง + "ไม่พบยอดเงินในสลิป" บังคับกรอกเอง เหมือน BUG-007) · **Story:** OMX-007 · **Found by:** OMX-042 (r14, make) · **Status:** Open → PO
- **Expected:** 321.00 · **Actual:** `amountSatang = null` (`noAmount`) — OCR อ่านตัวเลขใหญ่ "321.00" เป็น 2 บรรทัด `21` / `3     .00 บาท` (เลข 3 หลุดไปบรรทัดล่าง, ช่องว่างก่อนจุด)
- **Evidence (redacted):**
  ```
  จํานวน                                                    .
  [=]? rid [=]
  21                                               Hd,
  3     .00 บาท                         oh Pity
  ```
- **Suggestion:** ไม่ต้องเดา (การต่อ "21"+"3" เสี่ยงยอดผิด → ขัด BUG-011) · ทางเลือกที่ปลอดภัยกว่า: OCR ซ้ำเฉพาะ crop บริเวณ label "จำนวน" ด้วย PSM 7 (single line) หรือขยายภาพ ×2 — เป็นงาน Dev spike · ระหว่างนี้ = known limitation

## BUG-013 — OCR month "พ.ย." read as Latin "w.g." → date falls back to today
- **Severity:** Medium (มี hint "ไม่พบวันที่" + highlight ให้แก้ได้; แต่ถ้าสลิปข้ามเดือน รายการจะเข้าเดือนผิดถ้าผู้ใช้ไม่แก้ — แบบเดียวกับ BUG-001) · **Story:** OMX-008 AC1/AC8 · **Found by:** OMX-042 — **3/16** (r08, r14, r15 — make ทั้งหมด = 3/9 ของ make) · **Status:** Open → PO
- **Steps:** parse `redacted/r08.txt` (`16 w.g. 2569 17:10`), `r14.txt` (`03 w.g. 2569 23:04`), `r15.txt` (`03 w.g. 2569 19:03`)
- **Expected:** 2026-11-16 / 2026-11-03 / 2026-11-03 · **Actual:** `flags.noDate = true` → date = today (2026-11-23) · เวลายังอ่านได้ถูก (16/16)
- **Root cause:** Tesseract `tha+eng` เลือก model อังกฤษให้คำย่อเดือนบนพื้นหลังสีอ่อนของ make → "พ.ย." กลายเป็น `w.g.` (พ→w, ย→g) · `slipDate.ts` รองรับเฉพาะ variant ไทย (`พุย.`, `พ.ุย.` จาก BUG-001)
- **Suggestion (Dev):** เพิ่ม Latin look-alike map ของเดือนย่อ **เฉพาะเมื่อ pattern ครบ** `dd <month> (25xx|xx) hh:mm` (ตอนนี้พบจริงเฉพาะ `w.g.` → พ.ย.; เก็บ variant ของเดือนอื่นเพิ่มเมื่อมี fixture จริง ไม่เดา) และ year เป็น พ.ศ. ที่สมเหตุสมผล เพื่อกัน false positive · Layer A fixture จาก `redacted/r08.txt`

## BUG-014 — Category rule/keyword gaps on real merchants (outside OMX-050a/b scope)
- **Severity:** Medium (ผู้ใช้แก้หมวดเองบน Review ได้; ผลรวมของ category accuracy < 60% ติดตามที่ BUG-010 High) · **Story:** OMX-010 · **Found by:** OMX-042 · **Status:** Open → PO
- **Cases (ใบที่หมวดชัดเจน, ไม่รวม BUG-010 precedence):**
  | Slip | Expected | Actual | สาเหตุ |
  |---|---|---|---|
  | r05, r16 (make / K PLUS) เติมเงิน Rabbit — "บริษัท บางกอก สมาร์ทการ์ด ซิสเทม จำกัด" | `transport` | `other` | ไม่มี keyword Rabbit / บางกอก สมาร์ทการ์ด (OCR "ซิสแทม", "ซัส / เทม") |
  | r01 (make, PromptPay → นาย…), r02 (K PLUS → น.ส. …) | `transfer` | `other` | rule "โอนให้บุคคล" ดูแค่ `payee` ซึ่งว่าง (BUG-009) แม้ข้อความมีคำนำหน้า นาย/น.ส. → **แก้ได้เมื่อ OMX-049 เสร็จ** (ไม่ต้องทำ rule แยก) |
  | r08 (make) โอนเข้าบัญชีตัวเองอีกธนาคาร — ชื่อผู้รับไม่มีคำนำหน้า และ = ชื่อผู้โอน | `transfer` | `other` | ไม่มี rule "ผู้รับ = ผู้โอน / โอนเงินสำเร็จไปบุคคลไม่มีคำนำหน้า" → ต้องมี payee (BUG-009) + guard sender-equality (OMX-049 AC4 ห้ามคืนชื่อผู้โอนเป็น payee → ต้องตัดสินว่าจะ map เป็น `transfer` อย่างไร) |
  | r12 (make) AMELIA HOME, memo "ค่ากางเกง" | `shopping` | `other` | memo ไม่ถูกอ่าน (BUG-015) + ไม่มี keyword เสื้อผ้า ("กางเกง", "เสื้อ") ใน memo tier |
  | r15 (make) จิตรลูกชิ้นปลาเยาวราช | `food` | `other` | คำอาหาร (อยู่ใน 050a — นับที่ BUG-010) |
- **Pending (รอผู้ใช้ยืนยันก่อนจะนับเป็น bug):** r04 ล้างแอร์ → `housing`? (ได้ `other`) · r13 เติมเงิน G-Wallet → `transfer`? (ได้ `other`) · r14 วิสาหกิจชุมชนท่องเที่ยว → `entertainment`? (ได้ `other`)
- **Suggestion:** เพิ่ม keyword `transport`: "Rabbit", "บางกอก สมาร์ทการ์ด", "BTS", "MRT" (fuzzy ตามแนว 050b) · memo tier รองรับ "ค่า<สินค้า>" สำหรับเสื้อผ้า · rule transfer สำหรับ "โอนเงินสำเร็จ" + payee เป็นบุคคล/ชื่อเจ้าของบัญชี หลัง OMX-049 · ระวัง false positive ตาม risk R-B (`grooming/sprint-2-qa.md` §3)

## BUG-015 — Secondary fields on real slips: memo, bank, type confidence
- **Severity:** Low (ไม่กระทบยอด/วันที่; กระทบ category ทางอ้อม และทำให้ badge "ไม่แน่ใจ" ขึ้นบ่อย) · **Story:** OMX-009 (memo/bank), OMX-006 AC (confidence) · **Found by:** OMX-042 · **Status:** Partially fixed in PR #3 — (a) แก้แล้ว `857f356` (memo 4/4, ขยะ 0/5, TC-189) · (b)(c)(d) Open → OMX-056
- **(a) memo บน make ไม่ถูกอ่าน:** make แสดง memo ในกล่องท้ายสลิป **ไม่มี label** → r04 "ล้างแอร์", r08 "เดือนตุลา", r12 "ค่ากางเกง", r14 "โกรกอีดก" → `note = null` (0/4)
- **(b) disclaimer ถูกอ่านเป็น memo:** r10 (K PLUS บริจาค) `note = "ธนาคารได้รับข้อมูลการบริจาคของคุณ เพื่อการใช้สิทธิลด"` จากบรรทัด `หมายเหตุ: …` ที่เป็นข้อความของธนาคาร (ไม่ใช่ memo ผู้ใช้)
- **(c) bank:** make = `null` 6/9 (ได้ `kplus` เฉพาะใบที่ OCR อ่าน "by KBank" ได้) · Krungthai r13 = `null` (OCR "กรงไทย")
- **(d) type confidence Low 5/16** (r04, r05, r12, r13, r15) → `flags.lowType` = แสดง "ไม่แน่ใจว่าเป็นรายรับหรือรายจ่าย" ทั้งที่ type ถูก 16/16 — สาเหตุ: "ชําระเจิน" (known noise), "เติมเงินสําเร็จ"/"เติมเงินสําเร็อ" ไม่อยู่ใน rule แบบ strong
- **Evidence (redacted, r12 make):** `ค่าธรรมเนียม … 0.00 บาท` → `เลขที่รายการ: <เลขอ้างอิง>` → `รหัสร้านคํา: <รหัสร้าน>` → `ณ๑` → `<memo>`
- **Suggestion:** memo make = บรรทัดสุดท้ายหลัง "รหัสธุรกรรม/เลขที่รายการ" ที่เป็นข้อความไทยล้วน (ตัด junk โลโก้ `ก  A`) · ตัด `หมายเหตุ: ธนาคาร…` ออกจาก memo · bank: "make" / "by KBank" → `kplus`, "กรงไทย" → `ktb` · "เติมเงินสำเร็จ" → expense rule strong

## BUG-016 — Review card at 320px: close button overlaps the type label
- **Severity:** Low (cosmetic; ปุ่มยังกดได้ ข้อความยังอ่านได้บางส่วน) · **Story:** OMX-012a / OMX-025 · **Found by:** QA ad-hoc 320px (TC-174, PR #3 verification) · **Status:** ~~Open~~ → **Closed 2026-12-14** (Dev `b562566`: `.summary > .expandBtn { flex: none }`; QA re-test TC-185 Pass — ผลข้างเคียงแยกเป็น BUG-019)
- **Steps:** viewport 320×700, TH, fake OCR 2 ใบ → Review → ดูหัวการ์ด
- **Actual:** ปุ่ม X มุมขวาบนของการ์ดวางทับคำว่า "รายจ่าย" ที่อยู่ข้าง "−100.00" · ชื่อหมวดในหัวการ์ดถูกตัด ("ค่าบิลและสาธารเ…") ซึ่งยอมรับได้
- **Expected:** ปุ่มกับข้อความไม่ทับกันที่ 320px (OMX-025 AC1 ดู overflow แนวนอนเท่านั้น จึงไม่จับเคสนี้ — `scrollWidth` = 320)
- **Note:** ไม่ได้เทียบกับ `main` — น่าจะมีอยู่ก่อน PR #3 (PR นี้เพิ่มเฉพาะบรรทัด payee ใต้วันที่ ไม่ได้แก้หัวการ์ด) · หลักฐาน: screenshot local `/tmp/qa/d1d2-th.png` (ไม่ commit)

## BUG-017 — Mall name "Siam Paragon" forces `shopping` with High confidence
- **Severity:** ~~Medium~~ → **Low (2026-12-15)** *(เดิม Medium: หมวดผิด**แบบไม่ highlight** — confidence High ⇒ การ์ดไม่ถูกนับเป็น "ควรตรวจ"; หลัง `857f356` เป็น Medium + highlight แล้ว เหลือแค่หมวดไม่ตรงแบบที่ผู้ใช้เห็นและแก้ได้ เทียบเท่า BUG-018)* · **Story:** OMX-010 (rule Sprint 1) / bundle gate 050a AC10c · **Found by:** QA 2026-12-14 หลังผู้ใช้ยืนยันหมวด (FB-015) · **Status:** Partially fixed in PR #3 (`857f356`, verified locally + CI 2026-12-15: r11 → `shopping` Medium, `broad: true`, highlight — TC-190) · Open (Low) → OMX-035 S3
- **Fixture:** `tests/fixtures/real-slips/redacted/r11.txt` (make, payee "KSHER_SIAM PARAGON ONLINE", 30.00 บาท) · `qaGolden` `real-redacted-r11` (knownBug)
- **Actual:** `categoryResult = { category: 'shopping', confidence: 'high', field: 'payee', keyword: 'Siam Paragon' }` · **Expected (ผู้ใช้):** `other`
- **Root cause:** keyword ชื่อห้าง (`Siam Paragon` ใน `shopping`) ถือเป็น merchant แบบ strong แต่ห้างมีทั้งร้านอาหาร ที่จอดรถ ฯลฯ — ยอด 30 บาทจาก gateway "KSHER … ONLINE" ไม่ใช่การช้อปปิ้ง
- **Suggestion:** ชื่อห้าง/ศูนย์การค้า → tier "venue" ที่ให้ **Medium** (highlight D2) แทน High หรือให้แพ้ keyword ร้านที่เจาะจงกว่า · เพิ่ม negative fixture

## BUG-018 — User-confirmed categories with no rule (r04, r06, r09)
- **Severity:** Low (parser ให้ `other` แบบ Low/Medium → Review highlight ให้แก้ ไม่ใช่ผิดแบบเงียบ) · **Story:** OMX-010 · **Found by:** QA 2026-12-14 (FB-015) · **Status:** Partially fixed in PR #3 (r04 → housing ด้วยคำบริการทั่วไป + memo make) · r06/r09 Open → OMX-035 (S3)
- **Cases:** r04 "ฮิปโป เซอร์วิส เซ็นเตอร์" (ล้างแอร์) → ผู้ใช้ `housing` · r06 "TrueMoney Shop (นัวสะเด็ด)" → `food` · r09 "SCB มณี SHOP (โจนมุมตึก)" → `food` · ได้ `other` ทั้ง 3
- **Note:** ชื่อร้านไม่มีคำบอกประเภท — การเพิ่ม keyword ชื่อร้านเฉพาะ = overfit · ทางที่ยั่งยืนกว่า: จำหมวดที่ผู้ใช้แก้ต่อ payee (merchant memory) หรือคำทั่วไป เช่น "แอร์/ล้างแอร์/ซ่อม" → housing · PO ตัดสิน scope (S3)

## BUG-019 — Review card: type word truncated to nothing at 320px
- **Severity:** Low (ประเภทยังสื่อด้วยเครื่องหมาย "−" สีแดง + ไอคอนลูกศร และ toggle ประเภทในการ์ดที่ขยาย; ข้อความยังอยู่ใน DOM ให้ screen reader) · **Story:** OMX-012a / OMX-025 (WCAG 1.4.10 Reflow — ข้อมูลที่มองเห็นหายที่ 320px) · **Found by:** QA re-test BUG-016 (2026-12-14) · **Status:** ~~Open~~ → **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (OMX-061 `0b59c68`; QA 2026-12-16: `.typeWord` ขึ้นบรรทัดใต้ยอด กว้างเต็มคำที่ 320/360/375 TH/EN ทั้งรายจ่าย/รายรับ, ยอด 1,234,567.89 ตัดหลัง comma ที่ 320px, BUG-016 ไม่กลับมา — `reflow.spec.ts` 12 เคส + ภาพ 320/390/1280 light/dark)
- **Measured:** `.typeWord` กว้าง **0px** (scrollWidth 46) ที่ 320px TH ทั้งยอด 100.00 และ 1,234,567.89 · EN 320px ยอด 100.00 เหลือ 9px · ที่ 360/375px ยอด 7 หลัก = 0px
- **Suggestion:** ให้คำบอกประเภทขึ้นบรรทัดใหม่ใต้ยอด (wrap) แทน ellipsis หรือย่อเป็น badge สั้น

## BUG-020 — GitHub Actions on deprecated Node.js 20
- **Severity:** Low (tech debt — ยังไม่กระทบผล; runner บังคับรันบน Node 24 และขึ้น annotation) · **Story:** OMX-028 / OMX-048 / OMX-031 · **Found by:** QA review post-deploy run `49238028553` + deploy run `49237386459` + CI `49582728678` (2026-12-15) · **Status:** ~~Open~~ → **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (OMX-064 `4341ee2`; CI run `49699995586` ทุก job ✓, annotations ของ 5 job มีแค่ Playwright summary — **ไม่มี Node 20** · `deploy.yml` (configure-pages v6 / upload-pages-artifact v5 / deploy-pages v5) และ `post-deploy.yml` รันเฉพาะ `main` → ต้องดู annotation อีกครั้งหลัง merge)
- **Evidence:** annotation "Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24" — `actions/checkout@11d5960…`, `actions/setup-node@49933ea…`, `actions/upload-artifact@ea165f8…` (`post-deploy.yml`) · `actions/checkout@v4`, `actions/setup-node@v4`, `actions/upload-artifact@v4`, `gitleaks/gitleaks-action@v2` (`ci.yml`, `deploy.yml`)
- **Risk:** เมื่อ GitHub เลิกรองรับ Node 20 บน runner ทั้งหมด action รุ่นนี้อาจหยุดทำงาน → CI/deploy แดง
- **Suggestion:** อัปเดตเป็นรุ่นที่ target Node 24 แล้ว pin SHA ทุกไฟล์ (รวม `deploy.yml` ที่ยังใช้ tag) · ตรวจ SHA กับ tag ด้วย `git ls-remote` แบบเดียวกับ §11.6

## BUG-021 — Local `npm run e2e` fails: `live` project runs against `vite preview`
- **Severity:** Low (test infra — ไม่กระทบผู้ใช้หรือ CI) · **Story:** OMX-048 · **Found by:** QA local e2e 2026-12-15 (TC-191) · **Status:** ~~Open~~ → **Fixed in `feat/s3-dev-061-064`, verified locally + CI — รอ deploy** (OMX-064 `4341ee2`; `npx playwright test --list` ไม่มี `[live]` เมื่อไม่ตั้ง `E2E_BASE_URL`, มีเมื่อตั้ง · full local run 114 passed / 26 skipped — TC-191 Pass)
- **Steps:** `npm run build` → `PW_CHROMIUM_PATH=/usr/bin/google-chrome npx playwright test` (ทุก project, ไม่ตั้ง `E2E_BASE_URL`)
- **Actual:** `[live] live-har.spec.ts:164` `expect(downloadedAgain).toEqual([])` ล้ม 2 รอบติด — visit 2 ได้ `GET …/tesseract/worker.min.js` และ `…/tesseract-core-relaxedsimd-lstm.wasm.js` status 200, `fromCache: false` (`vite preview` ไม่ส่ง header cache แบบ GitHub Pages)
- **Expected:** project `live` ใช้กับ site ที่ deploy แล้ว — ข้ามเมื่อไม่มี `E2E_BASE_URL` หรือผ่านในเครื่อง (comment ใน `playwright.config.ts` บอกว่า "also runs locally")
- **Note:** CI (`ci.yml`) และ `post-deploy.yml` เลือก `--project` เอง จึงไม่เจอ · บน Pages ผ่าน (TC-188) · **Suggestion:** `testIgnore` project `live` เมื่อไม่มี `E2E_BASE_URL` หรือ skip เฉพาะ assertion visit 2 บน localhost

## BUG-022 — Home tiles: 7-digit amounts break in the middle of the number
- **Severity:** Low (cosmetic; ตัวเลขยังครบ แต่อ่านผิดได้ เช่น "−11,235,999.8" + "8" บรรทัดใหม่) · **Story:** OMX-061 (ผลข้างเคียง) / OMX-018 · **Found by:** QA visual check OMX-061 (2026-12-16, TC-197) · **Status:** ~~Open → Dev~~ → **Fixed in branch, verified (re-test `786d22e`)**
- **Steps:** seed รายรับ 4,620,000.00 + รายจ่ายรวม 11,235,999.88 (ข้อมูลสังเคราะห์) → Home ที่ขนาดตัวอักษรปกติ
- **Actual (วัดความสูงไทล์ `.tileValue`):** 7 หลัก (1,123,599.88) ตัด 2 บรรทัดที่ 320/360px · 8 หลักตัดที่ 320–390px · ตำแหน่งตัดเป็นตัวอักษรใดก็ได้ ("+4,620,000.⏎00", "−11,235,999⏎.88", "−11,235,999.8⏎8") · 6 หลักไม่ตัด · ≥ 412px ไม่ตัด
- **Before (`sprint-3`):** 1 บรรทัดเสมอ — ที่ 320px ตัวเลขล้นขอบไทล์ (ไม่ล้นจอ), ที่ 390px อยู่ในไทล์พอดี → ที่ 390px + 8 หลัก **แย่ลง**
- **Cause:** `dashboard.module.css` `.tiles .tileValue { white-space: normal }` + `overflow-wrap: anywhere` เดิม
- **Suggestion:** ให้ตัดได้เฉพาะหลัง comma (`<wbr>` แบบ `breakAfterCommas` ใน ReviewCard) หรือ `overflow-wrap: normal` + `font-size: clamp(…)` ในไทล์

## BUG-023 — Text 200% at 390px in English still scrolls horizontally
- **Severity:** ~~Medium~~ **Low** (re-test: เหลือ state เดียว) (UI ผิดบางขนาด/ภาษา, AC ไม่ครบ — OMX-061 AC2 "ทุกหน้า") · **Story:** OMX-061 AC2 / OMX-027 · **Found by:** QA visual + probe (2026-12-16, TC-194) · **Status:** ~~Open → Dev~~ → ~~Partially fixed → Reopened (Low)~~ → **Fixed in branch, verified** (`81c262b`, final QA 16 ธ.ค. ดึก)
- **Steps:** Pixel 7 emulation 390×844, root `font-size: 200%` (วิธีเดียวกับ `reflow.spec.ts`), ภาษา EN, ข้อมูลสังเคราะห์ → เปิดทุก route
- **Actual (`scrollWidth` / layout viewport):** `#/settings` **485px** (การ์ด Language — `langRow` + ปุ่ม TH/EN ไม่ wrap) · `#/add` หลังเลือก 1 รูป **417px** (TH 390 ✓) · `#/transactions` **392px** (ปุ่มภาษาในหัวหน้า + bottom nav) · bottom nav item "Settings" right = 393px ทุกหน้า, ป้าย "Home/Transactions/Add/Settings" ชิดกันจนติด · หัวข้อ "Transactions" ถูกตัด
- **Expected:** ≤ 390px ทุกหน้าเหมือน TH (TH ผ่านครบ 5 route + Review)
- **Note:** `reflow.spec.ts` AC2 รันเฉพาะ TH → ควรเพิ่ม EN · ก่อนแก้ (`sprint-3`) EN แย่กว่านี้มาก (Home 586, Add 601) — 061 ปรับดีขึ้นแล้วแต่ยังไม่ครบ

## BUG-024 — `actions:check` silently skips some `uses:` forms
- **Severity:** Low (CI guard — ต้องมีคน review พลาดด้วยจึงหลุด) · **Story:** OMX-064 AC1 · **Found by:** QA code review + negative test (2026-12-16, TC-199) · **Status:** ~~Open → Dev (backlog)~~ → **Fixed in branch, verified (re-test `786d22e`)**
- **Tested (แก้ `ci.yml` ชั่วคราวแล้ว revert):** `@v4`, `@v7` → fail ✓ · SHA v4.4.0 + `# v4.4.0` → fail "targets Node 20" ✓ · `"…@v4"` (quoted) → fail ✓ · CRLF → fail ✓ · action ไม่รู้จัก → fail ✓ · **`uses: actions/checkout@v4 # pin later` → ผ่าน (นับ 25 แทน 26)** · **`- { uses: actions/checkout@v4 }` → ผ่าน** · SHA เก่า (v4) + comment โกหก `# v7.0.1` → ผ่าน (ตั้งใจ — script ระบุว่าตรวจแค่ format)
- **Cause:** regex `USES` บังคับให้ comment เป็นคำเดียวถึงท้ายบรรทัด และไม่รองรับ flow mapping — บรรทัดที่ไม่ match ถูกข้ามแทนที่จะ error
- **Suggestion:** match `uses:` ทุกบรรทัดก่อน (เช่น `/\buses:\s*["']?([^\s"'#}]+)/`) แล้วค่อยแยก comment · บรรทัดที่มี `uses:` แต่ parse ไม่ได้ให้ error · (option) ใน CI ตรวจ SHA ↔ tag ด้วย `git ls-remote`

## BUG-025 — Flaky e2e: edit amount becomes "801,000.00" (OMX-013/016)
- **Severity:** Low (test infra) · **Story:** OMX-013 / OMX-016 · **Found by:** QA full local e2e (2026-12-16) · **Status:** ~~Open → Dev/QA~~ → **Fixed in branch, verified (re-test `786d22e`)**
- **Actual:** `[mobile] app.spec.ts:96` — หลัง `fill('80')` ในฟอร์มแก้ไขรายการ 1,000.00 แถวแสดง "−801,000.00" (คาด "−80.00") · เกิด 1 ใน 2 full run (`npx playwright test` ทุก project, workers ขนานกัน) · รันเดี่ยว `--repeat-each=8` ผ่าน 16/16 · CI run `49699995586` ผ่าน (มี `retries: 1` ใน CI)
- **Suspect:** ค่าเริ่มต้นของฟอร์มแก้ไขถูกเติมหลัง `fill` (race ตอน hydrate draft) → ค่าเดิมถูกต่อท้าย · ไม่เกี่ยวกับ diff ของ 061 โดยตรง (ฟอร์มเปลี่ยนแค่ห่อ `ActionFooter`) แต่ควรยืนยัน
- **Suggestion:** ใน test รอ `toHaveValue('1,000.00'|'1000')` ก่อน `fill` · ถ้าเป็น race จริงในแอป (ผู้ใช้พิมพ์เร็วก่อนฟอร์มพร้อม) → เปิดเป็น product bug

## BUG-026 — Focusing and leaving the amount field confirms the amount (OMX-060a)
- **Severity:** High (ทำให้ข้อมูลผิดแบบเงียบ — ทำลายจุดประสงค์ของ 060a/FB-017 โดยตรง) · **Story:** OMX-060a AC2/AC3 · **Found by:** QA keyboard exploratory (2026-12-16, TC-205) · **Status:** ~~Open → Dev (block 060a)~~ → **Fixed in branch, verified (re-test `786d22e`)**
- **Steps (ข้อมูลสังเคราะห์ FB-017, fake OCR):** อัป 4 สลิป → ตรวจรายการ → ใบ 1 (อ่านได้ 13.00, High) กด "แก้ยอด — รายการ 1" (focus เข้าช่องยอด) → กด **Tab** โดยไม่พิมพ์ → "บันทึกที่ยืนยันแล้ว (1/4)"
- **Actual:** กล่องเปลี่ยนเป็น "ยืนยันยอดแล้ว · **ยอดที่แก้แล้ว** 13.00", `aria-pressed=true`, ติ๊ก → บันทึกได้ → Home รายจ่าย −258.00 (= seed 245 + **13.00 ที่ผิด**) · ทางอื่นที่เกิดเหมือนกัน: (ก) มือถือ 390 แตะช่องยอดของการ์ดที่เปิดอยู่ (การ์ดแรกที่ต้องตรวจเปิดเอง) แล้วแตะที่อื่น · (ข) ผู้ใช้คีย์บอร์ด/screen reader ที่ Tab ผ่านฟอร์มของการ์ดที่ขยายอยู่ → ใบนั้นถูกยืนยันทั้งที่แค่ผ่าน
- **Expected:** ยืนยันเฉพาะเมื่อกด "ยอดตรง" หรือ**ค่ายอดเปลี่ยนจริง**
- **Cause:** `FormControls.tsx` `AmountInput` onBlur → `onChange(formatted)` ทุกครั้งที่ค่าเป็นตัวเลข (แม้ค่าเดิม "13.00" → "13.00") · `queueStore.updateDraft` ถือว่า `'amount' in patch` = ยืนยัน
- **Suggestion:** ใน `updateDraft` ยืนยันเมื่อ `parseMoneyInput(new).satang !== parseMoneyInput(old).satang` (หรือ AmountInput เรียก onChange ตอน blur เฉพาะเมื่อ formatted ≠ value) · ป้าย "ยอดที่แก้แล้ว" ใช้เงื่อนไขเดียวกัน · เพิ่ม unit test (store: patch amount เท่าเดิม → ไม่ confirm) + e2e (แก้ยอด → Tab → ปุ่ม (0/n))

## BUG-027 — Text 200%: confirm buttons overflow the confirm box and are clipped
- **Severity:** Medium (เนื้อหา/ปุ่มถูกตัด — WCAG 1.4.4/1.4.10) · **Story:** OMX-060a (+ OMX-061 AC2) · **Found by:** QA visual + bounding box (2026-12-16, TC-215) · **Status:** ~~Open → Dev~~ → **Fixed in branch, verified (re-test `786d22e`)**
- **Steps:** Pixel 7 390×860 (และ 320), root `font-size: 200%` แบบ `reflow.spec.ts`, 4 สลิปสังเคราะห์ (รวม 1,200,000.00)
- **Actual (390, light/dark):** กล่องยืนยัน right = 334 แต่ปุ่ม right = **350** (การ์ดที่ยืนยันแล้ว) / **384** (ใบ 1,200,000.00) > ขอบการ์ด 358 → ปุ่ม "ยอดตรง"/"แก้ยอด" และข้อความคำถาม "…ดูยอด" ถูกตัดขวา (card `scrollWidth` 348 > `clientWidth` 322) · 320px: ทุกการ์ดล้น (scrollWidth 265–348 > 252) · หน้าไม่มี h-scroll จึงผ่าน RF AC2
- **Cause:** `.verifyActions > button { flex: 1 1 8rem }` (8rem = 256px ที่ 200%) + ปุ่ม min-content กว้างกว่ากล่อง
- **Suggestion:** `flex: 1 1 min(8rem, 100%)` / `min-width: 0` + ให้ข้อความปุ่ม wrap · เพิ่ม assertion "ปุ่มอยู่ในกล่อง" ใน `review-confirm.spec.ts` ที่ 200%

## BUG-028 — Cleared/invalid amount shows "Amount confirmed"
- **Severity:** Low (บันทึกยังถูก validation กัน แต่ข้อความขัดกัน) · **Story:** OMX-060a AC3 · **Found by:** QA exploratory (2026-12-16, TC-208) · **Status:** ~~Open → Dev~~ → **Fixed in branch, verified (re-test `786d22e`)**
- **Steps:** ใบ 1.00 กด "แก้ยอด" → ลบยอดจนว่าง
- **Actual:** กล่อง "ยืนยันยอดแล้ว ✓ · ยอดที่แก้แล้ว — บาท" + ปุ่ม "กรอกยอด", footer "ยืนยันยอดแล้ว 3 จาก 5 ใบ" · ปุ่มบันทึก aria-disabled (needsFixing) ✓
- **Expected:** ยอดว่าง/ไม่ถูกต้อง = ยังไม่ยืนยัน (คำถาม "อ่านยอดไม่ได้ … กด “กรอกยอด”" และไม่นับ)
- **Suggestion:** `confirmed = item.amountConfirmed && money.ok` ทั้งใน card และตัวนับ (หรือ store ตั้ง `amountConfirmed` เฉพาะเมื่อ parse ได้)

## BUG-029 — "Ticked" vs "confirmed" is easy to misread (UX proposal)
- **Severity:** Low (UX — ไม่ทำให้ข้อมูลผิด: ใบที่ไม่ยืนยันไม่ถูกบันทึก) · **Story:** OMX-060a AC2 · **Found by:** QA exploratory (2026-12-16, TC-203/207) · **Status:** ~~Open → PO/Designer (ข้อเสนอ, ตัดสินพร้อม 060b)~~ → **Fixed in branch, verified (re-test `786d22e`)**
- **Observed:** (1) ใบ High (13.00, 1.00, 1.00, 1,200,000.00) **ติ๊กไว้แต่ยังไม่ยืนยัน** — checkbox บอก "เลือก" แต่จะไม่ถูกบันทึก; footer บอกแค่ข้อความรวม "ใบที่ยังไม่ยืนยันยอดจะไม่ถูกบันทึก" · หลัง "เลือกทั้งหมด": ติ๊ก 3/3, ปุ่ม "(0/3)" + "ยืนยันยอดอย่างน้อย 1 ใบก่อนบันทึก" (ชัดพอ) · (2) ใบซ้ำที่กด "ยอดตรง" → ไม่ติ๊ก (ถูกตาม OMX-011) แต่ footer "ยืนยันยอดแล้ว 1 จาก 5 ใบ" ขณะที่ปุ่ม "(0/5)" — ผู้ใช้ไม่รู้ว่าทำไมใบที่ยืนยันแล้วไม่ถูกบันทึก (ใบซ้ำมี badge อยู่แต่ footer ไม่บอก) · (3) ปุ่ม "ยอดตรง" ที่กดแล้วกลายเป็น outline (เบากว่าตอนยังไม่กด) และไม่มีคำบอกว่ากดซ้ำ = ยกเลิก
- **Proposal:** (ก) ปุ่มบันทึก/สรุปนับจากสิ่งเดียวกัน: "ยืนยันแล้ว x · ติ๊กแต่ยังไม่ยืนยัน y · ใบซ้ำไม่ได้เลือก z" (ตรงกับ 060b AC5 "ยืนยันแล้ว x · ข้าม y") · (ข) ใบที่ยังไม่ยืนยัน**ไม่ต้องติ๊กไว้ก่อน**เลย (ติ๊ก = ผลของการยืนยัน) — ลดสองสถานะเหลือหนึ่ง, tap ต่อสลิปยังเป็น 1 · (ค) ปุ่มที่กดแล้วแสดง "✓ ยอดตรงแล้ว" + aria-pressed (คงไว้)

## BUG-030 — Review footer covers most of the screen at 200% text and hides keyboard focus
- **Severity:** Medium (a11y/UI — WCAG 2.4.11 Focus Not Obscured (AA) + 1.4.10; ทำงานต่อได้ด้วยการเลื่อน) · **Story:** OMX-060a (+ OMX-061 AC2, OMX-063 AC2) · **Found by:** QA re-test (2026-12-16 ค่ำ, TC-225) · **Status:** ~~Open~~ → **Fixed in branch (mobile), verified** (`523cece`, final QA 16 ธ.ค. ดึก — TC-232/233) · desktop → BUG-033
- **Steps:** Review 5 สลิปสังเคราะห์ (ยังไม่ยืนยันเลย → มีบรรทัดเหตุผล) · Pixel-like viewport · root `font-size: 200%` แบบ `reflow.spec.ts` · กด Tab จาก h1 ไปเรื่อย ๆ
- **Actual (ความสูง footer / viewport):** 390×844 100% = 133–163px (16–19%) · 390×844 200% = 414–519px (**49–61%**) · 320×640 200% = **602px (94%)** — เห็นเนื้อหาแค่ 38px (ภาพ `focus-320x640-t200.png`: สรุป, คำอธิบาย, เหตุผล, "ไปใบที่ยังไม่ตรวจ", "บันทึก 0 รายการ" เต็มจอ) · EN สูงกว่า TH (+44–51px)
- **Focus ใต้ footer** (`scroll-padding-bottom: auto` → browser ไม่รู้ว่ามี footer ทับ): 390×844 100% 13/43 tab stops (เช่น หมวดหมู่, "ข้อความจาก OCR") · 390×844 200% 41/44 · 360×780 200% 41/44 · 320×568 100% 31/43
- **Note:** shell padding ล่างตาม footer แล้ว (`786d22e`) → ใบสุดท้ายเลื่อนพ้น footer ได้ ✓ · ปัญหา focus ที่ 100% น่าจะมีอยู่เดิมกับ `ActionFooter` (ฟอร์ม/Add) แต่ footer ใหม่สูงขึ้นจึงชัดขึ้น
- **Suggestion:** (Dev, เล็ก) ตั้ง `scroll-padding-bottom` ของ `html` = ความสูง footer (ใช้ค่าเดียวกับ padding ที่วัดแล้ว) → focus เลื่อนพ้น footer · (Designer) ที่ตัวอักษรใหญ่/จอเตี้ย: footer ไม่ fixed (`position: static` เมื่อ footer > ~35% ของ viewport หรือ `@media (max-height: …)`) หรือเหลือแค่สรุป + ปุ่มบันทึก — ย้ายคำอธิบาย/เหตุผลไปเป็นข้อความใต้ปุ่มเฉพาะตอนกดไม่ได้ และ "ไปใบที่ยังไม่ตรวจ" เป็นปุ่ม icon/ป้ายสั้น · เพิ่ม e2e: footer ≤ 40% viewport ที่ 390/200% และ focus ไม่อยู่ใต้ footer (`qa.spec.ts` BUG-030 `test.fail`)

## BUG-031 — "Skip for now" / "Check this one" drop keyboard focus to the page body
- **Severity:** Medium (a11y — WCAG 2.4.3 Focus Order; ผู้ใช้ screen reader/TalkBack หลุดตำแหน่งในการกระทำหลักใหม่) · **Story:** OMX-060a / OMX-027 · **Found by:** QA keyboard exploratory (TC-224) · **Status:** ~~Open~~ → **Fixed in branch, verified** (`c54ff40`, final QA 16 ธ.ค. ดึก)
- **Steps:** Review 3 สลิปสังเคราะห์ → focus "ข้ามไว้ก่อน — รายการ 1" → Enter · แล้ว focus "ตรวจใบนี้ — รายการ 1" → Enter
- **Actual:** `document.activeElement` = `<body>` ทั้งสองทาง (ปุ่มที่กดถูก unmount) · Tab ถัดไปของ Chrome ไปต่อที่ "ดูรูปสลิปขนาดใหญ่" (sequential focus starting point) จึงคีย์บอร์ดยังพอไปต่อได้ แต่ screen reader ไม่ประกาศอะไรนอกจากสรุปใน footer · เทียบ: "ยอดตรง"/"ยอดตรงแล้ว"/"บันทึกซ้ำ ยอดตรง" focus อยู่ที่ปุ่มเดิม ✓
- **Expected:** focus อยู่ในการ์ดเดิม — หลังข้าม → ปุ่ม "ตรวจใบนี้" (หรือกล่อง `-verify` ที่ `tabIndex=-1`) · หลัง "ตรวจใบนี้" → "ยอดตรง"
- **Suggestion:** ใน `ReviewCard` หลัง `setDecision(...'skipped'|'pending')` ย้าย focus ไปปุ่มใหม่ใน frame ถัดไป (แบบ `editAmount`) หรือคงปุ่มไว้ตำแหน่งเดิม (key เดียวกัน) · `qa.spec.ts` BUG-031 `test.fail` จะเริ่มล้มเมื่อแก้

## BUG-032 — Text 200%: the amount to verify breaks in the middle of the number
- **Severity:** Low (cosmetic แต่เป็นตัวเลขที่ผู้ใช้ต้องเทียบกับสลิป — "1,200,000.0" + "0" อ่านผิดได้) · **Story:** OMX-060a / OMX-061 (BUG-022 แบบเดียวกันในกล่องยืนยัน) · **Found by:** QA visual (TC-226) · **Status:** ~~Open~~ → **Fixed in branch, verified** (`11ebf0c`, final QA 16 ธ.ค. ดึก) · ขนาดที่ 320/200% → BUG-034
- **Actual:** 390px/200%: "1,200,⏎000.0⏎0 THB" (ภาพ `verify-1.2m-390-en-t200.png`) · 320px/200%: "1,⏎200⏎,⏎000⏎.00", "13.⏎00", "บ⏎าท" · ขนาดปกติ ✓ ("1,200,⏎000.00" ที่ 320)
- **Cause:** `review.module.css` `.verifyValue` ประกาศ `overflow-wrap: normal` (บรรทัด 335, BUG-027) แล้วประกาศ `overflow-wrap: anywhere` ซ้ำในบล็อกเดียวกัน (บรรทัด 342) → ตัวหลังชนะ · `.verifyCurrency` ไม่มี `white-space: nowrap`
- **Suggestion:** ลบ `overflow-wrap: anywhere` ตัวหลัง + `white-space: nowrap` ที่หน่วยเงิน · ถ้ากลุ่มเลข 3 หลักยังกว้างกว่ากล่องที่ 320/200% ให้ลด `font-size` ด้วย `clamp()` แทนการตัดกลางกลุ่ม · `qa.spec.ts` BUG-032 `test.fail`

## BUG-033 — Desktop: the sticky Review footer hides keyboard focus
- **Severity:** Medium (a11y — WCAG 2.4.11 Focus Not Obscured (AA); ผู้ใช้คีย์บอร์ดบน desktop มองไม่เห็นว่า focus อยู่ไหน — เลื่อนเองได้) · **Story:** OMX-060a / OMX-027 · **Found by:** QA final QA (2026-12-16 ดึก, TC-236) · **Status:** ~~Open~~ → **Fixed in branch, verified** (`49fe89a`, 2026-12-17 — TC-236/241)
- **Steps:** 1280×900, 100%, TH หรือ EN · Review 2–3 สลิปสังเคราะห์ · focus h1 → กด Tab ไปเรื่อย ๆ
- **Actual:** footer (สรุป + คำอธิบาย + เหตุผล + "ไปใบที่ยังไม่ตรวจ" + "บันทึก 0 รายการ") เป็น `position: sticky` top 737px (สูง ~163px = 18%) · `ActionFooter` ตั้ง `data-omx-footer="inline"` แล้วลบ `--omx-action-footer-h` → `scroll-padding-bottom` desktop = 8px · `onFocusIn` ทำงานเฉพาะ `fixed` → radio ประเภท, ปุ่มหมวดหมู่, "ดูรูปสลิปขนาดใหญ่", `<summary>` "ข้อความจาก OCR", "ทิ้ง" อยู่ใต้ footer ทั้งตัว (elementFromPoint = ปุ่มบันทึก/สรุป/เหตุผล) · ที่ 1280/200% ไม่เกิด (ลำดับ layout ต่างกัน) · Add/ฟอร์มที่ 1280 ไม่เกิด (footer เตี้ย)
- **Expected:** focus มองเห็นทุกครั้ง เหมือน mobile หลัง BUG-030
- **Suggestion:** ใน `ActionFooter` ให้ `inline` ที่เป็น sticky publish ความสูงด้วย (หรือ CSS `scroll-padding-bottom` ใน `@media (min-width: 1024px)` = ความสูง footer) และให้ `onFocusIn` ทำงานเมื่อ `position` เป็น `fixed` **หรือ** `sticky` · `qa.spec.ts` BUG-033 `test.fail` (desktop) จะล้มเมื่อแก้
- **Verification (2026-12-17, `3af5ff0`):** 1280×900/100% footer `sticky` 163px → `--omx-sticky-footer-h: 164px`, `scroll-padding-bottom` 172px · Tab 70 ครั้ง (25 control) ไม่มี control ใดทับ footer แม้บางส่วน (ภาพ: textarea "บันทึกช่วยจำ" focus อยู่เหนือ footer) · เทียบ `523cece` ด้วย harness เดียวกัน: 1280/100% ถูกบัง 20+ ครั้ง, 1280/200% ก็ถูกบัง (เดิมเข้าใจว่า 200% ไม่เกิด) → harness จับ bug ได้จริง · **1280/200%: footer static แล้ว** (305px > 30% ของ 900) ✓ · 390×844/100% fixed 164px ✓ · 390/200%, 320×640 × 100/200% static ✓ · `qa.spec`/`review-confirm.spec` BUG-033 ผ่านไม่มี `test.fail`

## BUG-034 — 320px / text 200%: the amount to verify is smaller than body text
- **Severity:** Low (UX/a11y — WCAG 1.4.4 Resize Text: ตัวเลขที่สำคัญที่สุดในกล่องเล็กลงเมื่อผู้ใช้ขยายตัวอักษร · ยังอ่านได้ (bold 20px) และเกิดเฉพาะจอกว้าง ≤ ~340px) · **Story:** OMX-060a / OMX-061 AC2 (ต่อจากการแก้ BUG-032) · **Found by:** QA final QA (TC-237) · **Status:** ~~Open~~ → **Fixed in branch, verified** (`3af5ff0`, 2026-12-17 — TC-237/241)
- **Steps:** 320×800, root `font-size: 200%`, TH/EN · Review สลิป 13.00 และ 1,200,000.00 · อ่าน computed font-size
- **Actual:** `.verifyValue` = `min(var(--omx-text-2xl), 20cqi)` → **20.4px** (กล่อง value กว้าง 102px) ขณะที่ป้าย "ยอดที่อ่านได้" / body = 32px และหน่วย "บาท" = 32px → ลำดับความสำคัญกลับหัว (ภาพ `/tmp/qa-final/s-320-th-verify.png` นอก repo) · ที่ 100% = 28px, 390/200% = 34.4px ✓
- **Expected:** ยอด ≥ ขนาด body เสมอ (ข้อเสนอเดิม BUG-032: ลดขนาดเฉพาะเมื่อจำเป็น แต่ไม่ต่ำกว่าข้อความรอบข้าง)
- **Suggestion:** (Designer) ที่จอแคบ + ตัวใหญ่ ให้ยอดเต็มความกว้างการ์ด (ป้าย "ยอดที่อ่านได้" อยู่บรรทัดบน, ลด padding ของกล่อง) แล้วใช้ `max(1rem, min(2xl, Ncqi))` · หน่วยเงิน ≤ ขนาดยอด (`font-size: min(var(--omx-text-md), 1em)` ใน `.verifyCurrency`) · `qa.spec.ts` BUG-034 `test.fail` (mobile)
- **Verification (2026-12-17, `3af5ff0`):** computed font-size ยอด / body / หน่วย — 320×640 100%: 28/16/16 · **320 200%: 32/32/32** ✓ · 390 100%: 28/16/16 · 390 200%: 44/32/32 · 1280 100%: 28/16/16 · 1280 200%: 56/32/32 → ยอด ≥ body และหน่วย ≤ ยอดทุกชุด · padding กล่อง (`.verify`/`.verifyAmount`) ที่ 390/200% และ 320/200% = **12px** ✓ (1280/200% = 24px ไม่เปลี่ยน) · ภาพ 320/200% ยอดอ่านง่าย ตัดหลัง comma (BUG-032 ไม่ถอย)

## BUG-035 — Desktop text 200%: "Add transaction" button in the sidebar is clipped
- **Severity:** Low (UI/a11y — WCAG 1.4.4: ป้ายปุ่มถูกตัดที่ตัวอักษร 200% · ปุ่มยังกดได้, accessible name ครบ, ไอคอน + บรรทัดล่างยังเห็น · desktop เป็น secondary) · **Story:** OMX-027 (app shell) / OMX-061 AC2 · **Found by:** Dev แจ้ง → QA ยืนยัน (2026-12-17, TC-242) · **Status:** Open → Dev
- **Steps:** 1280×900, root `font-size: 200%`, TH · หน้าใดก็ได้ (Home / Review) · ดูปุ่ม "+ เพิ่มรายการ" ใน sidebar
- **Actual:** HEAD `3af5ff0` และ `523cece`: ปุ่ม clientHeight 51px แต่ scrollHeight 70px — ข้อความ wrap 2 บรรทัด ("เพิ่ม" / "รายการ") ล้นขอบบน/ล่าง สีขาวบนพื้นขาว → "เพิ่ม" อ่านไม่ได้ · ที่ 150%/175% ปุ่มขยายสูงได้ (82/95px) ไม่ตัด · `main` (ก่อน Sprint 3): ปุ่ม `nowrap` → ตัดด้านขวา ("เพิ่มรายกาs") · **สาเหตุน่าจะเป็น** `.sideNav { height: 100dvh; display: flex; flex-direction: column }` ไม่มี `overflow-y: auto` → เมื่อเนื้อหา sidebar ที่ 200% สูงเกิน 900px ปุ่มถูก flex-shrink บีบต่ำกว่าความสูงข้อความ
- **ยืนยันว่าเกิดก่อน:** `git checkout 523cece -- src` / `origin/main -- src` + build + วัดค่าเดียวกัน → เกิดทั้งคู่ → **ไม่ได้มาจาก 49fe89a/3af5ff0** (การแก้ BUG-033/034 ไม่แตะ `AppShell`/`shell.module.css`)
- **Expected:** ป้ายปุ่มแสดงครบที่ 200%
- **Suggestion:** `.sideNav` ให้ `overflow-y: auto` (หรือ `min-height: 100dvh` แทน `height`) และ `flex-shrink: 0` ให้ปุ่ม/brand · ไม่ block merge (มีมาก่อน, ไม่ใช่ scope 060a)

## BUG-036 — Phone Review: the amount to verify is under the footer when a slip opens (OMX-060b)
- **Severity:** **High** (ยอดผิดแบบเงียบ — ทำลายจุดประสงค์ของ 060a/060b/FB-017 โดยตรง: ปุ่มหลัก 1 tap อยู่ในมือ แต่ตัวเลขที่จะถูกบันทึกไม่อยู่บนจอ) · **Story:** OMX-060b AC2 (+ 060a AC2) · **Found by:** QA exploratory (2026-12-30, TC-252) · **Status:** **Open → Dev/Designer — block 060b**
- **Steps (สลิปสังเคราะห์ + fake OCR, ไม่ใช้สลิปจริง):** Pixel-like 390×844, TH, light · อัป 5 สลิป (ภาพสลิปสังเคราะห์ `tests/fixtures/slips/images/b0x` ตัวเลขในภาพ เช่น 65.00 · fake OCR อ่านได้ 13.00 High) → "ตรวจรายการ" → ใบที่ 1 เปิดขึ้น (scroll บนสุด ตามที่ 060b ตั้งไว้)
- **Actual:** ภาพสลิปกว้างเต็มการ์ด สูง 353–466px (`.stepImage img { max-height: 55dvh }`) → กล่อง "ยอดที่อ่านได้" เริ่มที่ y ≈ 630–700 แต่ footer fixed เริ่มที่ y = 733 → ตัวเลข **13.00 ถูก footer บังทั้งหมดหรือบางส่วน** ขณะที่ปุ่ม "ยอดตรง ไปใบถัดไป" อยู่ใต้นิ้วโป้ง (ภาพ `/tmp/qa-s3b/step-390-light-slip1.png`: เห็นยอด 65.00 ในรูป, ยอดที่จะบันทึก 13.00 ถูกตัดครึ่ง) · วัดเปอร์เซ็นต์ที่ตัวเลขยอดมองเห็นเมื่อเปิดแต่ละใบ (5 ใบ, ภาพสัดส่วน 1.07–1.41 ≈ สลิปจริง r01–r16 ที่ 0.98–1.39):

  | Viewport | 100% | 200% |
  |---|---|---|
  | 320×568 / 320×640 | 0/5 ใบ | 0/5 |
  | 360×780 | 1/5 (79%) | 0/5 |
  | 390×844 | 2/5 (100%, 87%) | 0/5 |
  | 412×915 | 2/5 | 0/5 |
  | 768×1024 | 5/5 | 0/5 |

  ใบถัดไปหลังกด "ยอดตรง ไปใบถัดไป" ก็เริ่มที่บนสุดเหมือนกัน → ผู้ใช้ที่ทำตาม flow "ดูรูป → กดยอดตรง" ยืนยัน 13.00 ได้โดยไม่เคยเห็น 13.00 (ความเสี่ยงเดียวกับ FB-017/BUG-011 ที่ 060a ตั้งใจปิด)
- **Expected:** ตอนเปิดสลิป ยอดที่อ่านได้ (และคำถาม "ตรงกับสลิปไหม") มองเห็นพร้อมภาพสลิปและปุ่ม "ยอดตรง" โดยไม่ต้องเลื่อน (audit §6: ภาพ "ติดกับช่องยอด")
- **Suggestion (Dev/Designer เลือก):** (ก) ใส่ตัวเลขไว้ในปุ่มเอง — "ยอดตรง 13.00 บาท" / "Amount 13.00 matches" (เล็กสุด, ไม่ขึ้นกับ layout, screen reader ได้ยินยอดก่อนกด) · (ข) จำกัดภาพ `max-height` ≈ 30–35dvh (แตะเพื่อขยาย) หรือวางกล่องยืนยันยอด**เหนือ**ภาพ · (ค) ถ้ามี bbox จาก Tesseract ให้ crop บรรทัดยอด (AC2 เดิม) · เพิ่ม e2e: เมื่อเปิดสลิปที่ 320/390 × 100% `verify-amount-value` อยู่เหนือ footer ทั้งตัว (และที่ 200% อย่างน้อยยอดต้องอยู่ในปุ่มหรือเหนือปุ่ม)

## BUG-037 — Risky slip read after Review opened does not open its form (OMX-060b)
- **Severity:** Low (มี workaround: กล่องบอก "อ่านยอดไม่ได้ … กด “กรอกยอด”" และปุ่ม "กรอกยอด" อยู่ในกล่อง · ไม่ทำให้ข้อมูลผิด) · **Story:** OMX-060b (audit §6 กติกา 3, PR #5 "Missing / unusual amount or Low confidence opens the edit form") · **Found by:** QA exploratory (TC-255) · **Status:** Fixed in branch, verified @ `7109d2c` (TC-280)
- **Steps:** 390×844 · อัป 5 สลิปสังเคราะห์ (ใบที่ 4 = "จำนวน:" ไม่มียอด) · กด "ตรวจรายการ (3…" ทันทีที่ปุ่มขึ้น (ขณะ "กำลังอ่านอีก 2 รายการ") · ไปใบที่ 4 ทางแถบสถานะ
- **Actual:** ใบที่ 4 `aria-expanded=false` ฟอร์มปิด · ถ้ารอให้อ่านครบก่อนกดตรวจรายการ → ใบเดียวกันเปิดฟอร์มเอง (`true`) · **Cause:** `ReviewPage.tsx` `useState(() => new Set(reviewable.filter(risky)))` คำนวณครั้งเดียวตอน mount — ใบที่ยังไม่มี `parsed` ไม่ถูกนับ
- **Expected:** ใบเสี่ยงเปิดฟอร์มเมื่ออ่านเสร็จ ไม่ว่าจะเปิด Review ตอนไหน (ผู้ใช้หลายสลิปมักกดตรวจทันที)
- **Suggestion:** เพิ่ม id ของใบที่เพิ่ง `done` และเสี่ยงเข้า `expanded` ใน effect (เฉพาะใบที่ผู้ใช้ยังไม่เคยกดยุบ) · e2e: เปิด Review ระหว่าง OCR แล้วตรวจ `aria-expanded` ของใบไม่มียอด

## BUG-038 — Text 200%: Review card category/date lines are cut off with no ellipsis
- **Severity:** Low (cosmetic/a11y — WCAG 1.4.4/1.4.10; ข้อมูลเต็มอยู่ในฟอร์มเมื่อขยาย) · **Story:** OMX-012a / OMX-061 AC3 (เห็นชัดขึ้นใน 060b เพราะสรุปการ์ดอยู่ใต้กล่องยืนยันบนมือถือ) · **Found by:** QA exploratory (TC-258) · **Status:** Open → Dev
- **Actual:** root `font-size: 200%`, 320/360/390px TH/EN: `.metaLine` scrollWidth 261–270 > clientWidth 176–206 → "อาหารและเครื่ื", "13 พ.ย. 2569 · 1" (เวลาหาย), "Transfer to perso" (EN) — ไม่มี "…" เพราะ `text-overflow` บน flex container ไม่มีผลกับ text node · 100% ทุกความกว้าง + 1280/200% ไม่เกิด (ภาพ `/tmp/qa-s3b/step-390-light-200.png`)
- **เกิดก่อนหรือไม่:** CSS `.metaLine` ไม่ถูกแก้ใน PR #5 → **น่าจะมีอยู่ก่อนแล้ว** ใน list mode (ไม่ได้ build `d301fc5` เทียบในรอบนี้)
- **Suggestion:** ให้ `.metaLine` wrap ที่ตัวอักษรใหญ่ (`white-space: normal; flex-wrap: wrap`) เหมือนแถวรายการ (OMX-061 AC3) หรือห่อข้อความด้วย `<span>` ที่มี ellipsis · เพิ่มใน `reflow.spec.ts`: ไม่มี element ใน review card ที่ `scrollWidth > clientWidth`

## BUG-039 — Donation/Travel keywords: High-confidence false positives (OMX-058)
- **Severity:** Medium (หมวดผิดแบบ High → ไม่ highlight ให้ตรวจ · ยอดเงินไม่ผิด · เทียบ BUG-017 เดิม Medium) · **Story:** OMX-058 AC4 ("วัด" เป็นคำ/prefix ของ payee "ไม่ใช่ในคำอื่น", 0 false positive) · **Found by:** QA exploratory negatives นอก fixture (TC-249) · **Status:** Open → Dev
- **Steps:** `parseSlip()` กับข้อความสลิปโอนสังเคราะห์ ("โอนเงินสำเร็จ / 13 พ.ย. 69 10:00 น. / ไปยัง / <payee> / จำนวน: 120.00 บาท")
- **Actual (หมวด / confidence):**
  - "นาง สมศรี วัดแก้ว", "น.ส. ทดสอบ วัดทอง", "นาย วัดทดสอบ ทดสอบ" → **donation (high)** — โอนให้บุคคลที่นามสกุล/ชื่อขึ้นต้น "วัด" (anchored keyword ไม่สนคำนำหน้าบุคคล)
  - "ค่าสมัครทัวร์นาเมนต์ ROV", "ทัวร์นาเมนต์เกม" → **travel (high)** ("ทัวร์" เป็น substring ของ "ทัวร์นาเมนต์")
  - "ร้านที่พักใจ" / memo "ค่าที่พักใจ" → **travel (high)** ("ที่พัก" ในคำอื่น)
  - "ห้องอาหาร โรงแรมทดสอบ" → **travel (high)** (ไม่มีคำอาหารที่ rule รู้จัก; "ห้องอาหาร" ไม่ใช่ keyword ของ food) · *เทียบ:* "ร้านอาหารในโรงแรม…" → food ✓, "Starbucks Hotel Lobby" → food ✓
  - ✓ ผ่าน (ไม่ใช่ bug): วัดผล / วัดขนาด / ค่าวัดสายตา / "ก๋วยเตี๋ยวเรือ ถนนวัด…" → food / Wattana / วัฒนา / Tourmaline / Hotelier · positives 12/12 ✓ (วัด…, เติมบุญ, มูลนิธิ, Foundation, ทำบุญ/บริจาคใน memo, Agoda, Booking.com, ทัวร์, โรงแรม, Resort, วิสาหกิจชุมชนท่องเที่ยว)
- **Expected:** โอนให้บุคคล (มีคำนำหน้า นาย/นาง/น.ส./MR/MS) = `transfer` แม้ชื่อมี "วัด" · "ทัวร์"/"ที่พัก" ไม่ match ในคำที่ยาวกว่า (ทัวร์นาเมนต์, ที่พักใจ) หรืออย่างน้อยเป็น Medium + highlight
- **Suggestion:** "วัด" anchored: ไม่ match เมื่อ payee ขึ้นต้นด้วยคำนำหน้าบุคคล (กฎเดียวกับ OMX-049 person detection) · "ทัวร์" ใส่ `notBefore: ['นาเมนต์']` · "ที่พัก" ใส่ `notBefore: ['ใจ', 'ผ่อน']` หรือย้ายเป็น tier `broad` · "ห้องอาหาร" เพิ่มเป็น keyword food (longest match ชนะ "โรงแรม") · เพิ่ม negative fixtures ข้างต้นใน `donationTravel.test.ts`

## BUG-040..045 — OMX-057 AC1b: สลิปจริงรอบ 2 (2026-12-30)

> วัดแบบ local-only 17 ใบ · ตัวอย่างด้านล่างเป็นข้อความ**สังเคราะห์** · ผลรวมดู [`test-summary-report.md` §20](test-summary-report.md#20-omx-057-ac1b--สลิปจริงรอบ-2-n--17)

### BUG-040 — PaoTang lottery slip: ticket count is read as the amount
- **Severity:** **High** (ยอดผิดแบบไม่ว่าง) · TC-261
- **Repro (parseSlip):** "จํานวนสลากฯ 3ใบ" ตามด้วย "ยอดชําระทั้งหมด 240 บาท" → 3.00 (คาด 240.00)
- **Cause:** `extractAmount` รับ label แรกที่เจอจากบนลงล่าง · "จำนวน" match "จำนวนสลากฯ" และเลขบรรทัดเดียวกันถูกรับโดยไม่ต้องมีสกุลเงิน (`valueAfterLabel`)
- **ตัวกันที่มีอยู่:** confidence รวมเป็น Low (`lowType`) แต่ไม่มี `amountFallback`/`amountUnusual` ช่องยอดจึงไม่ highlight · ซ้ำกับ BUG-036 (มองไม่เห็นยอด) ความเสี่ยงสูงขึ้น
- **Suggestion:** ไม่รับเลขที่ตามด้วยหน่วยนับ (ใบ/ชิ้น/รายการ) · ให้ label เฉพาะ ("ยอดชำระ", "จำนวนเงิน") ชนะ "จำนวน" เปล่าทั้งสลิป

### BUG-041 — Krungsri: transaction date never read correctly
- **Severity:** Medium (เทียบ BUG-013) · TC-262
- **Repro:** OCR อ่านวันที่ปนโลโก้ เช่น (สมมติ) "1 ว107ธ.ค.2569" → ไม่พบวันที่ · "1 ว07ธค.2569" → ได้วันที่ 7 แทน 17 โดยไม่เตือน
- **Cause:** OCR ของหัวสลิป (โลโก้ติดกับบรรทัดวันที่) ไม่ใช่กฎวันที่ล้วน ๆ
- **Suggestion:** ใน sync เทียบกับวันที่ในชื่อไฟล์ (`receipt_YYYYMMDD…`) หรือเวลาไฟล์: ใช้เติมเมื่อไม่พบ และ highlight เมื่อไม่ตรงกัน · หรือ OCR ซ้ำเฉพาะส่วนหัวโดยตัดโลโก้

### BUG-042 — PaoTang: date missing or taken from the lottery draw
- **Severity:** Medium · TC-261
- **Repro:** "17 aA. 2569", "28 A.A. 2569" (ต.ค.) → `noDate` · สลิปสลาก: "งวดวันที่ 1พ.ย.2569" อยู่ก่อน "วันที่ทํารายการ 30 ต.ค. 2569" → ได้ 1 พ.ย. ไม่มี flag (ผิดเดือน) · เวลา "2132 น." ไม่มี ":" → ว่าง
- **Suggestion:** "วันที่ทำรายการ" ชนะวันที่อื่น และไม่ใช้บรรทัด "งวด" ในสลิปที่ไม่ใช่เงินเดือน · ห้าม map "A.A." เป็น ต.ค. ตรง ๆ (กำกวมกับ ส.ค.) — ใช้วันที่ในชื่อไฟล์ (`PaoTang_YYYY_MM_DD HH_MM_SS`) ช่วยยืนยัน

### BUG-043 — PaoTang: payee always empty
- **Severity:** Medium (ข้อมูลว่างพร้อมคำแนะนำ ไม่ใช่ข้อมูลผิด) · TC-261
- **Repro:** ข้อความสะอาด 4 บรรทัด ผู้จ่าย / "G-Wallet ID: …" / ร้าน / "อาหาร ของหวาน เครื่องดื่ม" → payee ว่าง แม้ใส่ "↓" · สลิปสลาก "ชำระเงินให้ <ร้าน>" ก็ว่าง
- **Suggestion:** กฎเฉพาะ PaoTang: บรรทัดร้านอยู่ระหว่าง "G-Wallet ID" กับบรรทัดประเภทร้าน · เพิ่ม label "ชำระเงินให้" · ห้ามคืนชื่อผู้จ่าย

### BUG-044 — Top-up and wallet spending are both counted as expenses
- **Severity:** **High** (ยอดรวมผิดเมื่อ sync ทั้งสองแอป) · TC-263
- **Evidence:** Krungthai NEXT 5/5 ใบเป็นการเติม G-Wallet และแอปบันทึกเป็นรายจ่าย · PaoTang 9/9 ใบจ่ายจาก G-Wallet · ในชุดนี้มีคู่ที่เติมแล้วจ่ายห่างกัน 1 นาที · duplicate detection ไม่จับ เพราะยอดและผู้รับต่างกัน
- **ข้อขัดแย้ง:** ผู้ใช้เคยยืนยันว่า r13 (เติม G-Wallet) = รายจ่ายหมวดอื่น ๆ ซึ่งถูกต้องเมื่อยังไม่มีสลิป PaoTang → ต้องให้ PO/ผู้ใช้ตัดสินใหม่
- **Suggestion:** เมื่อเปิด sync PaoTang ให้ใบเติม G-Wallet เริ่มเป็น "ข้าม" พร้อมเหตุผล หรือถือเป็นการย้ายเงิน (OMX-039)

### BUG-045 — Krungsri: transfers fall to "Other"
- **Severity:** Low (confidence Low + highlight) · TC-262
- **Repro:** ผู้รับ "TEST RECEIVER" ใต้หัว "โอนเงินสําเร็จ" → `other` · ใบที่มีคำนำหน้า "นาย" → `transfer` ✓
- **หมายเหตุ:** ป้าย "จำนวนเงิน" สีเทาอ่อนไม่ถูก OCR ทั้ง 3 ใบ ยอดจึงมาจาก fallback (ถูก 3/3 และ highlight) — ต้องดูต่อเมื่อมีสลิปที่ค่าธรรมเนียม > 0

## BUG-046 — Phone Review: typing a new amount jumps to the next slip and keeps a partial amount
- **Severity:** **Critical** (ตามที่ทีมจัด: ยอดผิดถูกบันทึกแบบเงียบในทางหลักของการแก้ยอด และอยู่บน live) · **Story:** OMX-060b, 060a AC3 · **Found by:** Dev 2 · QA ทำซ้ำได้ (TC-276) · **Status:** Fixed in branch, verified @ `7109d2c` — แก้ยอดไม่นับเป็นการยืนยันอีก และใบบนจอไม่เปลี่ยนเอง (TC-278/279)
- **Steps (มือถือ, สลิปสังเคราะห์):** เปิด Review → ไม่แตะแถบสถานะ → "แก้ยอด" ในใบแรก (13.00) → ลบแล้วพิมพ์ "180" ทีละตัว
- **Actual:** หลังตัว "1" จอเปลี่ยนเป็นใบที่ 2 (หรือหน้าสรุปถ้ามีใบเดียว), focus ตกไป `<body>`, ใบแรกเป็น 1.00 "ยืนยันแล้ว" · เกิดเหมือนกันเมื่อใบแรกอ่านยอดไม่ได้แล้วกรอกเอง
- **ขอบเขตที่ QA วัด:** 390 และ 320 เกิดทั้ง 3 แบบ (หลายใบ / ไม่มียอด / ใบเดียว) · ไม่เกิดเมื่อมาถึงใบนั้นด้วยแถบสถานะหรือปุ่ม "ยอดตรง ไปใบถัดไป" · 1280 ไม่เกิด
- **Cause:** `queueStore.updateDraft` ยืนยันทันทีที่ยอดเปลี่ยนเป็นค่าที่ถูกต้อง และ `resolveStep` ยังไม่มีใบที่เลือกไว้ จึงเลือก "ใบแรกที่ยังไม่ตรวจ" ใหม่ทุกครั้งที่สถานะเปลี่ยน
- **ทำไม QA และ e2e ไม่จับ:** ใช้ `fill()` ซึ่งใส่ค่าทั้งก้อนครั้งเดียว และ script ของ QA ไปที่ใบด้วยแถบสถานะก่อนแก้ → `qa.spec.ts` BUG-046 พิมพ์ทีละตัวแล้ว (`test.fail` บน mobile — ลบ marker เมื่อแก้)
- **ทางเลี่ยงบน live:** แตะหมายเลขใบในแถบด้านบนก่อนแก้ยอด และตรวจยอดในหน้าสรุปก่อนบันทึก

## BUG-047 — Duplicate / unsure warning is under the footer on small screens or large text
- **Severity:** Low · **Story:** OMX-060b, OMX-011 · **Found by:** Dev แจ้ง → QA วัด (TC-272) · **Status:** Open → Dev/Designer
- **Actual:** ข้อความเตือนมองเห็น 0% เมื่อเปิดใบซ้ำ/ใบเสี่ยงที่ 320×640/100% และที่ 200% ทุกขนาด · ที่ 390 และ 412/100% เห็นเต็ม
- **ทำไม Low:** ผู้ใช้ยืนยันใบซ้ำได้โดยไม่เห็นข้อความ แต่ปุ่มเขียนว่า "**บันทึกซ้ำ** ยอดตรง 245.00 บาท", เป็นปุ่มรอง, ปุ่มหลักคือ "ข้ามไว้ก่อน" และแถบแสดง △ · ใบเสี่ยงมีแค่ △ แต่ยอดอยู่ในปุ่ม
- **Suggestion:** ใส่ป้ายสั้น "อาจซ้ำ" / "ไม่แน่ใจ" ข้างยอดหรือใน footer

## QA verification — PR #5 OMX-062/058/060b (2026-12-30)

`main` @ `68af4a5` (worktree `s3-qa-wt` = main + เอกสาร) · `vite preview :4177` + system Chrome · fake OCR + สลิปสังเคราะห์ (ไม่ใช้สลิปจริงใน UI) · สรุป [`test-summary-report.md` §19](test-summary-report.md#19-sprint-3--qa-ของ-pr-5-062058060b)

| Bug | Verification | Status |
|---|---|---|
| BUG-026 (step mode) | ฟอร์มที่เปิดเอง (Low 180.00): แตะช่องยอดแล้วแตะที่อื่น / พิมพ์ค่าเดิม / Tab ผ่านทั้งใบ 24 stops → `pending` ทุกครั้ง × 390, 320, 390/200%, 768 | **ไม่ถอย** |
| BUG-030/033 (step mode) | Tab ผ่านทั้งใบ: focus ใต้ footer 0 · ตก body 0 (4 ชุด) | **ไม่ถอย** |
| BUG-031 (step mode) | "ข้ามไว้ก่อน"/"ยอดตรง ไปใบถัดไป" ด้วยคีย์บอร์ด → focus อยู่ที่ปุ่มของใบถัดไป · ใบสุดท้าย → h2 "สรุปก่อนบันทึก" · ไม่ตก body | **ไม่ถอย** |
| BUG-023/027/032/034 | 200% ที่ 390 light/dark: h-scroll 0 · ปุ่ม footer อยู่ในจอ (65–325) | **ไม่ถอย** |
| BUG-035 | ไม่ได้แก้ใน PR #5 (นอก scope) | Open (คงเดิม) |

## QA verification — BUG-033/034 (2026-12-17)

> Build: `feat/s3-dev-061-064` @ `3af5ff0` (merge เข้า `qa/s3-061-064`) · CI run `49872982282` ✓ 5 job · local `npm run ci` ✓ (Vitest 494 + 1 skipped) · local e2e ทุก project **179 passed / 65 skipped / 0 failed** · รายละเอียด [`test-summary-report.md` §18](test-summary-report.md#18-sprint-3--ยืนยัน-bug-033034)

| Bug | Evidence | Result |
|---|---|---|
| BUG-033 | TC-236/241 · Tab 70 × 6 ชุด · เทียบ `523cece` | **Fixed in branch, verified** |
| BUG-034 | TC-237/241 · font-size 6 ชุด · padding 12px | **Fixed in branch, verified** |
| BUG-022..032 | e2e ทั้งหมดผ่าน (qa/reflow/review-confirm) | คงผล **Fixed in branch, verified** |
| ใหม่ | BUG-035 (Low, มีก่อนแล้ว) | Open |

## QA final QA before merge — Sprint 3 — 061/064/060a (2026-12-16 ดึก)

> Build: `feat/s3-dev-061-064` @ `523cece` (merge เข้า `qa/s3-061-064`) · CI run `49864934371` ✓ ทุก job (E2E 161 passed / 53 skipped), annotations ไม่มี Node 20 · local `npm run ci` ✓ (Vitest 494 + 1 skipped) · local e2e ทุก project **169 passed / 55 skipped** · รายละเอียด [`test-summary-report.md` §17](test-summary-report.md#17-sprint-3--final-qa-before-merge)

| Bug | Evidence | Result |
|---|---|---|
| BUG-022 | `reflow.spec` digit-group (Home 320–412 × 100/200%) ✓ · matrix | **Fixed in branch, verified** (คงเดิม) |
| BUG-023 | `reflow.spec` AC2 TH/EN "Add while reading slips" ✓ · matrix 320/390 EN 200% 6 หน้า h-scroll 0 | **Fixed in branch, verified** |
| BUG-024 | `npm run ci` → `actions:check` 26 refs ✓ + node test | **Fixed in branch, verified** (คงเดิม) |
| BUG-025 | full run 2 รอบ ไม่ล้ม | **Fixed in branch, verified** (คงเดิม) |
| BUG-026/028/029 | RC 15 test ✓ ทั้ง 2 project (TC-231) | **Fixed in branch, verified** (คงเดิม) |
| BUG-027 | RC "every action stays inside its box" 320/390 × TH/EN ✓ | **Fixed in branch, verified** (คงเดิม) |
| BUG-030 | TC-232/233 · `qa.spec` BUG-030 ไม่มี test.fail ✓ | **Fixed in branch (mobile), verified** → desktop = BUG-033 |
| BUG-031 | TC-224/235 · `qa.spec` BUG-031 ✓ | **Fixed in branch, verified** |
| BUG-032 | TC-226 · `qa.spec` BUG-032 ✓ | **Fixed in branch, verified** → ขนาด = BUG-034 |
| ใหม่ | BUG-033 (Medium, desktop), BUG-034 (Low) | Open |

## QA re-test — Sprint 3 — 061/064/060a (2026-12-16 ค่ำ)

> Build: `feat/s3-dev-061-064` @ `786d22e` (merge เข้า `qa/s3-061-064`) · CI run `49854451658` ✓ ทุก job, annotations ไม่มี Node 20 (run ก่อนหน้า `49844975492` @ `8797dcd` แดงที่ `app.spec.ts:13` — แก้ใน `786d22e`) · local `npm run ci` ✓ (Vitest 494 + 1 skipped) · local e2e ทุก project **150 passed / 40 skipped** · รายละเอียด [`test-summary-report.md` §16](test-summary-report.md#16-sprint-3--re-test-061064060a)

| Bug | Evidence | Result |
|---|---|---|
| BUG-022 | M3: 7/8 หลัก × 320/360/390/412 × light/dark ตัดหลัง comma เท่านั้น | **Fixed in branch, verified** |
| BUG-023 | M2: EN/TH 390 200% ทุก route = 390 · Add ระหว่างอ่านสลิป EN = 415 | **Partially fixed → Reopened (Low)** |
| BUG-024 | negative test 6 แบบ exit 1 · 26 refs ✓ | **Fixed in branch, verified** |
| BUG-025 | `--repeat-each=10` 440 runs ไม่มี "801,000" · unit test useRouteFocus | **Fixed in branch, verified** |
| BUG-026 | 4 ทาง (Tab, แตะ, พิมพ์ค่าเดิม, Tab ทั้งหน้า) → ยัง pending | **Fixed in branch, verified** |
| BUG-027 | ปุ่มอยู่ในกล่อง 8 ชุด 200% · axe 0 | **Fixed in branch, verified** |
| BUG-028 | ว่าง/0/"1.234" → pending ไม่นับ | **Fixed in branch, verified** |
| BUG-029 | โมเดลสถานะเดียว AC5–AC7 (TC-218–223) | **Fixed in branch, verified** |
| ใหม่ | BUG-030 (Medium → Designer/Dev), BUG-031 (Medium), BUG-032 (Low) | Open |

## QA verification — Sprint 3 Day 1 — OMX-060a (2026-12-16)

> Build: `feat/s3-dev-061-064` @ `3f044e9` (merge เข้า `qa/s3-061-064`) · CI run `49702896037` ✓ ทุก job · local `npm run ci` ✓ (Vitest 476 + 1 skipped) · local e2e ทุก project **128 passed / 28 skipped**, ไม่มี flaky · รายละเอียด [`test-summary-report.md` §15](test-summary-report.md#15-sprint-3-day-1--omx-060a)

| Bug | Evidence | Result |
|---|---|---|
| ใหม่ | BUG-026 (**High**), BUG-027 (Medium), BUG-028 (Low), BUG-029 (Low, UX → PO/Designer) | Open |

## QA verification — Sprint 3 Day 1 (2026-12-16)

> Build: `feat/s3-dev-061-064` @ `76a1766` (worktree `qa/s3-061-064`) · CI run `49699995586` (push) ✓ ทุก job · local `npm run ci` ✓ (Vitest 463 + 1 skipped) · local e2e (system Chrome) ทุก project: run 1 113 passed / 1 failed (BUG-025) / 26 skipped, run 2 **114 passed / 26 skipped** · รายละเอียด [`test-summary-report.md` §14](test-summary-report.md#14-sprint-3-day-1--061064)

| Bug | Evidence | Result |
|---|---|---|
| BUG-019 | `reflow.spec.ts` AC1 12 เคส ✓ + ภาพ 320/390/1280 × light/dark × TH/EN | **Fixed in branch, verified locally + CI — รอ deploy** |
| BUG-020 | CI `49699995586` annotations ไม่มี Node 20 · 26 `uses:` pin SHA (`actions:check`) · gitleaks v3 `node24`, log "individual user. No license key is required" | **Fixed in branch, verified locally + CI — รอ deploy** (deploy/post-deploy ตรวจหลัง merge) |
| BUG-021 | `--list` ไม่มี `[live]` เมื่อไม่มี `E2E_BASE_URL` · full local run ไม่ล้มที่ live | **Fixed in branch, verified locally + CI — รอ deploy** |
| ใหม่ | BUG-022 (Low), BUG-023 (Medium), BUG-024 (Low), BUG-025 (Low) | Open |

## QA verification — Sprint 2 final (2026-12-15)

> Build: `feat/s2-parser-fixes` @ `2999f61` (050a re-test `857f356`) · CI run `49582728678` (pull_request) + `49582719338` (push) ✓ ทุก job · local `npm run ci` ✓ (Vitest 464/464) · สลิปจริง redacted (CI) **และ** OCR ดิบ (local-only, test ชั่วคราวลบแล้ว) ผลเท่ากัน · OMX-048 บน live: post-deploy run `49238028553` ✓ · รายละเอียด [`test-summary-report.md` §13](test-summary-report.md#13-sprint-2--final-qa-15-ธค)

| Bug | Evidence | Result |
|---|---|---|
| BUG-009/010/011/013 | ตัวเลขสลิปจริงไม่ถอย: payee 12/16 (ผู้โอน 0/16) · category in-app 9/14 · amount 15/16 ผิดเงียบ 0 · date 16/16 · Layer B type/category/date 100%, amount 96.8% | คง **Fixed in PR #3, verified locally + CI; re-verify on live after deploy** |
| BUG-014 | r12 → shopping จาก memo make | Partially fixed (เหลือ r08 → OMX-039) |
| BUG-015 | (a) memo make 4/4, ขยะ 0/5 (TC-189) · (b)(c)(d) ไม่เปลี่ยน | Partially fixed |
| BUG-017 | r11 shopping **Medium**, `broad`, `categoryNeedsCheck = true` (TC-190) | Partially fixed → **Low**, Open |
| BUG-018 | r04 housing ✓ · r06/r09 other | Partially fixed, Open |
| BUG-016 | e2e `qa.spec.ts` BUG-016 ยังผ่าน (mobile) | Closed (ไม่เปลี่ยน) |

## QA verification of PR #3 (2026-11-23, Sprint 2 Day 1 ค่ำ)

> Build: `feat/s2-parser-fixes` @ `d53f573` · CI run `45223158558` (pull_request) ✓ ทุก job · local `npm run ci` ✓ · สลิปจริง: redacted (CI) **และ** OCR ดิบที่มีชื่อจริง (local-only, test ชั่วคราวลบแล้ว) เทียบ `expected.local.json` — ผลเท่ากันทุก field · รายละเอียด [`test-summary-report.md` §11](test-summary-report.md#11-sprint-2--pr-3-verification-2026-11-23)

| Bug | Evidence | Result |
|---|---|---|
| BUG-009 | TC-172/173: payee 12/16 (make 7/9 · K PLUS 4/6 · KTB 1/1) · r08 ว่าง = ผ่านตาม 049 AC10 (รอ PO) · ชื่อเจ้าของบัญชีจริงเป็น payee **0/16** (ตรวจบน raw) · Layer B b01/b08/b12/d15 ยัง transfer | Fixed in PR #3, verified locally; re-verify on live after deploy |
| BUG-010 | TC-177/179/180: K PLUS จ่ายบิล 0/4 bills · r03 food · r10 other · r05/r16 transport · ใบชัด 6/9 · fuzzy negatives 25 ตัว 0 FP | Fixed in PR #3, verified locally; re-verify on live after deploy |
| BUG-011 | TC-181: r04 = 1,200.00 · r05 = 200.00 · ยอดผิดแบบเงียบ 0/16 · Layer B amount 26/27 | Fixed in PR #3, verified locally; re-verify on live after deploy |
| BUG-013 | TC-182: r08/r14/r15 = 16/03/03 พ.ย. 2569 · negatives ไม่ถูกแปลง | Fixed in PR #3, verified locally; re-verify on live after deploy |
| BUG-014 | r01/r02 → transfer ✓ · r05/r16 → transport ✓ · r08 (บัญชีตัวเอง) → `other` ✗ (OMX-039) · r12 → `other` ✗ (memo, OMX-056) | Partially fixed → Low |

## Dev code review of QA fixes (Day 4)
| Bug | Commit | Review |
|---|---|---|
| BUG-001 | `849a999` | **OK** — `ABBR_DOT = [.\u0E38]{0,2}` is scoped to Thai month abbreviations only (anchored between a day number and a year), so no new false matches; fixtures updated |
| BUG-002 | `4391555` | **OK** — synchronous `useRef` guard set before validation passes to save and reset on storage failure / "save and add another"; `saving` state still drives the spinner |
| BUG-004 | `f023918` | **OK** — `toCsv(txs, categoryName)` keeps the domain pure (name lookup injected, default = id for tests/back-compat); Settings passes `t('categories.<id>')` |
| BUG-005 | `202e6ab` | **OK** — `min-width: 44px` on `.langOption`; combined with the `::after` hit-area gives 44×44 |

## QA re-test of Dev fixes (2026-11-13, build after `8c779d0`)
| Bug | Re-test | Result |
|---|---|---|
| BUG-003 | TC-120 (no `test.fail`) mobile + desktop ✅ · ad-hoc scan 320px × TH/EN × 5 routes (Dashboard, Transactions, Add/Edit form, Add slip, Settings): `scrollWidth = 320` ทุกหน้า · 375/1280 explore matrix ยังผ่าน | **Pass → Closed** |
| BUG-006 | Layer A `qa-ocr-prefix-noise-nai`, `rec-b08`, `rec-b12` + Dev false-positive guards ผ่าน (35/35 category) · Layer B real OCR b08/b12 = `transfer` → category **100%** (27/27) | **Pass → Closed** |
| BUG-008 | EN 375px: placeholder "Search name, note, amount" กว้าง 197px ≤ พื้นที่ 233px (ไม่ถูกตัด) · TH ไม่เปลี่ยน | **Pass → Closed** |
| BUG-054 | Medium | BUG-041 / OMX-060b | ใบที่สงสัยแค่**วันที่** ขึ้นข้อความ "ไม่แน่ใจยอดนี้" ผู้ใช้จึงตรวจแต่ยอด แล้วบันทึกวันที่ผิดได้ | **Fixed in branch, verified** (QA 31 ธ.ค., `8e1ffd8`) | Dev |
| BUG-055 | Low | OMX-078 | หารบิล: ส่วนลดเฉพาะรายการของบางคนติดลบ 0.01 (ยอดรวมถูก) | **Fixed in branch, verified** (QA 31 ธ.ค., `8e1ffd8`) | Dev |

Regression หลัง fix: lint/typecheck/format/i18n ✅ · Vitest 209/209 · build ✅ (170.2 KB gz) · Playwright 93 passed / 5 skipped (by design) / 0 failed — ไม่มี `test.fail` / `it.fails` เหลือ

---

## Observations (ไม่ใช่ bug — ส่ง PO/Designer พิจารณา)
- **O1** — `<input type="date">` แสดงตาม locale ของ browser (en-US = `11/13/2026` mm/dd) แต่มี chip "13 Nov 2026" ข้าง ๆ ช่วยลดความสับสน dd/mm vs mm/dd → OK สำหรับ MVP
- **O2** — Salary slip ที่ไม่มี pay date และงวดคือเดือนปัจจุบัน → วันสิ้นงวด (30 พ.ย.) อยู่ในอนาคต → fallback เป็นวันนี้ตาม AC6 (b14) — ถูกตาม AC แต่ PO อาจอยากให้ใช้วันสิ้นงวดสำหรับ salary
- **O3** — K6 (received slip ที่หน้าตาเหมือนสลิปผู้โอน ยังเป็น Expense) ยืนยันจาก b08 — ตาม AC8 limitation → OMX-039
- **O4** — ชื่อธนาคาร/แอปจริงปรากฏเฉพาะเป็น *ข้อความ* ใน Dev fixtures/fake OCR (จำเป็นสำหรับ bank detection OMX-009) — ไม่มีโลโก้/branding; QA Layer B ใช้ธนาคารสมมติทั้งหมด → OK
- **O5** — ที่ 320px placeholder ค้นหา (TH และ EN, 197px) ยาวกว่าพื้นที่ (178px) จึงถูกตัดเล็กน้อย — ต่ำกว่า scope ของ BUG-008 (375px), cosmetic → Designer พิจารณา backlog ได้
- **O6** *(2026-11-23)* — Lighthouse Best Practices = 96 เพราะ audit `inspector-issues`: CSP บล็อก `eval` (script-src, `kEvalViolation`) จาก bundle `assets/index-*.js` — มาจาก **zod v4** ที่ probe ความสามารถ JIT ด้วย `new Function("")` ใน `try/catch` แล้ว fallback เอง → ไม่มีผลต่อการทำงาน, ไม่มี console error (`errors-in-console` ว่าง), CSP ยังทำงานถูกต้อง · ถ้าอยากให้ BP = 100 และไม่มี issue ใน DevTools: Dev ตั้ง `z.config({ jitless: true })` ตอน bootstrap → backlog Low ไม่ต้องเปิด bug

## BUG-048 — MAKE slip amount unread or misread

- **Severity:** High · **Status:** Fixed in branch, verified @ `5515f40` · **Found by:** ผู้ใช้บน S25 Ultra, 2026-12-31
- **Steps:** อัปโหลดสลิป MAKE ยอด 120.00 → แอปแสดง "อ่านยอดไม่ได้"
- **Repro:** ภาพเดียวกัน 22 ขนาด: ถูก 19 · ไม่ออก 1 · ผิด 2 (5.00 มีคำเตือน `amountFallback` · 9,120.00 ไม่มีคำเตือน)
- **Re-test:** 22 ขนาดเดิม: ถูก 22 (เตือน 9) · ผิด 0 · รายละเอียด `docs/agile/sprints/sprint-4/qa-bug-048.md`
- **Note:** ทดสอบจากภาพตัดหน้าจอ ไม่ใช่ไฟล์สลิปต้นฉบับ · ผลเหมือนกันในตัวอ่านก่อนและหลัง PR #6

## BUG-049 — G-Wallet top-up with a short memo is not skipped

- **Severity:** High · **Status:** Fixed in branch, verified @ `6f4c667` · **Found by:** QA, 2026-12-31 @ `72739d6`
- **Steps:** สลิป (สังเคราะห์) "เติมเงินสำเร็จ / เติมเงิน G-Wallet / (G-WALLET) / 100.00 บาท / บันทึกช่วยจำ เติมเงิน" → เปิด Review
- **Expected:** ข้ามพร้อมเหตุผล · **Actual:** เป็นรายจ่ายปกติ ไม่มีคำเตือน
- **รายละเอียด:** `docs/agile/sprints/sprint-4/qa-bug-044.md`

## BUG-050 — Other MAKE top-ups are skipped by mistake

- **Severity:** Medium · **Status:** Fixed in branch, verified @ `6f4c667` · **Found by:** QA, 2026-12-31 @ `72739d6`
- **Steps:** สลิป (สังเคราะห์) MAKE "เติมเงินสำเร็จ / Rabbit Card" ที่บรรทัดสแกนอ่านไม่ออก และ memo "เติมเงิน G-Wallet" → เปิด Review
- **Expected:** รายจ่ายปกติ · **Actual:** ถูกข้าม (มีเหตุผลแสดงและกดนับได้)
- **รายละเอียด:** `docs/agile/sprints/sprint-4/qa-bug-044.md`

## BUG-051 — G-Wallet top-up is not skipped when the arrow icon is read as a word

- **Severity:** Medium · **Status:** Open → Dev · **Found by:** QA, 2026-12-31 @ `6f4c667` (ถอย: `6f4c667^` ข้ามถูก)
- **Steps:** ข้อความ (สังเคราะห์) "เติมเงินสำเร็จ / ชื่อ / XXX-X-XX111-1 / WVV / เติมเงิน G-Wallet / (G-WALLET) / จำนวนเงิน 100.00 บาท" → เปิด Review
- **Expected:** ข้ามพร้อมเหตุผล · **Actual:** เป็นรายจ่าย มีคำเตือนทั่วไป "ไม่แน่ใจยอดนี้" แต่ไม่บอกว่าเป็นใบเติม
- **Cause:** parser ได้ผู้รับเป็น "WVV" · `isOtherPayee` ดูเฉพาะ "(G-WALLET)" ในบรรทัดถัดไป ไม่ดู "เติมเงิน G-Wallet"

## BUG-052 — G-Wallet top-up is not skipped when a money-like number is above the payee

- **Severity:** Medium · **Status:** Open → Dev · **Found by:** Dev (ข้อจำกัด) + QA, 2026-12-31 @ `6f4c667` (ถอย: `6f4c667^` ข้ามถูก)
- **Steps:** ใบเติม (สังเคราะห์) ที่มี "จำนวนเงิน 100.00 บาท", "09.41" หรือ "05 พ.ย. 2569 12.41" อยู่เหนือผู้รับ → เปิด Review
- **Expected:** ข้ามพร้อมเหตุผล · **Actual:** เหมือน BUG-051
- **Cause:** `AMOUNT_RE` จับบรรทัดแรกที่เหมือนยอดเงิน แล้วไม่ดูบรรทัดที่อยู่ใต้ลงไป

## BUG-053 — G-Wallet top-up is not skipped when the memo looks like another slip

- **Severity:** Low · **Status:** Open → Dev · **Found by:** QA, 2026-12-31 @ `6f4c667` (มีก่อนแล้ว)
- **Steps:** ใบเติม (สังเคราะห์) ที่ท้ายใบเป็น "บันทึกช่วยจำ" แล้วบรรทัดถัดไปเป็น "โอนเงินสำเร็จ" หรือ "G-Wallet: ค่าข้าว" → เปิด Review
- **Expected:** ข้ามพร้อมเหตุผล · **Actual:** เหมือน BUG-051
- **Cause:** `PAYER_RE` และ `OTHER_HEADER_RE` ตรวจทุกบรรทัด รวมบรรทัด memo ใต้ยอด

## BUG-054 — A slip with only a doubtful date says the amount is doubtful
- **Severity:** Medium (วันที่ผิดถูกบันทึกได้ แม้มีคำเตือน เพราะคำเตือนชี้ผิดช่อง · ยอดเงินไม่ผิด) · **Status:** Fixed in branch, verified @ `8e1ffd8` · **Found by:** QA, 2026-12-31 @ `60fa6ab`
- **Steps:** มือถือ · สลิปสังเคราะห์ "โอนเงินสำเร็จ / ว05พ.ย. 69 14:35 น. / ไปยัง / GrabFood / จำนวน: 99.00 บาท" → เปิดตรวจรายการ
- **Actual:** กล่องและคำอธิบายปุ่ม (screen reader) บอก "ไม่แน่ใจยอดนี้ — เทียบกับรูปสลิป แล้วกด “ยอดตรง”" · ช่องวันที่มีแค่ไอคอนเล็กในการ์ดด้านล่าง ซึ่งที่ 320px หรือ 200% ต้องเลื่อนถึงจะเห็น · กด "ยอดตรง" แล้วบันทึกวันที่ผิดได้
- **Expected:** บอกว่าให้ตรวจวันที่ และแสดงวันที่ที่อ่านได้ใกล้ปุ่มยืนยัน
- **Cause:** `isRiskySlip` รวมทุกเหตุผล (`confidence !== 'high'`) แต่มีข้อความเดียวเรื่องยอด · ใบ `noDate` มี confidence medium เหมือนกัน น่าจะเป็นด้วย (ยังไม่ได้ลอง)

## BUG-055 — Bill split: one person's line discount can be −0.01
- **Severity:** Low (ยอดของแต่ละคนและผลรวมถูก ผิดเฉพาะบรรทัดที่มา) · **Status:** Fixed in branch, verified @ `8e1ffd8` · **Found by:** QA, 2026-12-31 @ `60fa6ab`
- **Steps:** `calculateBill` 1 รายการ ราคา 4 สตางค์ ส่วนลด 1 สตางค์ สัดส่วน 1:3:3
- **Actual:** ค่าอาหาร 0/2/2 หลังลด 1/1/1 → ส่วนลด **−1**/1/1 · สุ่มเจอ 8 จาก 18,161 บิล · ฟังก์ชันในแบบเป็นเหมือนกัน
- **Expected:** ส่วนลดรายคนไม่ติดลบ
- **Cause:** ปัดเศษราคาเต็มกับราคาหลังลดแยกกัน

## BUG-056 — An amount under 1,000 misread the same way twice has no warning
- **Severity:** High (ยอดผิดโดยไม่มีคำเตือน) · โอกาสเกิดต่ำ: ไม่พบใน 276 ภาพจากสลิปจริง · **Status:** Open → PO (แก้บางส่วน @ `8e1ffd8`: ผิดเงียบ 22 → 6 จาก 50 ภาพ) · **Found by:** QA, 2026-12-31 @ `5515f40` (มีก่อนแล้ว ก่อนแก้เจอมากกว่า)
- **Steps:** สลิปสังเคราะห์ยอด 390.00 กว้าง 949 px มีเส้นตั้งหนา 3 px ชิดซ้ายเลข 3 ตัวแรก → เปิดตรวจรายการ
- **Actual:** 890.00 ไม่มีคำเตือน อ่านซ้ำก็ได้ 890.00 · ภาพแบบนี้ 50 ภาพ ผิดเงียบ 22 ก่อนแก้, 12 หลังแก้
- **Expected:** มีคำเตือน
- **Cause:** `checkWithReread` เชื่อเมื่อสองรอบตรงกัน และตรวจจุลภาคได้เฉพาะ 1,000 ขึ้นไป

## BUG-057 — No warning when the second read of the amount fails
- **Severity:** High (ยอดผิดโดยไม่มีคำเตือนได้) · โอกาสเกิดต่ำ: ต้องอ่านรอบแรกผิดและรอบสองล้มเหลวพร้อมกัน · **Status:** Fixed in branch, verified @ `8e1ffd8` · **Found by:** QA, 2026-12-31 @ `5515f40`
- **Steps:** สลิปสังเคราะห์ยอด 330.00 กว้าง 762 px มีเส้น 3 px ที่เลข 3 ตัวแรก → บังคับให้ worker ตอบ reject ในการอ่านครั้งที่สอง
- **Actual:** 830.00 ไม่มีคำเตือน (ถ้าอ่านซ้ำสำเร็จจะได้ 330.00 พร้อมคำเตือน)
- **Expected:** เตือน เพราะยอดยังไม่ถูกตรวจ
- **Cause:** `rereadAmount` คืน `undefined` เมื่อล้มเหลว ซึ่ง `parseSlip` แปลว่า "ไม่มีการอ่านซ้ำ" · test: `amountReread.qa.test.ts` (`it.fails`)

## BUG-058 — The fee is shown as the amount when the amount line is lost
- **Severity:** Medium (ยอดผิดแต่มีคำเตือน) · **Status:** Fixed in branch, verified @ `8e1ffd8` · **Found by:** QA, 2026-12-31 @ `5515f40` (มีก่อนแล้ว)
- **Steps:** สลิปสังเคราะห์ยอด 120.00 สีจางจน OCR อ่านไม่เห็น ค่าธรรมเนียม 10.00 → เปิดตรวจรายการ
- **Actual:** ยอด 10.00 พร้อมคำเตือน (3/3 ขนาด) · ไม่ได้อ่านช่องเหนือค่าธรรมเนียม
- **Expected:** อ่านช่องเหนือค่าธรรมเนียม ถ้าไม่ออกให้เว้นว่าง
- **Cause:** `locateAmount` ใช้ตัวเลขในบรรทัดใต้ป้าย "ค่าธรรมเนียม" เป็นยอดสำรอง จึงไม่เข้าทาง `gap` · test: `amountReread.qa.test.ts` (`it.fails`)

## BUG-059 — The date cannot be edited at 200% text on a narrow phone
- **Severity:** Medium (แก้วันที่ที่ผิดไม่ได้ · ยอดเงินไม่ผิด) · **Status:** Fixed in branch, verified @ `e62d29c` · **Found by:** QA, 2026-12-31 @ `8e1ffd8` (มีก่อนแล้วใน `bc9eb59`)
- **Steps:** จอ 320 หรือ 360 px ตัวอักษร 200% · เปิดใบที่สงสัยวันที่ → "แก้ยอด" → แตะช่องวันที่
- **Actual:** ช่องกรอกกว้าง 0 px เห็นแค่ป้ายวันที่ · 412 px กว้าง 11–14 px · 320 px ที่ 150% กว้าง 12–15 px (ไอคอนเตือนทำให้แคบลงจาก 44–50 px)
- **Expected:** แตะแก้ได้ กว้างอย่างน้อย 44 px
- **Cause:** ป้ายวันที่อยู่แถวเดียวกับช่องกรอกและไม่ยอมหด
- **Verified:** แตะและคีย์บอร์ด 48 แบบผ่าน (320/360/412 · 100/200% · TH/EN · สว่าง/มืด) และวันที่ที่บันทึกถูก · test: `qa-bug-059.spec.ts`, `review-date-button.spec.ts`

## BUG-060 — The "check date" tag stays after the date is changed
- **Severity:** Low · **Status:** Fixed in branch, verified @ `e62d29c` · **Found by:** QA, 2026-12-31 @ `8e1ffd8`
- **Steps:** 320 px · ใบที่สงสัยแค่วันที่ → เปลี่ยนวันที่ → เลื่อนขึ้นดูแถบบน
- **Actual:** กล่องเลิกเตือนแล้ว แต่ป้ายยังบอก "ตรวจวันที่" จนกว่าจะยืนยัน
- **Expected:** ป้ายหายพร้อมคำเตือนในกล่อง
- **Cause:** `warningTag` ดูเฉพาะค่าที่ OCR อ่านได้ ไม่รู้ว่าผู้ใช้แก้แล้ว
- **Verified:** ป้ายและคำเตือนวันที่หาย คำเตือนยอดยังอยู่ แม้แก้กลับเป็นวันที่เดิม · test: `qa-bug-059.spec.ts`

## BUG-061 — Real slip date lines in a public test file
- **Severity:** Medium (ผิดกฎ "ห้ามข้อความ OCR ดิบลง git" · ไม่มีชื่อ เลขบัญชี หรือเลขอ้างอิง) · **Status:** Fixed (ก่อน push) · **Found by:** QA, 2026-12-31 @ `8e1ffd8`
- **Where:** `src/domain/slip/slipDateKrungsri.test.ts` · วันที่และเวลาตรงกับสลิปจริง 3 ใบ และบรรทัดยอดตรงกับ 1 ใบในนั้น · 2 บรรทัดอยู่ในรายละเอียด BUG-041 ของไฟล์นี้บน `main` แล้ว
- **Expected:** เปลี่ยนวัน เวลา และยอดเป็นค่าสมมติที่ยังมีรูปแบบอ่านผิดเหมือนเดิม ก่อน push branch

## BUG-062 — At 200% text the year is cut off in the date field
- **Severity:** Low (ป้ายข้างใต้บอกวันที่เต็ม · แก้และบันทึกได้ถูก) · **Status:** Fixed in branch, verified @ `f1c8e63` · **Found by:** QA, 2026-12-31 @ `e62d29c`
- **Steps:** ตัวอักษร 200% จอ 320 px · เปิดใบใดก็ได้ → เปิดฟอร์ม → ดูช่องวันที่
- **Actual:** เห็น "11/11/20" แล้วไอคอนปฏิทินบังส่วนที่เหลือ · ป้ายวันที่ชิดขอบล่างของช่อง (320, 360, 412 และ 1280 px)
- **Expected:** เห็นปีครบ และมีช่องว่างใต้ป้าย
- **Note:** ก่อนแก้ BUG-059 ไม่เห็นช่องกรอกเลย จึงไม่ใช่การถอยหลัง · ตรวจใน Chrome บนคอม มือถือจริงอาจแสดงต่างออกไป

## BUG-063 — Editing a confirmed bill silently drops the money owed
- **Severity:** High (ยอดรวมผิดโดยไม่มีคำเตือน) · **Status:** Fixed in branch, verified @ `81d0bce` · **Found by:** QA, 2026-12-31 @ `f1c8e63`
- **Steps:** บิล 300.00 หาร 3 ฉันจ่าย ยืนยันแล้ว (รอรับคืน 200.00) · เปิดบิล → แก้บิล → พิมพ์ราคา 300 ซ้ำ หรือไปหน้าแจกแล้วแตะจานเดิมสองครั้ง → ย้อนกลับ
- **Actual:** หน้าหารบิลขึ้นรอรับคืน 0.00 "ไม่มีค้าง" · มีแค่ป้าย "ร่าง" ที่แถวบิล · ต้องกดผ่านครบทุกขั้นอีกครั้งยอดจึงกลับมา
- **Expected:** ตัวเลขไม่เปลี่ยน = สถานะไม่เปลี่ยน · ถ้าเปลี่ยนจริง บอกตอนออกจากบิล และหน้าหารบิลบอกว่ามีบิลร่างที่ยังไม่นับ ห้ามขึ้น "ไม่มีค้าง" เฉย ๆ
- **Note:** เปิดดูแล้วย้อนกลับโดยไม่แตะอะไร ยอดอยู่ครบ · test: `qa-bill-split.spec.ts` (`test.fail`)

## BUG-064 — One tap on a name erases what that person paid back
- **Severity:** High (ยอดที่จ่ายคืนแล้วหายโดยไม่มีคำเตือน) · **Status:** Fixed in branch, verified @ `81d0bce` · **Found by:** QA, 2026-12-31 @ `f1c8e63`
- **Steps:** บิลเดิม ทำเครื่องหมายว่าเอจ่าย 100.00 แล้ว · แก้บิล → หน้าแจก → ปุ่ม "คน" → แตะ "เอ" → แตะ "เอ" อีกครั้งเพื่อเอากลับ
- **Actual:** เครื่องหมายจ่ายแล้วหาย เอเหลือ 0.00 ฉันกับบีกลายเป็นคนละ 150.00 และขึ้น "แจกครบ" สีเขียว · ไม่มีคำถามและไม่มีปุ่มเลิกทำ
- **Expected:** ถามก่อนเมื่อคนนั้นจ่ายคืนแล้ว มีรายการ หรือมีคูปอง (การเปลี่ยนคนจ่ายถามอยู่แล้ว) หรือมีเลิกทำที่คืนได้ครบ
- **Note:** test: `qa-bill-split.spec.ts` (`test.fail`)

## BUG-065 — An open editor overwrites changes made in another tab
- **Severity:** Medium (มีแถบ "ข้อมูลถูกอัปเดตจากแท็บอื่น" แต่ไม่บอกว่าจะเขียนทับ) · **Status:** Fixed in branch, verified @ `81d0bce` · **Found by:** QA, 2026-12-31 @ `f1c8e63`
- **Steps:** แท็บ 1 เปิดหน้าแก้บิลค้างไว้ · แท็บ 2 ทำเครื่องหมายจ่ายแล้ว (หรือลบบิล) · แท็บ 1 แก้ชื่อบิล
- **Actual:** เครื่องหมายจ่ายแล้วหาย หรือบิลที่ลบแล้วกลับมา
- **Expected:** แท็บ 1 ใช้ข้อมูลล่าสุดก่อนบันทึก และไม่สร้างบิลที่ถูกลบขึ้นมาใหม่
- **Note:** test: `qa-bill-split.spec.ts` (`test.fail`)

## BUG-066 — Device back button skips a step or leaves the page
- **Severity:** Low · **Status:** Fixed in branch, verified @ `81d0bce` · **Found by:** QA, 2026-12-31 @ `f1c8e63`
- **Steps:** (ก) สร้างบิลจนถึงสรุป แล้วกดย้อนของเครื่องไปเรื่อย ๆ · (ข) หน้าแจก แผ่น "ใครอยู่ในบิลนี้" เปิดอยู่ กดย้อนของเครื่อง
- **Actual:** (ก) สรุป → ใครจ่าย → ใครกินอะไร → สรุปอีกครั้ง ไม่ถึงหน้ารายการ · (ข) ออกไปหน้ารายการ · ข้อมูลไม่หายทั้งสองแบบ
- **Expected:** (ก) ถึงหน้ารายการ · (ข) ปิดแผ่นก่อน

## BUG-067 — Focus is lost after the people sheet closes
- **Severity:** Low · **Status:** Fixed in branch, verified @ `81d0bce` · **Found by:** QA, 2026-12-31 @ `f1c8e63`
- **Steps:** คีย์บอร์ดล้วน · บิลใหม่ → ไปแจกรายการ (แผ่นรายชื่อเปิดเอง) → เพิ่มชื่อ → Esc
- **Actual:** focus อยู่ที่ body ต้องกด Tab จากต้นหน้าใหม่ · ใช้งานต่อจนจบได้
- **Expected:** focus ไปที่ปุ่ม "คน" หรือหัวข้อหน้า

## BUG-068 — Undo of a deleted item can stop the bill from saving
- **Severity:** High (สิ่งที่แก้หายโดยไม่บอกว่าไม่ได้บันทึก) · **Status:** Fixed in branch, verified @ `bd9e09d` · **Found by:** QA, 2026-12-31 @ `81d0bce`
- **Steps:** บิลที่ชาเป็นของเอคนเดียว · ลบชา → เพิ่มส่วนลด → ของคนเดียว → คน → แตะ "เอ" ออก → เสร็จ → เลิกทำ · แก้ราคาปลาเป็น 500 → ไปหน้าหารบิล
- **Actual:** จอแสดงชาและราคา 500 แต่ในเครื่องยังเป็นบิลก่อนกดเลิกทำ การแก้หลังจากนั้นไม่ถูกบันทึกเลย · จอบอกแค่ "มีตัวเลขที่คิดต่อไม่ได้" · หน้าหารบิลนับยอดเก่าและขึ้น "ไม่มีค้าง"
- **Expected:** เลิกทำแล้วบันทึกได้ (ตัดส่วนของคนที่ไม่อยู่แล้ว) · ถ้าบันทึกไม่ได้ต้องบอกเสมอ
- **Note:** ทำได้ในแท็บเดียวด้วยการแตะห่างกัน 0.8 วินาที · เกิดเหมือนกันเมื่ออีกแท็บเอาคนออก แล้วแท็บนี้กดเลิกทำหรือเพิ่มคูปองให้คนนั้น · สาเหตุ: รายการอ้างถึงคนที่ไม่อยู่ในบิล ข้อมูลไม่ผ่านการตรวจ และ `update` คืน false เงียบ ๆ · test: `qa-bill-split-2.spec.ts`

## BUG-069 — Leaving with a field in error keeps the bill counted
- **Severity:** Medium (มีข้อความแดงที่ช่อง แต่หน้าหารบิลไม่เตือน) · **Status:** Fixed in branch, verified @ `bd9e09d` · **Found by:** QA, 2026-12-31 @ `81d0bce`
- **Steps:** บิลที่ยืนยันแล้ว → แก้บิล → พิมพ์เศษปัด `30.555` หรือจำนวน `1000` → ออกไปหน้าหารบิล
- **Actual:** เศษปัด 30.00 เดิมหายไปจากยอด · จำนวนบันทึกเป็น 100 · ยอดสุทธิในบิลหายจึงไม่ถูกเทียบ · บิลยังเป็นยืนยันแล้ว หน้าหารบิลไม่มีคำเตือน
- **Expected:** เก็บค่าที่ใช้ได้ล่าสุดก่อนเริ่มพิมพ์ หรือนับเป็นบิลที่แก้ค้าง
- **Note:** test: `qa-bill-split-2.spec.ts`

## BUG-070 — Tapping a dish twice loses its portions
- **Severity:** High (ยอดรอรับคืนเปลี่ยนโดยไม่มีคำเตือน) · **Status:** Fixed in branch, verified @ `bd9e09d` · **Found by:** QA, 2026-12-31 @ `81d0bce`
- **Steps:** ปลา 400.00 สัดส่วน ฉัน 1 : เอ 1 : บี 2 ยืนยันแล้ว · แก้บิล → หน้าแจก → เลือก "บี" (หรือ "ทุกคน") → แตะปลาสองครั้ง
- **Actual:** สัดส่วนเป็น 1:1:1 บีจาก 200.00 เหลือ 133.33 · บิลยังเป็นยืนยันแล้ว ไม่มีข้อความและไม่มีเลิกทำ (ตัวเลขใหม่เห็นได้ในแถบชื่อ)
- **Expected:** แตะกลับแล้วได้สัดส่วนเดิม หรือมีข้อความพร้อมเลิกทำ
- **Note:** test: `qa-bill-split-2.spec.ts`

## BUG-071 — Undo runs off the screen at 320 px and 200% text
- **Severity:** Low · **Status:** Fixed in branch, verified @ `bd9e09d` · **Found by:** QA, 2026-12-31 @ `81d0bce`
- **Steps:** จอ 320 ตัวอักษร 200% · เอาคนชื่อยาวออกจากบิล
- **Actual:** ปุ่ม "เลิกทำ" ในข้อความล้นขอบขวา (TH/EN) ยังกดได้
- **Expected:** ปุ่มอยู่ในจอทั้งปุ่ม

## BUG-072 — A number in error is dropped when its row closes
- **Severity:** Medium (เท่า BUG-069: มีข้อความแดงตอนพิมพ์ และแถวแสดงเลขเดิม แต่หลังปิดแถวไม่มีคำเตือน) · **Status:** Fixed in branch, verified @ `d797a9e` · **Found by:** QA, 2026-12-31 @ `bd9e09d`
- **Steps:** บิลที่ยืนยันแล้ว → แก้บิล → เปิดรายการ → พิมพ์ราคา `500.555` หรือจำนวน `1000` (ช่องแดง) → กด Enter ในช่องราคา หรือแตะรายการอื่น หรือกด "เพิ่มรายการ"
- **Actual:** แถวปิด ตัวเลขกลับเป็นค่าก่อนพิมพ์ บิลเป็นยืนยันแล้วอีกครั้ง หน้าหารบิลนับยอดเดิมและไม่เตือน
- **Expected:** แถวยังเปิดพร้อมข้อความแดง หรือบอกว่าไม่ได้ใช้ค่าที่พิมพ์
- **Note:** รายการใหม่ที่ยังไม่มีราคาไม่โดน เพราะยังเตือนว่าขาดราคา · test: `qa-bill-split-3.spec.ts` (`test.fail`)

## BUG-073 — A person added again gets the old portion
- **Severity:** Low (สัดส่วนใหม่เห็นได้ที่จานทันที) · **Status:** Fixed in branch, verified @ `d797a9e` · **Found by:** QA, 2026-12-31 @ `bd9e09d`
- **Steps:** ปลา 1:1:2 → เลือก "บี" แตะปลาเพื่อเอาออก → เอาบีออกจากบิล → เพิ่มบีกลับ → แตะปลา
- **Actual:** บีได้ 2 ส่วน · **Expected:** เริ่มที่ 1 ส่วน เหมือนคนที่เพิ่งเพิ่ม
- **Note:** test: `qa-bill-split-3.spec.ts` (`test.fail`)

## BUG-074 — A message covers the names and their amounts
- **Severity:** Low (หายเองในราว 6.5 วินาที) · **Status:** Fixed in branch, verified @ `d797a9e` · **Found by:** QA, 2026-12-31 @ `bd9e09d` (ตัวสุ่มกด)
- **Steps:** มือถือ 360 × 640 บิล 2 รายการ หรือ 375 × 812 บิล 4 รายการ → หน้าแจก → "หารเท่ากันทุกคน"
- **Actual:** ข้อความทับแถบชื่อ มองไม่เห็นยอดที่เพิ่งเปลี่ยนและแตะชื่อไม่ได้ · **Expected:** ไม่ทับกัน
- **Note:** หลังแก้ ข้อความไม่ทับชื่อแล้ว แต่ทับรายการอาหารใบล่างได้จนกว่าจะหาย (ไม่เกิน 6.5 วินาที ยอดไม่เปลี่ยน) · test: `qa-bill-split-3.spec.ts` (`test.fail`)

## BUG-075 — "Not saved" does not say what to do
- **Severity:** Low (แถบเตือนด้านบนหน้ามีปุ่ม "ส่งออกข้อมูล" แต่พ้นจอได้เมื่อเลื่อนลง) · **Status:** Fixed in branch, verified @ `d797a9e` · **Found by:** QA, 2026-12-31 @ `bd9e09d`
- **Actual:** TH "พื้นที่เก็บข้อมูลในเครื่องเต็มหรือถูกปิด จึงบันทึกไม่ได้" · EN "Not saved. Storage on this device is full or blocked."
- **Expected:** บอกขั้นต่อไป เช่น "ยังไม่ได้บันทึก พื้นที่ในเครื่องเต็ม อย่าเพิ่งปิดหน้านี้ ลบไฟล์ที่ไม่ใช้แล้วแก้อีกครั้ง"
- **Note:** ข้อความ "ค่านี้ใช้กับบิลไม่ได้ จึงไม่ได้บันทึก บิลกลับเป็นก่อนแก้" เข้าใจได้ทั้ง TH และ EN

## BUG-076 — The same slip can be saved twice from two tabs
- **Severity:** High (รายจ่ายนับซ้ำโดยไม่มีคำเตือน) · **Status:** Fixed in branch `889466a`, รอ QA ตรวจซ้ำ · **Found by:** QA, 2027-01-01 @ `d797a9e`
- **Steps:** ตั้งค่าดึงสลิปแล้ว มีสลิปใหม่ 1 ใบ · เปิดแอปสองแท็บ รอจนทั้งสองแท็บขึ้น "พบสลิปใหม่ 1 ใบ" · แท็บ 1 ยืนยันและบันทึก · กลับไปแท็บ 2 → ตรวจยอด → ยอดตรง → บันทึก
- **Actual:** แท็บ 2 ยังขึ้น "พบสลิปใหม่ 1 ใบ" หน้าตรวจไม่บอกว่าซ้ำ · บันทึกได้ 2 รายการ รายจ่าย 245.00 เป็น 490.00 · มีแค่แถบ "ข้อมูลถูกอัปเดตจากแท็บอื่น"
- **Expected:** แท็บ 2 เอาใบนั้นออก หรือขึ้นว่าซ้ำก่อนให้ยืนยัน
- **Note:** ตรวจซ้ำครั้งเดียวตอนอ่านเสร็จ ไม่ตรวจอีกเมื่อรายการเปลี่ยนหรือตอนบันทึก · เดิมต้องเลือกรูปเดียวกันเองทั้งสองแท็บ ตอนนี้แค่เปิดแท็บค้างไว้ก็เกิด · test: `qa-omx-066b.spec.ts` (`test.fail`)

## BUG-077 — Home looks frozen while the reader loads
- **Severity:** Medium (ผู้ใช้เคยแจ้งว่าดูเหมือนค้าง) · **Status:** Fixed in branch `9c1477a`, รอ QA ตรวจซ้ำ · **Found by:** QA, 2027-01-01 @ `d797a9e`
- **Steps:** เครื่องที่ยังไม่เคยโหลดตัวอ่าน หรือเน็ตช้า · ตั้งค่าดึงสลิป → เริ่มดึง → ดูหน้าหลัก
- **Actual:** "กำลังอ่านยอดใบที่ 1 จาก 3" แถบ 0% นิ่งได้ถึง 60 วินาที ไม่มีอะไรขยับ ไม่บอกว่ากำลังโหลด · หน้าเพิ่มสลิปบอกถูก ("กำลังโหลดโมเดลภาษา ~8 MB" และแถบวิ่ง)
- **Expected:** หน้าหลัก ตั้งค่า และหน้าโฟลเดอร์บอกว่ากำลังโหลด และมีสิ่งที่ขยับ เหมือนหน้าเพิ่มสลิป
- **Note:** test: `qa-omx-066b.spec.ts` (`test.fail`)

## BUG-078 — A slow download of the reader is cut off after 60 seconds
- **Severity:** Medium (เน็ตช้ามากอ่านไม่ได้เลย ก่อนมีการตัดเวลายังรอจนเสร็จได้) · **Status:** Fixed in branch `55efb50`, รอ QA ตรวจซ้ำ · **Found by:** QA, 2027-01-01 @ `d797a9e`
- **Steps:** ล้าง cache · จำกัดความเร็วไฟล์ `tesseract/` ที่ 16 KB/วินาทีต่อไฟล์ (ราว 128 kbps) · อัปโหลด 2 ใบ
- **Actual:** ทั้งสองใบ "อ่านนานเกินไปจึงหยุดใบนี้ไว้" ทั้งที่ไฟล์ยังโหลดอยู่ตลอด · ไฟล์ `eng` ถูกตัดกลางทาง ลองใหม่จึงเริ่มจากศูนย์
- **Expected:** ไม่ตัดขณะที่ยังโหลดได้อยู่
- **Note:** tesseract.js แจ้งความคืบหน้าเฉพาะเมื่อแต่ละไฟล์เริ่มและเสร็จ ไม่แจ้งระหว่างโหลด · ที่ 50 KB/วินาทีโดยไม่บีบอัด ใบแรกถูกตัด ใบที่สองผ่าน · ยังไม่มี test อัตโนมัติ

## BUG-079 — A damaged image comes back as a new slip every time
- **Severity:** Medium (ติด ไม่มีทางออกในแอปนอกจากปิดการดึง) · **Status:** Fixed in branch `0cb68b7`, รอ QA ตรวจซ้ำ · **Found by:** QA, 2027-01-01 @ `d797a9e`
- **Steps:** มีรูปที่เปิดไม่ได้ในโฟลเดอร์ที่ติ๊ก · เปิดแอป → "ดูใบที่อ่านไม่ได้" · ปิดแล้วเปิดแอปใหม่
- **Actual:** ขึ้น "พบสลิปใหม่ 1 ใบ" ทุกครั้ง · หน้าเพิ่มสลิปมีแค่ "ลองใหม่" กับ "กรอกเอง" เอาออกไม่ได้ และกินที่ในคิว 20 ใบ · กรอกเองแล้วก็ยังกลับมา
- **Expected:** มีปุ่มเอาออกที่จำไว้ และแถบไม่เรียกใบที่อ่านไม่ได้ว่าสลิปใหม่
- **Note:** test: `qa-omx-066b.spec.ts` (`test.fail`)

## BUG-080 — A skip is forgotten when another tab is open
- **Severity:** Low (ยอดไม่เปลี่ยน ต้องข้ามอีกครั้ง) · **Status:** Fixed in branch `84c01cd`, รอ QA ตรวจซ้ำ · **Found by:** QA, 2027-01-01 @ `d797a9e`
- **Steps:** สองแท็บ มีสลิปใหม่ 2 ใบ · แท็บ 1 ข้าม 1 ใบ · กลับไปแท็บ 2 แล้วปิด · เปิดแอปใหม่
- **Actual:** พบ 2 ใบ · **Expected:** พบ 1 ใบ
- **Note:** แต่ละแท็บเขียนประวัติของตัวเองทับทั้งก้อน · test: `qa-omx-066b.spec.ts` (`test.fail`)

## BUG-081 — "More in your folders" counts slips already saved
- **Severity:** Low · **Status:** Fixed in branch `25b5393`, รอ QA ตรวจซ้ำ · **Found by:** QA, 2027-01-01 @ `d797a9e`
- **Steps:** อัปโหลดเองและบันทึก 5 ใบ · เชื่อมโฟลเดอร์ที่มี 5 ใบนั้นกับใบใหม่ 22 ใบ
- **Actual:** "เหลืออีก 7 ใบ" · **Expected:** "เหลืออีก 2 ใบ" (หรือบอกว่า "ไม่เกิน 7 ใบ")
- **Note:** ใบเดิมไม่ถูกดึงซ้ำ ผิดแค่ตัวเลข · test: `qa-omx-066b.spec.ts` (`test.fail`)

## BUG-090 — Two manual entries saved at the same instant in two tabs: one is lost

- **Severity:** Low. The two saves must be within about 15 ms of each other, which one person cannot do by hand.
- **Steps:** Open "add by hand" in two tabs, fill in both, and save both with a script at the same time.
- **Result:** One transaction is stored. Lost 8 of 8 at 0 ms apart, 0 of 40 at about 15 ms or more.
- **Expected:** Both are stored.
- **Cause:** Only saving slips uses `withTabLock`. Manual entry (`addMany` from the form) does not; edit, delete, undo and import do not either (read in the code, not reproduced).
- **Test:** `tests/e2e/qa-omx-066b-tabs.spec.ts` (`test.fixme`).
