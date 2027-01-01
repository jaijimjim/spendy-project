# 01 — Product Backlog: Spendy Money (MVP_0001) — เดิมชื่อ Omnitrix Money

> Owner: PO/PM · Last updated: 2026-12-30 (แบบบอร์ดรอบ 4 อนุมัติแล้ว) · Version: **v18** (31 ธ.ค.: epic E11 หารบิล, OMX-076–086, FB-023) · ก่อนหน้า **v17** (31 ธ.ค.: เตรียม Sprint 4, + BUG-047 AC, OMX-075)
> **v15 (2026-12-30):** ผู้ใช้อนุมัติแบบบอร์ด 4 แท็บรอบ 4 → OMX-067 Done, OMX-068–074 Ready **ทำขนานนอก commit S3** หลัง bug High ของแอป · เพิ่ม lane "รอฉัน" + ส่งกลับ To do, เลข ticket กดได้ทุกหน้า, ถัดไปใน sprint นี้ · ข้อมูล ticket = `board/tickets.json`
> **v14 (2026-12-30):** ผล QA PR #5 — 062 รับ AC ครบแต่ DoD #1/#3 ยังขาด · 058 ยังไม่รับ (AC4, BUG-039) · 060b ไม่ผ่าน (BUG-036 High) · แผน BUG-037/038/039 ใน `sprints/sprint-3/02-sprint-planning.md` §10 · แบบ **066b อนุมัติแล้ว** → แก้ AC1b/1d/2 · OMX-067–074 ตามแบบรอบ 2 (รออนุมัติ) · 070 2 → 3 pts รวมบอร์ด v2 = 21 pts
> **v13 (2026-12-30, FB-020):** epic **E10 Team tools** + **OMX-067–074** (20 pts) board 4 แท็บ + แก้ prompt ของ sub-agent · ทั้งหมด `backlog` รออนุมัติดีไซน์ · เสนอ S4 = 067–070, 073 (12) และ S5 = 071, 072, 074 (8) · 066b ยังเป็นอันดับ 1 ของ S4 · S3 ไม่เปลี่ยน
> **v12 (2026-12-30, Sprint 3 scope change — FB-019):** ผู้ใช้**เลิก Google Photos** และต้องการ "ไม่เลือก แต่ sync รูปเองเลย" → **OMX-003a/003b/041 → Won't (removed by user decision)** (ออกจาก stretch, UQ3/B2 ปิด) · OMX-004 superseded · ใหม่ **OMX-065** ถอด Google Photos (Must, 2, **S3**, In Progress) · **OMX-066a** spike sync โฟลเดอร์ในเครื่อง (`showDirectoryPicker`, Must, 2, **S3**, gate) · **OMX-066b** ฟีเจอร์ sync (Must, PO est. 5, **S4 candidate #1**) · **sync สถานะจริง:** 060a/061/064 **Done** (QA pass + PR #4 merge 17 ธ.ค. + deploy `50090502343` + post-deploy `50092267414` ✓) · 062/058/060b **In QA** (PR #5 merge + deploy 22 ธ.ค. `50947880917` / post-deploy `50949019990` ✓ แต่ยังไม่ผ่าน QA ของทีม) · 043 To Do (Delay — session ผู้ใช้ไม่เกิด) · **commit S3 20 → 24** (+065 +066a ใช้ buffer hotfix ~4 ที่ไม่ได้ใช้) · Done 6/24
> **v11 (2026-12-16, Sprint 3 Planning):** commit `S3` = **20 pts** (= velocity S2 24 − buffer hotfix ~4): 061 2 · 064 2 (Dev เริ่ม 16 ธ.ค. — In Progress) · 060a 2 · 062 2 · 058 4 · 060b 5 · 043 3 · stretch `S3-stretch` = 063, 029, 046, 040 (+ 003a/b, 041 เมื่อ B2 ปิด) · 045/055/056/057/039 → **S4 candidate** · **ผู้ใช้ยังไม่ตอบ U1–U7/DQ1–DQ6 → ใช้สมมติฐาน** (ยืนยันยอดทุกใบ, ปุ่มธีม, icon + tint 6 กลุ่มตาม audit, มือเดียว, Google Photos = "Not configured" ใน UAT, re-test + push approval = session ~21:00 คืน 16 ธ.ค., 043 = session ~21:00 Day 4) — ดู `sprints/sprint-3/02-sprint-planning.md` §2
> **v10 (2026-12-15, ปิด Sprint 2):** PR #3 merge (`f2d6983`) → Deploy `49586718209` ✓ → post-deploy `49588307837` ✓ · **PO accept → Done:** 028, 048, 051, 049, 050a, 050b, 053, 054 (049/050a/053/054 มี follow-up: ผู้ใช้ re-test FB-011/FB-017 บน live → ปิด BUG-009/010/011/013) · **Sprint 1 92 pts → Done** (048 AC4) + tag `v0.1.0-uat` · Sprint 2 velocity **24/29** · **043 (3), 029 (2) → S3 carry-over** · **OMX-059 = spike Done** → แตกเป็น **OMX-060a** (2, Must High) · **060b** (5) · **061** (2, BUG-019) · **062** (2, รวม OMX-047) · **063** (1) · **OMX-058 3 → 4** (+icon/สีกลุ่ม) · ใหม่ **OMX-064** (2, BUG-020/021) · Sprint 3 = ข้อเสนอใน `sprints/sprint-3/00-grooming-agenda.md` (ยังไม่ commit) · Sprint Report `sprints/sprint-2/06-sprint-report.md`
> **v9 (2026-12-14):** ผู้ใช้ตอบ UQ7/UQ8 (FB-015 Closed) → หมวดใหม่ "บริจาค / Donation" (r10) + "ท่องเที่ยว / Travel" (r14) = **OMX-058** (3, Should, **S3 candidate** — Sprint 2 เต็ม 29) · gate category Sprint 2 ขยายเป็น **≥ 9/14** ใบที่หมวดชัด (050a AC10c) · r08 payee ว่าง = ผู้ใช้ยืนยัน (049 AC10) · FB-016 Closed (S25 Ultra อัปโหลดหลายรูปได้) · FB-017 (live ยอดผิด 4/5 สลิป make) → merge เข้า 053/050a/050b ใน PR #3
> **v8 (2026-11-23, Sprint 2 Day 1 บ่าย — scope change หลัง OMX-042 n = 16):** UQ4 ปิด — สลิปจริง 16 ใบ (make 9 · K PLUS 6 · Krungthai 1) เก็บ local-only/git-ignored, commit เฉพาะ redacted OCR text (`tests/fixtures/real-slips`) · **OMX-042 → Done** (PO accept; bank mix + AC4 → OMX-057) · triage BUG-011…015 (FB-014): ใหม่ **OMX-053** amount robustness (2, High, S2) · **OMX-054** month `w.g.` (1, S2) · OMX-055 spike amount split (2, S3) · OMX-056 secondary fields (3, S3) · OMX-057 real-slip round 2 (2, S3) · re-estimate **049 3→5** (ทุกแอป), **050b 2→3** (+Rabbit/transport), **048 2→3** (`post-deploy.yml`) · 040/045/046 → S3 · AC บนสลิปจริงของ 049/050a/050b/053/054 วัดด้วย `realSlips.test.ts` (gate: payee ≥ 12/16, category ใบชัด ≥ 60%, amount ยอดผิด 0, date 16/16) · 039 + AC5 (โอนเข้าบัญชีตัวเอง) · commit **26 → 29** · ดู `sprints/sprint-2/02-sprint-planning.md` §9
> **v7 (2026-11-23, Sprint 2 Planning):** **B3 ปิดแล้ว** — repo public `spendy-project`, Pages Source = GitHub Actions, run `45208481550` (commit `6ebe779`) เขียวทุก job รวม Deploy · live https://jaijimjim.github.io/spendy-project/ · Sprint 2 commit **26 pts** (Sprint = `S2`): 052, 028, 048, 051, 049, 050a, 050b, 043, 042, 029, 040, 045, 046 · stretch `S2-stretch` = 003a/003b, 041 (B2, UQ3 ยังไม่ยืนยัน) · 044 conditional · DoR ของ 049/050a/050b = ✓ ภายใต้สมมติฐาน **UQ1 = synthetic OCR text** · URL ใน AC ของ 028/048 เปลี่ยนเป็น `spendy-project` · ดู `sprints/sprint-2/02-sprint-planning.md`
> **v6 (2026-11-23):** FB-013 → **OMX-052** rename เป็น Spendy Money + repo `spendy-project` (public) · 1 pt · Done ในโค้ด รอ deploy · ปลด B3 ได้เมื่อผู้ใช้ตั้ง Pages Source = GitHub Actions
> v5 (2026-11-23, Sprint 2 Grooming): estimate สุดท้าย (planning poker) · OMX-050 แตกเป็น **OMX-050a** (precedence + คำอาหารไทย, 3) / **OMX-050b** (fuzzy Lazada/Shopee, 2) · item ใหม่ **OMX-051** payee measurement enabler (2) แยกจาก OMX-049 (3) · Designer D1 → OMX-049 AC6, D2 + `aria-describedby` → OMX-050a AC6 · D3 → parked, D4 = OMX-035 คง Won't · §4 weak-tier rule ยืนยันแล้ว · OMX-045 = option A · OMX-039/047 เลื่อนไป Sprint 3 · §9 อัปเดตตาม grooming · ดู `sprints/sprint-2/01-grooming-minutes.md`
> v4 (2026-11-23): เพิ่ม **OMX-049** (BUG-009 recipient ใต้ลูกศร ↓ บนสลิป KBank/K PLUS) และ **OMX-050** (BUG-010 category precedence + fuzzy keyword Lazada/Shopee) จาก FB-011 (สลิปจริง 3 ใบ) · OMX-028 เปลี่ยน blocker จาก B1 → **B3** (Pages ยังไม่เปิด, repo private — FB-012) · อัปเดต §6 overview และ §9 candidate list · estimate ของ item ใหม่เป็นของ PO รอทีมยืนยันใน grooming (`sprints/sprint-2/00-grooming-agenda.md`)
> v3 (2026-11-13): หลัง Sprint 1 Review + Retrospective — OMX-040 – OMX-048, status `Accepted (pending deploy)`
> Story points: Fibonacci 1, 2, 3, 5, 8 (ตกลงร่วมกันใน grooming ตาม estimate ของ Dev) · ดู `sprints/sprint-1/01-grooming-minutes.md`, `04-sprint-review.md`, `05-retrospective.md`
> Status values: `New` · `Ready` · `In Progress` · `In Review` · `In QA` · `Accepted (pending deploy)` · `Done` · `Blocked` · `Deferred`
> `Accepted (pending deploy)` = PO accepted at Sprint Review, all AC verified on the local production build. The only open DoD items are merge on GitHub, QA on the Pages build and final PO acceptance there. The item moves to `Done` after the post-deploy smoke passes (charter §6)
> Priority: **M**ust / **S**hould / **C**ould / **W**on't (this release)
> Sprint: `S1` = committed in Sprint 1 · `S1-stretch` = stretch (ลำดับตาม Sprint Planning) · `S2` = committed in Sprint 2 · `S2-stretch` = stretch Sprint 2 · `S3` = committed in Sprint 3 · `S3-stretch` = stretch Sprint 3 · `S4 candidate` · `—` = ยังไม่วางแผน

---

## 1. Product Vision

> **สำหรับ** คนทำงานในประเทศไทยที่รับเงินเดือนและโอนจ่ายผ่าน mobile banking เป็นประจำ
> **ที่** ไม่มีเวลาจดรายรับ–รายจ่ายเองทุกครั้ง แต่มีรูปสลิปสะสมอยู่ในมือถือ/Google Photos
> **Omnitrix Money** คือ web app สองภาษา (TH/EN) ที่ **อ่านรูปสลิปแล้วบันทึกรายรับ–รายจ่ายให้อัตโนมัติ** พร้อมจัดหมวดหมู่และสรุปเป็นรายเดือน
> **ต่างจาก** แอปบัญชีทั่วไปที่ต้องกรอกเอง หรือแอปที่ต้องส่งข้อมูลการเงินขึ้น server
> **ผลิตภัณฑ์ของเรา** ทำ OCR ในเบราว์เซอร์ทั้งหมด ข้อมูลอยู่ในเครื่องผู้ใช้ เปิดใช้ได้ทันทีจากลิงก์ ไม่ต้องสมัครสมาชิก

**MVP success metrics** (วัด 3 ระดับ: parser บน golden OCR-text = CI gate · end-to-end บน synthetic slip images = benchmark report · real-world บน calibration set = UAT)
- **Amount** ถูกต้องโดยไม่ต้องแก้: ≥ 80% (synthetic), ≥ 95% (golden text)
- **Type** (รายรับ/รายจ่าย) ถูกต้อง: ≥ 90% (synthetic), ≥ 98% (golden text)
- **Category** ถูกต้อง: ≥ 60% (synthetic), ≥ 95% (golden text)
- ผู้ใช้ใหม่บันทึกรายการแรกจากสลิปได้ภายใน 2 นาที (≥ 80% ของผู้ร่วม UAT)
- Web app เข้าถึงได้จากภายนอกผ่าน `https://jaijimjim.github.io/omnitrix-project/`

## 2. Personas

| Persona | Profile | Goals | Pain points |
|---|---|---|---|
| **P1 — "ฝน" พนักงานออฟฟิศ** (28, กรุงเทพฯ) | รับเงินเดือนผ่านธนาคาร ได้สลิปเงินเดือนเป็นรูป/ไฟล์, โอนจ่ายค่าอาหาร ค่าเช่า ผ่าน K PLUS ทุกวัน | รู้ว่าเดือนนี้ใช้เงินไปกับอะไร เหลือเท่าไร | ขี้เกียจจดเอง, สลิปกระจัดกระจายใน Google Photos |
| **P2 — "Mike" expat / ใช้ภาษาอังกฤษ** (35) | ทำงานในไทย ใช้ SCB EASY อ่านภาษาไทยได้จำกัด | ใช้งาน UI ภาษาอังกฤษ แต่สลิปเป็นภาษาไทย | แอปไทยส่วนใหญ่ไม่มี EN, ไม่เข้าใจสลิป |
| **P3 — "ป้าแดง" ฟรีแลนซ์/ค้าขาย** (45) | รายรับไม่สม่ำเสมอ บางส่วนเป็นเงินสด ใช้มือถือเป็นหลัก | กรอกรายการเงินสดเองได้ง่าย ดูภาพรวมรายเดือน | ตัวหนังสือเล็ก, ขั้นตอนเยอะ, กลัวข้อมูลหลุด |

## 3. Domain Rules (ใช้ร่วมกันทุก story — ตกลงใน Grooming)

| # | Rule |
|---|---|
| R1 | **Money** เก็บและคำนวณเป็น **integer satang** (`amountSatang`, เช่น 1,250.50 บาท = `125050`); แสดงผลด้วย `Intl.NumberFormat` 2 ทศนิยม; ห้ามใช้ float ในการรวมยอด |
| R2 | **Date** เก็บเป็น string `YYYY-MM-DD` (ค.ศ.) และ `time` เป็น `HH:mm` (optional) ตามเวลา **Asia/Bangkok**; "วันนี้", "เดือนปัจจุบัน", "วันที่ในอนาคต" คำนวณใน timezone `Asia/Bangkok` เสมอ (ไม่ขึ้นกับ timezone เครื่อง); ห้าม parse ด้วย `new Date('YYYY-MM-DD')` |
| R3 | **Thai date parsing**: วันที่ตัวเลขเป็น **dd/mm/yyyy เสมอ**; ปี 4 หลัก ≥ 2400 = พ.ศ. (ลบ 543); ปี 2 หลักในบริบทไทย = 25xx พ.ศ., ในบริบทอังกฤษล้วน = 20xx ค.ศ.; ช่วงที่ยอมรับ = ไม่เกินวันนี้ และไม่ย้อนหลังเกิน 5 ปี |
| R4 | **Text normalization** ก่อน parse ทุกครั้ง: Unicode NFC, `ํา` → `ำ`, ลบ zero-width chars, ยุบช่องว่างซ้ำ, ตัวเลขไทย `๐–๙` → `0–9`; matching keyword ไม่สนตัวพิมพ์ และใช้ word boundary สำหรับคำภาษาอังกฤษ |
| R5 | **Confidence model** (นิยามเดียว ใช้ใน 006/007/008/010/012): **High** = strong keyword ของประเภทเดียวและ field ที่เกี่ยวข้องถูกดึงได้ · **Medium** = มีแต่ weak keyword หรือเจอ keyword ของทั้งสองประเภท · **Low** = ไม่ match (ใช้ค่า default). UI แสดง badge เฉพาะ Medium/Low |
| R6 | **Rules data**: keyword/weight/priority ทั้งหมดอยู่ใน data file เดียว `src/domain/slip/categories.rules.ts` (typed) พร้อม table-driven unit tests *(path updated v3, K2)* |
| R7 | **Test data**: QA เป็นเจ้าของ fixtures — Layer A golden OCR-text (CI gate), Layer B synthetic slip PNG (benchmark, commit ใน repo), Layer C real slips ปิดข้อมูล (private, ห้าม commit) |
| R8 | **Storage**: envelope เดียว `localStorage['omx.v1'] = {version, transactions, settings}` เขียนแบบ atomic; ไม่เก็บรูปเต็ม; `rawText` ตัดที่ 500 ตัวอักษร |
| R9 | **Image limits**: JPG/PNG/WebP (ตรวจทั้ง MIME และ file signature), ≤ 10 MiB (10,485,760 bytes) ต่อไฟล์, คิวรวมไม่เกิน 20 รายการ; ก่อน OCR ย่อให้ด้านยาว ≤ 2,000 px |

## 4. Category List (Category taxonomy v1)

| ID | TH | EN | Type | ตัวอย่าง keyword (data file R6) |
|---|---|---|---|---|
| `food` | อาหารและเครื่องดื่ม | Food & Drink | Expense | ร้านอาหาร, ข้าว, ก๋วยเตี๋ยว, cafe, coffee, Starbucks, Café Amazon, GrabFood, LINE MAN, foodpanda, 7-Eleven |
| `transport` | การเดินทาง | Transport | Expense | BTS, MRT, Grab (ไม่ใช่ GrabFood), Bolt, taxi, ทางด่วน, Easy Pass, ปตท/PTT, Shell, Bangchak, น้ำมัน |
| `shopping` | ช้อปปิ้ง | Shopping | Expense | Shopee, Lazada, Central, Big C, Lotus's, Makro, Uniqlo, เสื้อผ้า |
| `bills` | ค่าบิลและสาธารณูปโภค | Bills & Utilities | Expense | การไฟฟ้า, MEA, PEA, การประปา, MWA, PWA, AIS, TrueMove, dtac, 3BB, internet, บัตรเครดิต |
| `housing` | ที่อยู่อาศัย/ค่าเช่า | Housing/Rent | Expense | ค่าเช่า, หอพัก, คอนโด, ค่าส่วนกลาง, นิติบุคคล, apartment, rent |
| `health` | สุขภาพ | Health | Expense | โรงพยาบาล, คลินิก, ร้านยา, pharmacy, Boots, Watsons, dental, fitness |
| `entertainment` | บันเทิง | Entertainment | Expense | Netflix, Spotify, YouTube, Major, SF Cinema, เกม, Steam, คอนเสิร์ต |
| `education` | การศึกษา | Education | Expense | โรงเรียน, มหาวิทยาลัย, ค่าเทอม, คอร์ส, course, tuition, หนังสือ |
| `transfer` | โอนให้บุคคล | Transfer to person | Expense | ผู้รับมีคำนำหน้าบุคคล (นาย/นาง/นางสาว/น.ส./Mr./Mrs./Ms./Miss) และไม่ match ร้านค้า/บิล/บริษัท |
| `salary` | เงินเดือน | Salary | Income | สลิปเงินเดือน, Payslip, เงินได้สุทธิ, Net Pay (strong) · เงินเดือน, รายได้, Salary, รายการหัก (weak) |
| `other_income` | รายรับอื่น ๆ | Other income | Income | รับเงิน, ได้รับเงิน, เงินเข้า, รับโอน, You received, Money received, โบนัส, คืนเงิน |
| `other` | อื่น ๆ | Other | Expense | default เมื่อไม่ match หมวดใด |

> Conflict resolution (ตกลงแล้ว): "longest keyword match wins" ภายใน field เดียวกัน → `GrabFood` ชนะ `Grab`, `Café Amazon` ชนะ `PTT`, `Central Food Hall` ชนะ `Central`
>
> *(v5 — **confirmed** ใน Sprint 2 grooming, implement ใน OMX-050a)* **คำบอกประเภทธุรกรรม** (transaction-type phrase) เช่น "จ่ายบิล", "ชำระบิล", "ชำระเงิน", "โอนเงิน", "Bill Payment" อยู่ใน **weak tier** แยก — ใช้ได้ก็ต่อเมื่อไม่มี keyword ร้านค้า/biller/แบรนด์ match ที่ใดเลย · ชื่อร้าน/biller มีน้ำหนักกว่าเสมอ ("จ่ายบิล" + "ไก่ย่าง" → `food`) · "จ่ายบิล" เดี่ยว ๆ = `bills` confidence **Medium** · precedence: payee → payeeExtra → memo → person → text (strong) → weak tier → `other`
> *(v5)* **Fuzzy keyword** (OMX-050b): เฉพาะ keyword ที่ flag `fuzzy: true` และยาว ≥ 5 ตัวหลัง fold; folding ทำใน matcher เท่านั้น ไม่เปลี่ยนข้อความที่เก็บ

## 5. Epics

| Epic | Name | Goal |
|---|---|---|
| **E1** | Slip Import | นำรูปสลิปเข้าแอปจากเครื่องหรือ Google Photos |
| **E2** | OCR & Smart Extraction | อ่านสลิป ดึงข้อมูล แยกประเภท/หมวดหมู่อัตโนมัติ |
| **E3** | Review & Manual Entry | ผู้ใช้ตรวจ/แก้ไขก่อนบันทึก และกรอกรายการเอง |
| **E4** | Transaction Management | ดู ค้นหา กรอง แก้ไข ลบ รายการ |
| **E5** | Dashboard & Insights | สรุปรายเดือน หมวดหมู่ และแนวโน้ม |
| **E6** | Data & Persistence | เก็บข้อมูลในเครื่อง สำรอง/กู้คืน/ส่งออก |
| **E7** | Platform, i18n & UX Quality | TH/EN, responsive, a11y, empty/error states, deploy |
| **E8** | Non-functional Requirements | Performance, privacy, security |
| **E9** | Future | ฟีเจอร์ถัดไปหลัง Sprint 1 |
| **E10** | Team tools *(v13)* | Spendy board และการจัดการ sub-agent (ไม่ใช่ส่วนของแอป) |
| **E11** | หารบิล *(v18)* | ถ่ายหรือใส่บิล หารตามที่กิน สรุปยอดเป็นกลุ่ม และรวมส่วนของเราเข้ารายจ่าย |

## 6. Backlog Overview

| ID | Epic | Title | Priority | Pts | Status | Sprint |
|---|---|---|---|---|---|---|
| OMX-001 | E1 | Upload slip images (multi-file picker) | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-002 | E1 | Drag & drop upload | Should | 2 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #1 |
| OMX-003a | E1 | Google Photos: sign-in & open Picker | Won't | ~~5~~ | *(v12)* **Won't — removed by user decision 30 ธ.ค. (FB-019)** · โค้ดที่ทำแล้วถอดใน OMX-065 | — |
| OMX-003b | E1 | Google Photos: poll, download & queue | Won't | ~~3~~ | *(v12)* **Won't — removed by user decision 30 ธ.ค. (FB-019)** | — |
| OMX-004 | E1 | Google Photos "not configured" & auth error states | Must | 2 | Done (15 ธ.ค. 69) · *(v12)* **Superseded** — ถอดใน OMX-065 (FB-019) | S1 |
| OMX-005 | E2 | In-browser OCR with progress (queue) | Must | 5 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-006 | E2 | Auto-detect transaction type (income / expense) | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-007 | E2 | Extract amount | Must | 5 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-008 | E2 | Extract date & time (Thai/BE formats) | Must | 5 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-009 | E2 | Extract recipient / sender / memo / bank | Should | 5 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #8 |
| OMX-010 | E2 | Auto-categorize slip (rule-based) | Must | 5 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-011 | E2 | Duplicate slip detection | Should | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #7 |
| OMX-012a | E3 | Review: editable list, validation, save/discard | Must | 5 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-012b | E3 | Review: image viewer, raw text, leave-guard, flags | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-013 | E3 | Manual income/expense entry form | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-014 | E4 | Transaction list | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-015 | E4 | Filter & search transactions | Should | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #2 |
| OMX-016 | E4 | Edit & delete transaction | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-017 | E5 | Month selector | Must | 2 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-018 | E5 | Monthly summary (income / expense / balance) | Must | 2 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-019 | E5 | Category breakdown chart (horizontal bar) | Should | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #3 |
| OMX-020 | E5 | Monthly trend chart | Should | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #4 |
| OMX-021 | E6 | Persist data in localStorage | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-022 | E6 | JSON backup export / import | Should | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #5 |
| OMX-023 | E6 | CSV export | Should | 2 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #6 |
| OMX-024 | E7 | TH / EN language switch | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-025 | E7 | Mobile-first responsive layout & navigation | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-026 | E7 | Empty states & error handling | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-027 | E7 | Accessibility (WCAG 2.1 AA) | Must | 3 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-028 | E7 | Deploy to GitHub Pages via GitHub Actions | Must | 3 | **Done** (v10 — AC1 run `45218667703`, deploy `49586718209`) | S2 |
| OMX-029 | E8 | NFR — Performance budget | Should | 3 | Ready — *(v10)* AC1 ✓ บน live (LCP 0.76 s); เหลือ AC3/AC5 บนอุปกรณ์อ้างอิง (remaining 2) · *(v11)* วัดใน session อุปกรณ์ U-2 ถ้ามีเวลา | **S3-stretch #2** |
| OMX-030 | E8 | NFR — Privacy: images stay in the browser | Must | 2 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1 |
| OMX-031 | E8 | NFR — Security & configuration hygiene | Should | 2 | Done (15 ธ.ค. 69 — ยืนยันบน Pages ผ่าน OMX-048) | S1-stretch #10 |
| OMX-032 | E9 | Cloud sync & login | Won't | — | Deferred | — |
| OMX-033 | E9 | Budgets & overspend alerts | Won't | — | Deferred | — |
| OMX-034 | E9 | PDF payslip import | Won't | — | Deferred | — |
| OMX-035 | E9 | Learn custom category rules from user corrections | Won't | — | Deferred | — |
| OMX-036 | E9 | Recurring transactions | Won't | — | Deferred | — |
| OMX-037 | E9 | Installable PWA / offline mode | Won't | — | Deferred | — |
| OMX-038 | E9 | HEIC/HEIF image support | Won't | — | Deferred | — |
| OMX-039 | E2 | Detect received transfers via owner name/account (Settings) | Could | 3 | New — deferred (needs Designer spec M + 049/050b) · *(v8)* + own-account transfer (BUG-014 r08) | S4 candidate |
| OMX-040 | E2 | Robust Thai-digit amount extraction (BUG-007) | Could | 2 | Ready — *(v8)* moved out of Sprint 2 (scope change) | S3-stretch #4 |
| OMX-041 | E1 | Google Photos per-item Failed row + Retry (K1) | Won't | ~~2~~ | *(v12)* **Won't — removed by user decision 30 ธ.ค. (FB-019)** | — |
| OMX-042 | E2 | Real-slip accuracy measurement (Layer C + UAT) | Must | 3 | **Done** (v8, n = 16; AC4 + bank mix → OMX-057) | S2 |
| OMX-043 | E8 | Real-device & assistive-tech verification (Tier 1) | Must | 3 | To Do — **Delay** *(v12)*: session U-2 (19 ธ.ค.) ไม่เกิด → นัดใหม่หลัง QA 062/058/060b ผ่าน (เสนอ ศ. 1 / ส. 2 ม.ค. 70 ~21:00) · รวม 066a device check | **S3** (carry-over) |
| OMX-044 | E4 | Transaction list virtualization (large months) | Should | 3 | New — conditional (only if 029 AC5 fails) | S2-conditional |
| OMX-045 | E2 | Salary slip date rule when pay-period end is in the future (O2) | Could | 1 | Ready — PO decided option A · *(v8)* moved out of Sprint 2 | S4 candidate |
| OMX-046 | E7 | Search placeholder fits at 320px (O5) | Could | 1 | Ready (copy G3) · *(v8)* moved out of Sprint 2 | S3-stretch #3 |
| OMX-047 | E7 | Manual light/dark theme switch | Could | 2 | *(v10)* **Merged → OMX-062 AC3** | — |
| OMX-048 | E7 | Post-deploy verification on GitHub Pages (DoD closure) | Must | **3** | **Done** (v10 — run `49588307837` บน `f2d6983`; AC4: 92 pts → Done + tag `v0.1.0-uat`) | S2 |
| OMX-049 | E2 | Recipient extraction for KBank/K PLUS arrow (↓) layout (BUG-009) + payee empty state (D1) — *(v8)* all real-slip apps | Must (High) | **5** | **Done** (v10 — payee 12/16, ชื่อผู้โอน 0) · follow-up AC8 ผู้ใช้ re-test | S2 |
| ~~OMX-050~~ | E2 | *Split in v5 → OMX-050a + OMX-050b* | — | ~~5~~ | Split | — |
| OMX-050a | E2 | Category precedence: merchant/biller > transaction-type phrase + Thai food keywords + Medium highlight (D2) (BUG-010a) | Must (High) | 3 | **Done** (v10 — category 9/14 = gate) · follow-up AC8 | S2 |
| OMX-050b | E2 | Fuzzy keywords Lazada/Shopee tolerant to OCR noise (BUG-010b) + *(v8)* Rabbit/transport (BUG-014) | Must (High) | **3** | **Done** (v10) | S2 |
| OMX-051 | E2 | Payee measurement in Layer A/B fixtures & benchmark (enabler) | Must | 2 | **Done** (v10) | S2 |
| OMX-052 | E7 | Rename app to Spendy Money / repo spendy-project (FB-013) | Must | 1 | **Done** | S2 |
| OMX-053 | E2 | Amount robustness on make slips: junk after label, "บาท" OCR variants (BUG-011) *(new v8)* | Must (High) | 2 | **Done** (v10 — amount 15/16, ผิดเงียบ 0) · follow-up FB-017 5 ใบ re-test บน live | S2 |
| OMX-054 | E2 | Thai month look-alike `w.g.` → พ.ย. on make slips (BUG-013) *(new v8)* | Should | 1 | **Done** (v10 — date 16/16) | S2 |
| OMX-055 | E2 | Spike: re-OCR amount crop when the amount is split across lines (BUG-012) *(new v8)* | Could | 2 | New | S4 candidate |
| OMX-056 | E2 | Secondary fields on real slips: make memo, bank disclaimer, bank id, "เติมเงิน" type rule (BUG-015, BUG-014 r12) *(new v8)* | Should | 3 | New | S4 candidate |
| OMX-057 | E2 | Real-slip measurement round 2: bank mix + UAT correction rate (split from 042) *(new v8)* | Should | 2 | New — *(v12)* + Krungsri/PaoTang (AC1b) ก่อนเปิด 066b ให้ 2 โฟลเดอร์นี้ · รอสลิปแอปละ 3–5 ใบ | S4 candidate (AC1b ก่อน 066b) |
| OMX-058 | E2 | New expense categories: บริจาค / Donation + ท่องเที่ยว / Travel (taxonomy v2) *(new v9, FB-015)* + *(v10)* icon/สีกลุ่มหมวด (OMX-059) | Should | **4** *(v10: 3 → 4)* | **ยังไม่รับ** *(v14, 30 ธ.ค.)* — AC4 ยังไม่ครบ (BUG-039) · AC7 รอ design QA · AC อื่นผ่าน · ขาด DoD #1, #3 | **S3** |
| OMX-059 | E7 | Spike: UI/UX audit ด้วย Impeccable *(คำขอผู้ใช้ 14 ธ.ค., FB-018)* | Should | (5) | **Done — spike** (v10, 15 ธ.ค.) · ไม่นับ velocity · แตกเป็น 060a/060b/061/062/063 + 058+ | — |
| OMX-060a | E3 | Review: don't pre-select risky slips + confirm amount before save *(new v10)* | Must (High) | 2 | **Done** *(v12, 30 ธ.ค.)* — QA pass ก่อน merge (QA §17–§18) · PR #4 → deploy `50090502343` + post-deploy `50092267414` ✓ · ผู้ใช้ re-test / TalkBack อยู่ใน 043 | **S3** |
| OMX-060b | E3 | One-slip-at-a-time Review on mobile with the slip image beside the amount *(new v10)* | Should | 5 | **In Progress — QA ไม่ผ่าน** *(v14, 30 ธ.ค.)* — AC2: BUG-036 (High) อยู่บนเว็บจริง · Dev 2 แก้ พร้อม BUG-037 | **S3** |
| OMX-061 | E7 | BUG-019 type word truncated + reflow at 200% text *(new v10)* | Should | 2 | **Done** *(v12, 30 ธ.ค.)* — QA pass ก่อน merge (QA §17–§18) · PR #4 → deploy `50090502343` + post-deploy `50092267414` ✓ · ผู้ใช้ re-test / TalkBack อยู่ใน 043 | **S3** |
| OMX-062 | E7 | Colour tokens + placeholder contrast + in-app theme choice (absorbs OMX-047) *(new v10)* | Should | 2 | **In QA — PO รับ AC ครบ** *(v14, 30 ธ.ค.)* · ยังไม่ Done: ขาด DoD #1 (ไม่มี review ใน PR #5) และ #3 (ยังไม่ตรวจธีมบนเว็บจริง) | **S3** |
| OMX-063 | E7 | Touch targets 44 px + primary actions in thumb zone *(new v10)* | Could | 1 | Ready | S3-stretch #1 |
| OMX-064 | E8 | Tech debt: GitHub Actions on Node 24 + e2e `live` project only with `E2E_BASE_URL` (BUG-020, BUG-021) *(new v10)* | Should | 2 | **Done** *(v12, 30 ธ.ค.)* — QA pass ก่อน merge (QA §17–§18) · PR #4 → deploy `50090502343` + post-deploy `50092267414` ✓ · ผู้ใช้ re-test / TalkBack อยู่ใน 043 | **S3** |
| OMX-065 | E1 | Remove Google Photos from the app (UI, services, CSP, env/CI) *(new v12, FB-019)* | Must | 2 | **In Progress** (Dev 30 ธ.ค.) | **S3** (scope change) |
| OMX-066a | E1 | Spike: auto-sync slips from a phone folder (`showDirectoryPicker`) — prove on S25 Ultra *(new v12, FB-019)* | Must | 2 | Ready — timebox 2 · gate ของ 066b | **S3** (scope change) |
| OMX-066b | E1 | Auto-sync new slips from a chosen phone folder on every app open *(new v12, FB-019)* | Must | 5 (PO est.) | New — แบบอนุมัติแล้ว 30 ธ.ค. · รอผล 066a (re-estimate) · Dev 1 | S4 candidate #1 |
| OMX-067 | E10 | Design: board 4 แท็บ *(new v13, FB-020)* | Should | 2 | **Done** (อนุมัติ 30 ธ.ค.) · Designer · dep — | นอก commit S3 |
| OMX-068 | E10 | โครง 4 แท็บ + Assets *(new v13, FB-020)* | Should | 3 | Ready — แบบอนุมัติแล้ว 30 ธ.ค. · Dev 2 · dep 067 | นอก commit S3 |
| OMX-069 | E10 | Prompt ตั้งต้น 5 ตัว + ขั้นตอน orchestrator *(new v13, FB-020)* | Should | 2 | Ready — แบบอนุมัติแล้ว 30 ธ.ค. · Dev 2 / PO · dep 067 | นอก commit S3 |
| OMX-070 | E10 | แท็บ Sub agents: ใครทำอะไรอยู่ + ตั้งรอบรายงานทีม *(new v13, FB-020/021)* | Should | 3 *(v14: 2 → 3)* | Ready — แบบอนุมัติแล้ว 30 ธ.ค. · Dev 2 · dep 068, 069 | นอก commit S3 |
| OMX-071 | E10 | แท็บ Summary *(new v13, FB-020)* | Should | 3 | Ready — แบบอนุมัติแล้ว 30 ธ.ค. · Dev 2 · dep 068, 069 | นอก commit S3 |
| OMX-072 | E10 | Sprint board: ชื่อ agent, รายละเอียด, เลือก sprint *(new v13, FB-020)* | Should | 3 | Ready — แบบอนุมัติแล้ว 30 ธ.ค. · Dev 2 · dep 068 | นอก commit S3 |
| OMX-073 | E10 | แก้ system prompt ของแต่ละ agent *(new v13, FB-020)* | Should | 3 | Ready — แบบอนุมัติแล้ว 30 ธ.ค. · Dev 2 · dep 068, 069 | นอก commit S3 |
| OMX-074 | E10 | ชุดทดสอบบอร์ดแบบรันซ้ำได้ *(new v13, FB-020)* | Should | 2 | Ready — แบบอนุมัติแล้ว 30 ธ.ค. · QA · dep 068–073 | นอก commit S3 |
| OMX-076 | E11 | ดีไซน์แท็บหารบิล | Must | 2 | New | S4 |
| OMX-077 | E11 | Spike วัด OCR ใบเสร็จร้านอาหาร | Must | 2 | New | S4 |
| OMX-078 | E11 | เครื่องคำนวณหารบิล (pure function) | Must | 5 | New | S4 |
| OMX-079 | E11 | แท็บหารบิล: ใส่บิลเดี่ยวเอง | Must | 5 | New | S5 |
| OMX-080 | E11 | แจกรายการให้คนและเลือกคนจ่าย | Must | 3 | New | S5 |
| OMX-081 | E11 | สแกนบิลจากรูป | Must | 5 | New | — |
| OMX-082 | E11 | สรุป แชร์ และทำเครื่องหมายจ่ายแล้ว | Must | 3 | New | S5 |
| OMX-083 | E11 | รวมส่วนของเราเข้ารายจ่าย | Must | 5 | New | — |
| OMX-084 | E11 | กันนับซ้ำกับสลิปที่โอน | Must | 3 | New | — |
| OMX-085 | E11 | กลุ่มหลายบิลและหักกลบ | Must | 5 | New | — |
| OMX-086 | E11 | Backup และย้ายข้อมูลหารบิล | Must | 3 | New | S5 |

¹ ต้องมี Google OAuth Client ID + consent screen test users (action A3, owner PO) ก่อนทดสอบกับ Google จริง; dev ทำงานกับ wrapper ที่ mock ได้ระหว่างรอ
² ต้องได้ push access + เปิด Pages source = GitHub Actions จาก repo owner (action A4) · *(v4)* push/CI ผ่านแล้ว (CI เขียวบน GitHub) เหลือ **B3** = เปิด Pages ซึ่ง repo private บน GitHub Free ทำไม่ได้ → ต้องเปลี่ยน repo เป็น public หรือใช้ plan ที่รองรับ Pages สำหรับ private repo (FB-012) · *(v7)* **B3 ปิดแล้ว 23 พ.ย. 69** — repo public `spendy-project`, deploy run `45208481550` เขียว

**Totals (Sprint 1 scope):** Must = **77 pts** (23 items, committed S1) · Should = **29 pts** (10 items, stretch) · Could = 3 pts · Won't = not estimated
**Sprint 1 outcome:** dev-complete Must 77/77 · stretch 26/29 · Accepted (pending deploy) = 66 Must + 26 Should = 92 pts · formally Done = 0 (B1) · carry-over: 028, 003a, 003b, 029
**New in v3 (from Sprint 1 Review/Retro):** OMX-040 – OMX-048 = 19 pts
**New in v4 (from FB-011, real slips):** OMX-049 – OMX-050 = 8 pts (PO estimate)
**v5 (Sprint 2 Grooming):** OMX-049 (3) + OMX-050a (3) + OMX-050b (2) + OMX-051 (2) = **10 pts** (planning poker)
**v7 (Sprint 2 Planning):** committed `S2` = **26 pts** (Must 20 · Should 2 · Could 4) · `S2-stretch` = 4 pts (003a/b 2 + 041 2, B2) · 044 conditional · buffer ~10 · ดู `sprints/sprint-2/02-sprint-planning.md`
**v9:** + OMX-058 (3, S3 candidate) · Sprint 2 commit คง 29
**v10 (ปิด Sprint 2):** Sprint 2 Done **24/29** (052 1 · 042 3 · 028 1 · 048 3 · 051 2 · 049 5 · 050a 3 · 050b 3 · 053 2 · 054 1) · carry-over 043 (3) + 029 (2) → S3 · Sprint 1 92 pts → Done · ใหม่ 060a 2 + 060b 5 + 061 2 + 062 2 + 063 1 + 064 2 = **14 pts** · 058 +1 · 047 merged → 062 · S3 candidates บน board = 34 pts · ข้อเสนอ commit S3 ≈ 20 (`sprints/sprint-3/00-grooming-agenda.md`)
**v11 (Sprint 3 Planning):** committed `S3` = **20 pts** (Must 5 · Should 15 · Could 0) = 061 2 · 064 2 · 060a 2 · 062 2 · 058 4 · 060b 5 · 043 3 · `S3-stretch` = 063 1 · 029 2 · 046 1 · 040 2 (+ B2: 003a/b 2, 041 2) · buffer ~4 (hotfix หลัง re-test) · planning `sprints/sprint-3/02-sprint-planning.md`
**v12 (Sprint 3 scope change 30 ธ.ค.):** committed `S3` = **24 pts** (20 + 065 2 + 066a 2; buffer hotfix ~4 → 0 เพราะ re-test ยังไม่มา) · Done 6 (060a, 061, 064) · In QA 11 (062, 058, 060b) · In Progress 2 (065) · To Do 5 (043, 066a) · stretch `S3-stretch` เหลือ 063, 029, 046, 040 (003a/b, 041 → Won't) · 066b 5 → S4
**v8 (Sprint 2 Day 1 scope change):** committed `S2` = **29 pts** (Must 26 · Should 3 · Could 0) = 052 1 · 028 1 · 048 3 · 051 2 · 049 5 · 050a 3 · 050b 3 · 053 2 · 054 1 · 043 3 · 042 3 · 029 2 · Done = 4 (052, 042) · new backlog 055/056/057 = 7 pts (S3 candidate) · 040/045/046 (4) → S3 candidate · planning §9

---

## 7. User Stories & Acceptance Criteria

> AC ที่เปลี่ยนใน v2 ระบุด้วย *(v2)* · Story ที่ QA flag ว่า Rewrite (006, 007, 008, 010, 011, 014, 029) ถูกเขียนใหม่ทั้งชุดแล้ว

### E1 — Slip Import

#### OMX-001 — Upload slip images (multi-file picker)
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to select one or more slip images from my device so that the app can read them and record transactions for me.

**Acceptance Criteria**
- **AC1** — Given I am on the "Add slip" screen, When I tap "อัปโหลดรูป / Upload images" and select valid JPG, PNG or WebP files, Then they appear as thumbnails in the processing queue **and OCR starts automatically** (no extra "start" tap). *(v2)*
- **AC2** — Given I select a file whose content is not JPG/PNG/WebP (checked by MIME type **and** file signature; extensions case-insensitive), When the selection is processed, Then that file is skipped and valid files continue. *(v2)*
- **AC3** — Given a file larger than 10 MiB (10,485,760 bytes), When I select it, Then it is skipped; a file of exactly 10,485,760 bytes is accepted. *(v2)*
- **AC4** — Given the queue would exceed 20 valid items (existing queue + new selection), When the selection is processed, Then only items up to a total of 20 are queued in the order provided by the browser. *(v2)*
- **AC5** — Given files were skipped for any reason (AC2–AC4), When processing ends, Then **one summary message** lists how many were skipped and why (e.g. "ข้าม 2 ไฟล์: ชนิดไฟล์ไม่รองรับ 1, เกิน 10 MB 1 / Skipped 2 files: …"). *(v2)*
- **AC6** — Given an item is still Waiting in the queue, When I press its remove (×) button, Then it is removed before processing. *(v2)*
- **AC7** — Given I am on a mobile device, When I tap "Upload images", Then the native picker allows choosing from gallery and camera (no `capture` attribute) — *manual test on iOS/Android*.
- **AC8** — Given I open the picker and cancel, When the picker closes, Then nothing changes and no error is shown. *(v2)*

#### OMX-002 — Drag & drop upload
**Priority:** Should · **Pts:** 2 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #1
**Story:** As a desktop user, I want to drag slip images onto the page so that I can import many slips quickly.

**Acceptance Criteria**
- **AC1** — Given viewport ≥ 768px, When I drag files over the drop zone (same component as the Upload button), Then it shows a thick dashed border, an icon and the text "วางไฟล์ที่นี่ / Drop files here" (not color-only); the highlight disappears when I drag out. *(v2)*
- **AC2** — Given I drop valid images, When the drop completes, Then they are queued exactly as in OMX-001 (same type/size/count rules and summary message).
- **AC3** — Given I drop files anywhere outside the drop zone, When the drop occurs, Then the browser does not navigate away/open the image.
- **AC4** — Given I drop a folder, a link or text, When the drop occurs, Then nothing is queued and a short message explains only image files are accepted. *(v2)*
- **AC5** — Given viewport < 768px, When the screen renders, Then the "drag files" hint is hidden. *(v2)*

#### OMX-003a — Google Photos: sign-in & open Picker *(split from OMX-003 in v2)*
**Priority:** ~~Must~~ Won't *(v12)* · **Pts:** 5 · **Status:** **Won't — removed by user decision 30 ธ.ค. 69 (FB-019)** · ~~Blocked (B2, UQ3)~~ · **Sprint:** —
**Story:** As a user who keeps slips in Google Photos, I want to sign in with Google and open the Google Photos Picker so that I can choose slip photos without downloading them first.

**Acceptance Criteria**
- **AC1** — Given `VITE_GOOGLE_CLIENT_ID` is configured, When I tap "นำเข้าจาก Google Photos / Import from Google Photos", Then a short explanation "เราอ่านเฉพาะรูปที่คุณเลือก / We only read photos you pick" is shown and Google Identity Services consent requests **only** scope `https://www.googleapis.com/auth/photospicker.mediaitems.readonly`.
- **AC2** — Given consent is granted, When the app creates a Picker session, Then the `pickerUri` opens in a new window/tab within the same user gesture (no popup-blocker failure on Chrome desktop/Android or iOS Safari).
- **AC3** — Given the Picker is open in another tab, When I come back to the app tab, Then the state "กำลังรอการเลือกรูป… / Waiting for your selection…" is still shown with "เปิด Google Photos อีกครั้ง / Reopen Google Photos" and "ยกเลิก / Cancel".
- **AC4** — Given I deny consent or the account is not an OAuth test user (`access_denied`), When the flow returns, Then the error state of OMX-004 AC2 is shown (no silent failure).
- **AC5** — Given the access token, When stored, Then it is kept in memory only (not in localStorage/sessionStorage); after reload the user must authorize again.
- **AC6** — Given Google APIs, When called, Then they are accessed through a single wrapper module that can be stubbed in e2e tests.

#### OMX-003b — Google Photos: poll, download & queue *(split from OMX-003 in v2)*
**Priority:** ~~Must~~ Won't *(v12)* · **Pts:** 3 · **Status:** **Won't — removed by user decision 30 ธ.ค. 69 (FB-019)** · ~~Blocked (B2, UQ3)~~ · **Sprint:** —
**Story:** As a user, I want the photos I picked in Google Photos to be added to the processing queue automatically so that they are read like uploaded slips.

**Acceptance Criteria**
- **AC1** — Given a Picker session is open, When the app polls using the API's `pollingConfig.pollInterval`, Then polling stops when `mediaItemsSet = true`, when I cancel, or when the session's `timeoutIn` elapses (then shows "หมดเวลา ลองใหม่ / Session timed out, try again").
- **AC2** — Given I picked N photos, When the session completes, Then each image is downloaded via `baseUrl=d` with a Bearer token into memory, progress "ดาวน์โหลด 3/8 / Downloading 3/8" is shown, and images are queued under OMX-001 rules (type/size/limit 20 + summary message).
- **AC3** — Given the picked media include video, HEIC or GIF, When processed, Then those items are skipped and included in the OMX-001 AC5 summary.
- **AC4** — Given I close the Picker without selecting, When the session ends, Then the app returns to idle without error and nothing is queued.
- **AC5** — Given the network drops or the token expires during download, When an item fails, Then that item shows Failed with Retry, other items continue; a new token is requested on Retry if needed.
- **AC6** — Given the import flow, When network traffic is checked, Then image data only flows between the browser and Google domains on the OMX-030 allowlist.

#### OMX-004 — Google Photos "not configured" & auth error states
**Priority:** Must · **Pts:** 2 · **Status:** Done (15 ธ.ค. 69) · *(v12)* **Superseded — ถอดใน OMX-065 (FB-019)** · **Sprint:** S1
**Story:** As a user, I want a clear message when Google Photos is unavailable so that I know to use file upload instead.

**Acceptance Criteria**
- **AC1** — Given `VITE_GOOGLE_CLIENT_ID` is not set at build time, When I view the Add screen/action sheet, Then the Google Photos button uses `aria-disabled="true"` with visible text "ยังไม่ได้ตั้งค่า Google Photos — ใช้การอัปโหลดแทน / Google Photos not configured — use upload instead" (not tooltip-only). *(v2)*
- **AC2** — Given I deny OAuth consent, When the auth flow returns, Then an inline message under the button reads "ไม่ได้รับอนุญาตให้เข้าถึง Google Photos / Access to Google Photos was not granted" with "ลองอีกครั้ง / Try again" (no modal). *(v2)*
- **AC3** — Given the Google script fails to load (offline, ad-blocker, blocked domain), When I tap the button, Then an inline message reads "เชื่อมต่อ Google ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ต / Couldn't reach Google. Check your connection." and the rest of the app keeps working. *(v2)*
- **AC4** — Given an origin/client misconfiguration error (`origin_mismatch`, invalid client), When it occurs, Then a readable message "การตั้งค่า Google ไม่ถูกต้อง / Google sign-in is misconfigured" is shown instead of hanging. *(v2)*
- **AC5** — Given the README, When a developer reads the setup section, Then it explains creating the OAuth Client ID, authorized JavaScript origins (`https://jaijimjim.github.io` + `http://localhost:5173`), adding test users, and setting the GitHub Actions **variable** `VITE_GOOGLE_CLIENT_ID`.

### E2 — OCR & Smart Extraction

#### OMX-005 — In-browser OCR with progress (queue)
**Priority:** Must · **Pts:** 5 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to see the progress while my slips are being read so that I know the app is working and how long to wait.

**Acceptance Criteria**
- **AC1** — Given images are queued, When processing starts, Then Tesseract.js (`tha+eng`, assets **self-hosted on the same origin**) runs in a Web Worker and each item shows: Waiting → Loading model (first item only) → Recognizing (0–100%, `role="progressbar"`) → Done / Failed / Cancelled; an overall "2/8" counter is shown. *(v2)*
- **AC2** — Given it is the first OCR in the browser, When language data downloads, Then the message "กำลังโหลดโมเดลภาษา ~8 MB (ครั้งแรกเท่านั้น) / Loading language model ~8 MB (first time only)" is shown; later visits load from cache. *(v2)*
- **AC3** — Given multiple images, When processing, Then exactly **1 worker** processes items sequentially, and the Cancel button and navigation respond within 300 ms during OCR. *(v2)*
- **AC4** — Given OCR fails for an image (corrupt file, language data failed to load), When the error occurs, Then that item is Failed with "ลองใหม่ / Retry" and "กรอกเอง / Enter manually"; other items continue; no spinner runs indefinitely. *(v2)*
- **AC5** — Given processing is running, When I press "ยกเลิก / Cancel", Then the worker is terminated, the in-progress item becomes **Cancelled** (result discarded), waiting items stop, and Done items are kept for review. *(v2)*
- **AC6** — Given OCR returns empty or meaningless text, When finished, Then the item is Done with Low confidence and empty fields follow OMX-007/008 rules. *(v2)*
- **AC7** — Given at least one item is Done, When others are still processing, Then the button "ตรวจรายการ (3 พร้อม) / Review (3 ready)" is enabled (progressive review). *(v2)*
- **AC8** — Given OCR is running, When I try to leave the Add screen or close the tab, Then I am asked to confirm (queue lives in memory only). *(v2)*
- **AC9** — Given screen-reader users, When item status changes, Then the change is announced via `aria-live="polite"` (status changes only, not every percent). *(v2)*

#### OMX-006 — Auto-detect transaction type (income / expense) *(rewritten v2)*
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want the app to decide whether a slip is income or expense so that I don't have to classify every slip myself.

**Acceptance Criteria**
- **AC1 (salary first)** — Given normalized OCR text (R4) contains ≥ 1 **strong** salary keyword ("สลิปเงินเดือน", "Payslip", "เงินได้สุทธิ", "Net Pay") **or** ≥ 2 **weak** salary keywords ("เงินเดือน", "รายได้", "Salary", "รายการหัก"), When classified, Then type = **Income** and category = `salary`. Salary rules take precedence over all other rules.
- **AC2 (received)** — Given AC1 does not match and the text contains a received-money keyword ("รับเงิน", "ได้รับเงิน", "เงินเข้า", "รับโอน", "You received", "Money received"), When classified, Then type = **Income**, category = `other_income`, confidence = Medium.
- **AC3 (transfer/payment)** — Given AC1 and AC2 do not match and the text contains a strong transfer keyword ("โอนเงินสำเร็จ", "ชำระเงินสำเร็จ", "จ่ายบิลสำเร็จ", "รายการสำเร็จ", "Transfer successful", "Payment successful"), When classified, Then type = **Expense** with High confidence (if an amount was extracted).
- **AC4 (weak expense)** — Given only weak evidence (bank/app name such as K PLUS, SCB EASY, Krungthai NEXT, or "พร้อมเพย์/PromptPay"), When classified, Then type = Expense with **Medium** confidence.
- **AC5 (default)** — Given no rule matches (including empty text), When classified, Then type = Expense with **Low** confidence and the type field is highlighted on Review.
- **AC6 (confidence)** — Given any classification, When shown on Review, Then confidence follows R5; a slip matching keywords of both types (e.g. salary slip containing "โอนเข้าบัญชี") is classified by precedence and gets Medium.
- **AC7 (accuracy)** — Given the golden OCR-text fixtures (Layer A), When unit tests run in CI, Then ≥ 98% have the correct type (CI gate); Given the synthetic slip image set (Layer B), When the OCR benchmark runs, Then ≥ 90% have the correct type (reported per run).
- **AC8 (received default)** — Given a synthetic "received transfer" slip that looks like a sender slip ("โอนเงินสำเร็จ" without received keywords), When classified, Then type = Expense (documented limitation; user flips it on Review — OMX-012a AC3; owner-name detection = OMX-039).

#### OMX-007 — Extract amount *(rewritten v2)*
**Priority:** Must · **Pts:** 5 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want the amount on the slip to be read automatically so that my records are accurate without typing.

**Acceptance Criteria**
- **AC1 (transfer label)** — Given a transfer slip, When extracted, Then amount = the number adjacent (same line or next line) to an amount label: "จำนวนเงิน", "จำนวน", "Amount", "ยอดชำระ", "ยอดโอน".
- **AC2 (salary label)** — Given a salary slip, When extracted, Then amount = the number adjacent to the first matching label in this order: "เงินได้สุทธิ", "รับสุทธิ", "ยอดสุทธิ", "Net Pay", "Net Income", "Net Salary"; if none, the number after a word containing "สุทธิ"; otherwise empty (never "รายได้รวม"/gross).
- **AC3 (exclusions)** — Given numbers on lines containing "ค่าธรรมเนียม/Fee", "ยอดเงินคงเหลือ/คงเหลือ/Balance", "เลขที่รายการ/Ref", or account-number patterns (e.g. `123-4-56789-0`, `xxx-x-x1234-x`, 10+ digit runs), When extracted, Then they are never used as the amount.
- **AC4 (formats)** — Given strings `1,250.00`, `1250`, `฿1,250.50`, `1,250.00 THB`, `THB 1,250.00`, `1,250.00 บาท`, `1 250.00`, `๑,๒๕๐.๐๐`, When parsed, Then they yield 125000, 125000, 125050, 125000, 125000, 125000, 125000, 125000 satang respectively (R1).
- **AC5 (OCR noise)** — Given common OCR confusions in a number adjacent to an amount label (`O`→`0`, `l`/`I`→`1`), When parsed, Then they are corrected (e.g. `1,25O.OO` → 125000); a value with 3 decimals or a misplaced separator (e.g. `1,250.005`, `1.250,00`) is rejected (field left empty).
- **AC6 (range)** — Given an extracted amount ≤ 0 or > 10,000,000.00, When shown on Review, Then it is shown but highlighted with Low confidence.
- **AC7 (not found)** — Given no amount can be found, When Review opens, Then the amount field is empty, required and highlighted.
- **AC8 (accuracy)** — Given Layer A golden fixtures, Then ≥ 95% correct amount (CI gate); Given Layer B synthetic images, Then ≥ 80% correct amount (benchmark report).

#### OMX-008 — Extract date & time (Thai/BE formats) *(rewritten v2)*
**Priority:** Must · **Pts:** 5 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want the transaction date read from the slip so that it lands in the correct month.

**Acceptance Criteria**
- **AC1 (Thai)** — Given `13 พ.ย. 69 14:35 น.`, `13 พ.ย. 2569`, `13 พย 69`, `13 พ.ย 69`, `13 พฤศจิกายน 2569`, When extracted, Then date = `2026-11-13` (R3: 2-digit year in Thai context = 25xx BE).
- **AC2 (numeric & EN)** — Given `13/11/2026`, `13/11/2569`, `13-11-69`, `2026-11-13`, `13 Nov 2026`, `Nov 13, 2026`, When extracted, Then date = `2026-11-13`; numeric dates are **always day/month/year** (`01/02/2026` = 1 Feb 2026); a 4-digit year ≥ 2400 is BE.
- **AC3 (validity)** — Given impossible dates (`31/11/2569`, `29 ก.พ. 2569`), When extracted, Then they are rejected; `29 ก.พ. 2567` is accepted as `2024-02-29`.
- **AC4 (time)** — Given `14:35`, `14:35:22`, `14.35 น.`, `02:35 PM`, When extracted, Then time = `14:35`; if no time is found, time is empty (not `00:00`).
- **AC5 (salary)** — Given a salary slip, When extracted, Then the date next to a pay-date label ("วันที่จ่าย", "วันที่โอน", "Pay date", "Payment date") is used; otherwise the last day of the pay period ("งวดเดือน พฤศจิกายน 2569" → `2026-11-30`); otherwise not found.
- **AC6 (fallback)** — Given no valid date, a date after today, or a date more than 5 years before today (all evaluated in **Asia/Bangkok**, R2), When Review opens, Then date defaults to today (Asia/Bangkok), is highlighted, and shows the hint "ไม่พบวันที่ในสลิป — ใช้วันนี้ / No date found on slip — using today".
- **AC7 (month boundary)** — Given a slip dated `31/10/2569 23:59`, When saved, Then it belongs to October 2026 regardless of the device timezone (tested with `Asia/Bangkok` and `America/Los_Angeles`).
- **AC8 (accuracy)** — Given Layer A golden fixtures, Then ≥ 95% correct date (CI gate); Layer B synthetic accuracy is reported by the benchmark.

#### OMX-009 — Extract recipient / sender / memo / bank
**Priority:** Should · **Pts:** 5 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #8
**Story:** As a user, I want to see who I paid and the memo so that I can recognise each transaction later.

**Acceptance Criteria**
- **AC1** — Given a transfer slip with sender and recipient blocks (จาก/ไปยัง, From/To), When extracted, Then the recipient name (and masked account/PromptPay number if present, always shown masked) fills "ผู้รับ / Payee".
- **AC2** — Given "บันทึกช่วยจำ / Memo / Note" on the slip, When extracted, Then it fills "Note" (rendered as plain text — OMX-031).
- **AC3** — Given a slip from K PLUS, SCB EASY, Krungthai NEXT or a PromptPay slip, When extracted, Then the bank/app is shown as a **text tag** (no logos); ≥ 90% correct on Layer B. *(v2)*
- **AC4** — Given a reference number (เลขที่รายการ / Ref no.), When extracted, Then it is stored in `slip.refNo` for OMX-011.
- **AC5** — Given a salary slip, When extracted, Then the employer/company name (if found) fills Payee/Source.
- **AC6** — Given payee accuracy, When the benchmark runs, Then payee is reported as exact-match % after normalization **and** character error rate (CER) — report only, no gate. *(v2)*

#### OMX-010 — Auto-categorize slip (rule-based) *(rewritten v2)*
**Priority:** Must · **Pts:** 5 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want the app to choose the spending category automatically so that my dashboard is meaningful without manual sorting.

**Acceptance Criteria**
- **AC1 (match)** — Given an expense slip whose normalized payee, memo or text contains a keyword from the rules file (R6, §4), When categorised, Then that category is assigned (e.g. "GrabFood" → `food`, "การไฟฟ้านครหลวง" → `bills`), matching case-/space-insensitively ("Grab Food", "GRABFOOD").
- **AC2 (precedence)** — Given several keywords match, When categorised, Then: (1) the match in the highest-priority field wins — **payee > memo > other text**; (2) within the same field the **longest keyword** wins (`GrabFood` > `Grab`, `Café Amazon` > `PTT`); (3) remaining ties resolve by the explicit `priority` number in the rules file.
- **AC3 (payee source in S1)** — Given OMX-009 is not yet done, When determining the payee field, Then the line(s) following a "ไปยัง / To" label are used as payee; otherwise the whole text is treated as "other text".
- **AC4 (word boundary)** — Given English keywords, When matching, Then word boundaries apply (`AIS` does not match "RAISIN", `MRT` does not match inside a longer word).
- **AC5 (person)** — Given the payee starts with a personal prefix (นาย, นาง, นางสาว, น.ส., Mr., Mrs., Ms., Miss) and no merchant/bill keyword matches, When categorised, Then category = `transfer`; a payee containing "บริษัท … จำกัด"/"Co., Ltd." is **never** `transfer`.
- **AC6 (income)** — Given type = Income, When categorised, Then category ∈ {`salary`, `other_income`} only (salary per OMX-006 AC1, otherwise `other_income`); an expense never receives an income category and vice versa.
- **AC7 (default)** — Given nothing matches, When categorised, Then category = `other` with Low confidence.
- **AC8 (data file)** — Given the rules file, When a developer adds a keyword, Then only `categories.rules.ts` changes and a table-driven unit test covers each keyword and each conflict case above.
- **AC9 (accuracy)** — Given Layer A golden fixtures, Then ≥ 95% correct category (CI gate); Given Layer B synthetic images, Then ≥ 60% correct category (benchmark report).

#### OMX-011 — Duplicate slip detection *(rewritten v2)*
**Priority:** Should · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #7
**Story:** As a user, I want to be warned when I import the same slip twice so that my totals are not inflated.

**Acceptance Criteria**
- **AC1 (exact)** — Given a queued image whose SHA-256 of file bytes equals `slip.imageHash` of a saved transaction, When it reaches Review, Then it is labelled "ซ้ำ / Duplicate", its checkbox is unchecked by default, and it is visually de-emphasised with a text label (not opacity-only).
- **AC2 (probable)** — Given a different image hash, When either (a) `refNo` equals a saved transaction's `refNo`, or (b) amount (satang) equal **and** date equal **and** time within ±1 minute (or both times empty) **and** normalized payee equal (R4, case-insensitive, prefixes removed), Then the item shows "อาจซ้ำ / Possible duplicate". Note: the same photo from Google Photos and local upload has different hashes and is caught by this rule.
- **AC3 (preview)** — Given a duplicate/possible-duplicate label, When I tap "ดูรายการเดิม / View existing", Then the existing transaction opens in a preview dialog without leaving Review.
- **AC4 (override)** — Given a flagged item, When I tick it and save ("บันทึกต่อ / Save anyway"), Then it is saved.
- **AC5 (same batch)** — Given two items in one batch with the same hash, When queued, Then only one is processed; Given two items with different hashes but the same `refNo`, Then the second is flagged Possible duplicate.
- **AC6 (deleted)** — Given a transaction was deleted (after the undo window), When its slip is imported again, Then it is **not** flagged.
- **AC7 (manual)** — Given a saved manual transaction (no hash/ref), When a slip matches it by rule AC2(b), Then it is flagged Possible duplicate.

### E3 — Review & Manual Entry

#### OMX-012a — Review: editable list, validation, save/discard *(split from OMX-012 in v2)*
**Priority:** Must · **Pts:** 5 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to review and correct what the app read before saving so that I can trust my records.

**Acceptance Criteria**
- **AC1** — Given OCR results, When I open Review, Then each item is a card (mobile: compact card that expands to edit; desktop ≥ 1024px: image left / form right) showing type, amount, date/time, category, payee, note and Medium/Low confidence badges; highlighted fields use border + icon + text.
- **AC2** — Given any field, When I edit it, Then it is validated (amount > 0 and ≤ 99,999,999.99 with ≤ 2 decimals, valid date, type and category required) with inline errors in the current language; changing language re-translates visible errors.
- **AC3** — Given the **type toggle at the top of each card**, When I flip it in one tap, Then the category list shows only categories valid for that type; if the current category becomes invalid it resets (Expense→Income resets to `other_income`, Income→Expense resets to `other`).
- **AC4** — Given items are selected, When I press "บันทึกที่เลือก (N) / Save selected (N)" in the sticky footer, Then all selected valid items are saved in one atomic storage write, saved items leave the queue, unselected/invalid items remain, and a toast "บันทึกแล้ว N รายการ · ดูรายการ / Saved N transactions · View" appears.
- **AC5** — Given some selected items are invalid, When the footer renders, Then Save is disabled with the reason ("2 รายการยังไม่ครบ / 2 items need fixing") until fixed or unselected; Select all / none is available.
- **AC6** — Given I press "ทิ้ง / Discard" on an item and confirm, When done, Then it is removed without saving.
- **AC7** — Given storage write fails (quota/unavailable), When saving, Then nothing is saved (all-or-nothing), items stay in Review, and the OMX-021 AC3 error is shown.
- **AC8** — Given a saved slip transaction, When stored, Then `source = "slip"`, `slip.imageHash`, `slip.confidence`, `slip.rawText` (≤ 500 chars) are stored, but not the image (R8).
- **AC9** — Given every item Failed, When Review opens, Then an empty state offers "กรอกเอง / Enter manually".

#### OMX-012b — Review: image viewer, raw text, leave-guard, flags *(split from OMX-012 in v2)*
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to see the original slip and OCR text while reviewing, and not lose my work by accident, so that I can correct results confidently.

**Acceptance Criteria**
- **AC1** — Given a card thumbnail, When I tap it, Then the image opens in a `<dialog>` that supports zoom/pinch and closes with Esc, back button or close button, returning focus to the thumbnail.
- **AC2** — Given a card, When I expand "ข้อความจาก OCR / OCR text" (`<details>`, closed by default), Then the raw text is shown as plain text.
- **AC3** — Given unsaved items in Review, When I navigate within the app, Then a confirm dialog appears; When I refresh/close the tab, Then the browser's `beforeunload` prompt appears (copy explains the queue is kept in memory only).
- **AC4** — Given OMX-011 is done, When an item is flagged, Then the duplicate badges and "View existing" from OMX-011 render on the card (placeholder slot otherwise).

#### OMX-013 — Manual income/expense entry form
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to add income or expenses manually so that cash and non-slip transactions are also tracked.

**Acceptance Criteria**
- **AC1** — Given I choose "กรอกเอง / Add manually", When the form opens (mobile full-screen sheet with its own route so Back closes it; desktop: centred page column or dialog, with Back/Esc closing it — *v3: K3 deviation accepted at Sprint 1 Review*), Then fields appear in order: Type segmented control (`role="radiogroup"`, default Expense) → **Amount (autofocus, `inputmode="decimal"`, ฿ prefix)** → Category (icon grid picker filtered by type) → Date (default today Asia/Bangkok, with formatted label e.g. "13 พ.ย. 2569") → Payee (optional, max 100) → Note (optional, max 500). *(v2)*
- **AC2** — Given valid input, When I press Save, Then the transaction is stored with `source = "manual"` and appears in list and dashboard immediately; double-tapping Save creates only one transaction. *(v2)*
- **AC3** — Given amount empty, ≤ 0, non-numeric, > 2 decimals or > 99,999,999.99, When I press Save, Then an inline error is shown and nothing is saved; `1,000` (with comma) is accepted as 1000.00. *(v2)*
- **AC4** — Given a future date, When I save, Then it is allowed with a non-blocking warning "วันที่อยู่ในอนาคต / Date is in the future". *(v2)*
- **AC5** — Given I press Cancel with unsaved input, When I confirm, Then the form closes without saving.
- **AC6** — Given text fields, When saved, Then leading/trailing whitespace is trimmed. *(v2)*

### E4 — Transaction Management

#### OMX-014 — Transaction list *(rewritten v2)*
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to see all my transactions for the selected month so that I can check what was recorded.

**Acceptance Criteria**
- **AC1 (order)** — Given saved transactions, When I open "รายการ / Transactions", Then transactions of the selected month are grouped by date (newest date first); within a date: by time desc, then `createdAt` desc; items without time come after timed items of that date.
- **AC2 (group header)** — Given a date group, When rendered, Then a sticky header shows the formatted date and that day's net total.
- **AC3 (row)** — Given a row, When rendered, Then it shows category icon + name, payee (or note; ellipsis if too long), amount in THB with `+`/`−` sign + arrow icon + screen-reader label "รายรับ/Income" or "รายจ่าย/Expense" (not color-only), and a source badge (icon + text: สลิป/Slip, กรอกเอง/Manual).
- **AC4 (locale)** — Given TH, When dates render, Then they use BE (e.g. "13 พ.ย. 2569") in both group headers and details; EN uses "13 Nov 2026".
- **AC5 (layout)** — Given an amount of 1,000,000.00 at 360px width, When rendered, Then nothing overflows or overlaps.
- **AC6 (performance)** — Given 500 seeded transactions in the selected month, When the list opens, Then first render completes ≤ 1 s (performance mark) on the reference devices (OMX-029) and Chrome Performance shows no long task > 200 ms while scrolling.
- **AC7 (empty)** — Given no transactions this month but some in other months, When opened, Then the message "เดือนนี้ยังไม่มีรายการ / No transactions this month" is shown (distinct from the first-use empty state in OMX-026).

#### OMX-015 — Filter & search transactions
**Priority:** Should · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #2
**Story:** As a user, I want to filter and search transactions so that I can quickly find a specific payment.

**Acceptance Criteria**
- **AC1** — Given the list, When I filter by type (All/Income/Expense), Then only matching transactions are shown.
- **AC2** — Given the "ตัวกรอง (n) / Filters (n)" button (bottom sheet on mobile), When I select categories, Then only those are shown and active filters appear as removable chips.
- **AC3** — Given the search box, When I type, Then results match payee, note or amount by substring (case-insensitive, NFC-normalized, trimmed); `1250`, `1,250` and `125` all match 1,250.00; regex special characters do not cause errors. *(v2)*
- **AC4** — Given filters are active, When results show, Then a filtered total, "ล้างตัวกรอง / Clear filters", and an `aria-live` count ("พบ 5 รายการ / 5 results") are shown; no results → OMX-026 AC2.
- **AC5** — Given active filters, When I change month, Then filters are kept. *(v2 — PO decision)*

#### OMX-016 — Edit & delete transaction
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to edit or delete a saved transaction so that I can fix mistakes.

**Acceptance Criteria**
- **AC1** — Given a transaction in the list, When I tap it, Then the shared transaction form opens prefilled (same validation as OMX-013); changing type revalidates category.
- **AC2** — Given I save changes, When saved, Then list, dashboard and storage update immediately; changing the date to another month moves it out of the current month list and both months' totals are correct. *(v2)*
- **AC3** — Given the destructive "ลบ / Delete" button at the bottom of the edit form (no swipe-to-delete), When I confirm in a dialog (default focus = Cancel), Then the transaction is removed and an "เลิกทำ / Undo" toast is shown ≥ 5 s and does not dismiss while it has focus; Undo restores it with the same ID. *(v2)*
- **AC4** — Given I cancel the delete dialog (button or Esc), When closed, Then nothing changes.
- **AC5** — Given I navigate away or reload during the undo window, When that happens, Then the delete becomes permanent (documented behaviour). *(v2)*

### E5 — Dashboard & Insights

#### OMX-017 — Month selector
**Priority:** Must · **Pts:** 2 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to switch between months so that I can review past spending.

**Acceptance Criteria**
- **AC1** — Given the app opens, When the dashboard loads, Then the current month in **Asia/Bangkok** is selected (selection is not persisted). *(v2)*
- **AC2** — Given "‹ พฤศจิกายน 2569 ›" in the shared header of Dashboard and Transactions, When I tap previous/next or pick from the month/year grid, Then both screens update; **next is disabled at the current month**; a "เดือนนี้ / This month" shortcut appears when not on the current month. *(v2)*
- **AC3** — Given TH, When displayed, Then Thai month + BE year (พฤศจิกายน 2569); EN shows "November 2026"; Dec 2569 → next → มกราคม 2570 (CE 2027).
- **AC4** — Given the selected month, When I navigate between Dashboard and Transactions, Then the selection is kept.
- **AC5** — Given the arrow buttons, When read by a screen reader, Then they have labels "เดือนก่อนหน้า/Previous month", "เดือนถัดไป/Next month". *(v2)*

#### OMX-018 — Monthly summary (income / expense / balance)
**Priority:** Must · **Pts:** 2 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want to see my total income, expenses and balance for the month so that I know where I stand.

**Acceptance Criteria**
- **AC1** — Given transactions in the selected month, When the dashboard loads, Then a **Balance hero card** (income − expense) appears on top and Income/Expense cards below (2 columns at 360px), in THB with thousand separators and 2 decimals, computed in satang (0.10 + 0.20 = 0.30 exactly). *(v2)*
- **AC2** — Given balance is negative, When shown, Then it uses "−" and a warning style with icon (not color-only); balance 0 shows `0.00`, never `−0.00`. *(v2)*
- **AC3** — Given I add/edit/delete a transaction, When I return to the dashboard, Then totals reflect the change.
- **AC4** — Given no transactions this month, When the dashboard loads, Then totals show 0.00 plus an empty-state CTA to add a slip.
- **AC5** — Given totals up to 99,999,999.99, When rendered at 360px, Then numbers do not overflow (font scales or wraps). *(v2)*

#### OMX-019 — Category breakdown chart (horizontal bar)
**Priority:** Should · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #3
**Story:** As a user, I want to see expenses by category so that I know what I spend the most on.

**Acceptance Criteria**
- **AC1** — Given expenses in the selected month, When the dashboard loads, Then a **hand-rolled SVG horizontal bar chart** shows each category's amount and % (1 decimal) sorted descending; % totals may differ from 100% by ±0.1% due to rounding. *(v2)*
- **AC2** — Given the chart, When rendered, Then each row has a visible text label and value, bars have ≥ 3:1 contrast against the background, a single accent color is used (no reliance on color to distinguish categories), and an accessible text table/summary exists. *(v2)*
- **AC3** — Given each bar row is a `<button>` (≥ 44px tall), When I activate it, Then I go to Transactions filtered by that category (if OMX-015 is done; otherwise to Transactions of that month). *(v2)*
- **AC4** — Given no expenses, When rendered, Then an empty state replaces the chart.
- **AC5** — Given `prefers-reduced-motion`, When rendered, Then no animation runs. *(v2)*

#### OMX-020 — Monthly trend chart
**Priority:** Should · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #4
**Story:** As a user, I want to see income vs expense over recent months so that I can see whether my finances are improving.

**Acceptance Criteria**
- **AC1** — Given saved data, When the dashboard loads, Then a hand-rolled SVG grouped bar chart shows income and expense for the 6 months ending at the selected month (crossing years correctly, e.g. ส.ค. 2569 – ม.ค. 2570). *(v2)*
- **AC2** — Given a month with no data, When rendered, Then it shows 0 (not omitted).
- **AC3** — Given the chart, When rendered, Then income/expense are distinguished by pattern/order + text legend (not color-only), month labels follow the language (พ.ย. / Nov), and a "ดูเป็นตาราง / View as table" toggle shows the data table. *(v2)*

### E6 — Data & Persistence

#### OMX-021 — Persist data in localStorage
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want my transactions saved in my browser so that they are still there next time I open the app.

**Acceptance Criteria**
- **AC1** — Given I save transactions, When I reload or reopen the app in the same browser, Then all transactions and my language preference are restored.
- **AC2** — Given stored data, When saved, Then it uses one versioned envelope `omx.v1` `{version: 1, transactions, settings}` validated by schema on load (R8). *(v2)*
- **AC3** — Given localStorage is full or throws (quota, private mode, `SecurityError`), When saving fails, Then a dismissible banner suggests JSON export, in-memory state rolls back, and the stored value is byte-for-byte identical to before the failed save. *(v2)*
- **AC4** — Given corrupted or unknown-version stored JSON, When the app loads, Then it does not crash, copies the raw value to `omx.v1.corrupt.<timestamp>`, and shows a recovery banner with "ส่งออกข้อมูลดิบ / Export raw data". *(v2)*
- **AC5** — Given localStorage is entirely unavailable on first load, When the app starts, Then it still renders (in-memory mode) with a banner explaining data won't be kept. *(v2)*
- **AC6** — Given the app is open in two tabs, When one tab saves, Then the other tab reloads state from storage via the `storage` event before its next write (no silent overwrite). *(v2 — QA Q6)*
- **AC7** — Given Settings → About, When viewed, Then it states data is stored only in this browser, may be cleared by the browser (e.g. Safari after inactivity), and recommends regular backup.

#### OMX-022 — JSON backup export / import
**Priority:** Should · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #5
**Story:** As a user, I want to export and import my data as a JSON file so that I can back up or move to another device.

**Acceptance Criteria**
- **AC1** — Given "ส่งออกข้อมูล / Export data" → JSON, When done, Then `omnitrix-money-backup-YYYYMMDD.json` (local Asia/Bangkok date) downloads with schema version, export timestamp and all transactions.
- **AC2** — Given I choose a backup file, When it is valid, Then a preview shows "ไฟล์มี 120 รายการ, ซ้ำ 30 / File has 120 transactions, 30 duplicates" and I choose **Merge** (default; dedupe by transaction ID) or **Replace** (destructive; second confirmation); a summary "นำเข้า N รายการ / Imported N" is shown. Importing the same file twice with Merge yields "Imported 0". *(v2)*
- **AC3** — Given an invalid file (not JSON, wrong schema, newer version, > 5 MB), When importing, Then nothing changes and an error explains why. *(v2)*
- **AC4** — Given I cancel at any confirmation, When closed, Then nothing changes. *(v2)*

#### OMX-023 — CSV export
**Priority:** Should · **Pts:** 2 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #6
**Story:** As a user, I want to export transactions to CSV so that I can analyse them in Excel/Google Sheets.

**Acceptance Criteria**
- **AC1** — Given "ส่งออกข้อมูล / Export data" → CSV, When done, Then a UTF-8 CSV with BOM downloads with columns `date,time,type,category,amount,payee,note,source`; `date` = `YYYY-MM-DD` (CE), `amount` = positive number with 2 decimals and no thousand separator, `type` = `income|expense`, `category` = category name in the current UI language. *(v2)*
- **AC2** — Given scope "เดือนที่เลือก / Selected month" or "ทั้งหมด / All", When exporting, Then only that range is exported; an empty range yields a header-only file with a notice.
- **AC3** — Given a field with comma, quote or newline, When exported, Then it is escaped per RFC 4180.
- **AC4** — Given a payee/note starting with `=`, `+`, `-`, `@`, Tab or CR, When exported, Then it is prefixed with `'` (CSV formula-injection protection, OWASP). *(v2)*
- **AC5** — Given the exported file, When opened in Excel (Win/Mac) and Google Sheets, Then Thai text displays correctly — *manual test*. *(v2)*

### E7 — Platform, i18n & UX Quality

#### OMX-024 — TH / EN language switch
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a Thai or English-speaking user, I want to switch the UI language so that I can use the app comfortably.

**Acceptance Criteria**
- **AC1** — Given first visit, When the app loads, Then language = TH if `navigator.languages[0]` starts with `th` (e.g. `th-TH`), otherwise EN. *(v2)*
- **AC2** — Given the "TH | EN" text switch (header on desktop, compact header + Settings on mobile; each option has its own `lang` attribute), When I toggle it, Then all UI text, category names, dates, month names and number formats switch immediately without reload, including open dialogs, errors and toasts. *(v2)*
- **AC3** — Given I switch language, When I reopen the app, Then my choice is remembered.
- **AC4** — Given language changes, When it does, Then `<html lang>` updates to `th` / `en`.
- **AC5** — Given the i18n resource files, When CI runs, Then a check verifies TH and EN have identical key sets with no empty values, and the e2e smoke on each screen finds no raw keys and no "missing key" console warnings. *(v2)*
- **AC6** — Given the Designer's copy deck v1, When implemented, Then all strings come from it (key-based). *(v2)*

#### OMX-025 — Mobile-first responsive layout & navigation
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a mobile user, I want an app that fits my phone screen so that I can record slips on the go.

**Acceptance Criteria**
- **AC1** — Given viewport widths 320, 360, 768 and 1280px (and one landscape phone size), When I use every screen, Then there is no horizontal scrolling and content is readable (WCAG 1.4.10). *(v2)*
- **AC2** — Given mobile, When navigating, Then a bottom nav shows หน้าหลัก/Home · รายการ/Transactions · **เพิ่ม/Add** (prominent centre) · ตั้งค่า/Settings, respecting iOS safe-area; Add opens an action sheet: อัปโหลดสลิป/Upload slip · Google Photos · กรอกเอง/Add manually; ≥ 1024px uses a side nav in the same order. *(v2)*
- **AC3** — Given the active tab, When rendered, Then it has icon + label + indicator and `aria-current="page"`. *(v2)*
- **AC4** — Given routing, When I deep-link or refresh any screen on GitHub Pages, Then it loads (HashRouter, e.g. `#/transactions`), no 404. *(v2)*
- **AC5** — Given design tokens (colors, spacing, radius, type scale as CSS custom properties), When the app renders, Then body text is ≥ 16px, Thai line-height ≥ 1.6, amounts use `tabular-nums`, and the Thai/English font is self-hosted (no Google Fonts request). *(v2)*

#### OMX-026 — Empty states & error handling
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user, I want helpful messages when there is no data or something goes wrong so that I always know what to do next.

**Acceptance Criteria**
- **AC1** — Given no transactions at all, When I open Dashboard/Transactions, Then a first-use empty state explains the app and offers "อัปโหลดสลิป / Upload slip" and "กรอกเอง / Add manually".
- **AC2** — Given a filter/search with no results, When shown, Then the message says no matches and offers to clear filters.
- **AC3** — Given a screen component throws, When it occurs, Then an error boundary shows a friendly message with "โหลดใหม่ / Reload", no stack trace or financial data is shown, and stored data is not lost (verified by component test). *(v2)*
- **AC4** — Given the device is offline, When I use network features (first OCR model download, Google Photos), Then an app banner explains offline; when back online, Retry works; other features keep working. *(v2)*
- **AC5** — Given all messages, When displayed, Then they follow the Designer's empty/error catalogue (what happened + what to do next), exist in TH and EN, and are announced via `aria-live` where appropriate. *(v2)*
- **AC6** — Given data screens, When loading, Then skeletons are shown instead of bare spinners. *(v2)*

#### OMX-027 — Accessibility (WCAG 2.1 AA)
**Priority:** Must · **Pts:** 3 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a user with visual or motor impairments, I want the app to work with keyboard and screen readers so that I can manage my money independently.

**Acceptance Criteria**
- **AC1** — Given keyboard-only use, When I tab through every screen, Then all actions are reachable in logical order with visible focus; a "ข้ามไปเนื้อหา / Skip to content" link exists; dialogs (native `<dialog>`) trap/restore focus and close with Esc. *(v2)*
- **AC2** — Given a route change, When the new screen renders, Then focus moves to its main heading. *(v2)*
- **AC3** — Given forms, When used with a screen reader, Then every input has a label and errors are linked (`aria-describedby`) and announced; verified with NVDA + Chrome, VoiceOver + iOS Safari, TalkBack smoke. *(v2)*
- **AC4** — Given text and UI components, When checked, Then contrast ≥ 4.5:1 for text and ≥ 3:1 for UI components; meaning is never conveyed by color alone.
- **AC5** — Given 200% zoom / large OS text, When used, Then content remains usable.
- **AC6** — Given axe-core (Playwright) on Dashboard, Transactions, Add slip, Review, Manual form and Settings, When run, Then 0 critical and 0 serious violations, and Lighthouse a11y ≥ 90. *(v2)*
- **AC7** — Given `prefers-reduced-motion`, When enabled, Then non-essential animations are disabled.
- **AC8** — Given interactive elements, When measured, Then touch targets are ≥ 44×44 px (moved here from OMX-025). *(v2)*

#### OMX-028 — Deploy to GitHub Pages via GitHub Actions
**Priority:** Must · **Pts:** 3 · **Status:** In QA — B3 closed (v7) · **Sprint:** S2 (remaining 1)
> *(v4, 2026-11-23)* B1 ส่วน push/CI ปิดแล้ว — ทุก job ใน `ci.yml` เขียวบน GitHub แต่ `deploy.yml` ล้มที่ `configure-pages` เพราะ repo เป็น private และยังไม่เปิด Pages → live URL ตอบ 404 (FB-012). Blocker ใหม่ **B3** owner = repo owner (ผู้ใช้), PO ติดตาม. AC1, AC3, AC4 คาดว่าผ่านแล้วจาก CI run แต่ยืนยันพร้อม AC2 หลัง deploy สำเร็จครั้งแรก
> *(v5, grooming)* Remaining ≈ 1 pt: Dev ยืนยันว่า **ไม่ต้องแก้ workflow** · task ใน 028 (ไม่เพิ่ม pts): step ตรวจ Pages ก่อน `configure-pages` ที่พิมพ์ error อ่านง่าย ("Pages is not enabled… private repos need a paid plan") · ถ้า repo ต้องเปลี่ยนเป็น public (UQ2): รัน gitleaks full history + ยืนยันว่าไม่มีรูปสลิปจริงใน `git log --all` ก่อนเปลี่ยน · การอัปเกรด actions Node 20 → 24 = tech debt (parked)
> *(v8, Day 1)* QA: AC2–AC5 ✓ บน live · **AC1 — PO ตัดสิน: ต้องพิสูจน์จริง** = draft PR จาก branch ทิ้งที่มี test ล้มโดยตั้งใจ (TC-138) + `workflow_dispatch` ของ `deploy.yml` บน branch นั้น ต้องเห็น `Build for Pages`/`Deploy` = skipped · ห้าม merge/push เข้า `main` · fallback: ถ้า dispatch บน branch ไม่ได้ → PO รับ run PR ที่แดง + `needs: ci` เป็นลายลักษณ์อักษร (planning §9.5)
> *(Dev, Day 1 — AC1 evidence)* draft PR [#1](https://github.com/jaijimjim/spendy-project/pull/1) จาก branch ทิ้ง `ci/omx-028-failing-proof` (unit test ล้มโดยตั้งใจ, DO NOT MERGE; `deploy.yml` เหมือน `main` ทุกไบต์) → CI PR [`45218335317`](https://github.com/jaijimjim/spendy-project/actions/runs/45218335317) แดงที่ `npm run test:coverage` · **`workflow_dispatch` ของ `deploy.yml` บน branch นั้น [`45218667703`](https://github.com/jaijimjim/spendy-project/actions/runs/45218667703): `ci` แดง → `Build for Pages` = skipped, `Deploy` = skipped** · PR ปิดแล้ว (ไม่ merge) · เพิ่ม guard `if: github.ref == 'refs/heads/main'` ที่ `Build for Pages` (dispatch บน branch อื่น = CI อย่างเดียว) + `.gitleaksignore` (false positive ที่ทำให้ Secret scan แดงทุกครั้งที่ dispatch) ใน PR OMX-048 → ส่ง QA
> *(v7, Sprint 2 Planning)* **B3 ปิดแล้ว:** ผู้ใช้เปลี่ยน repo เป็น public + ชื่อ `spendy-project` และตั้ง Pages Source = GitHub Actions · run `45208481550` (commit `6ebe779`) ผ่านทุก job รวม Build for Pages + Deploy · live https://jaijimjim.github.io/spendy-project/ ขึ้นหน้า "Home · Spendy Money" → AC2 ผ่านเบื้องต้น · เหลือ AC5 (README live URL) + ยืนยัน AC1 ผ่าน PR แรกของ Sprint 2
**Story:** As the customer, I want the app hosted on a public URL so that anyone can access it from outside without installing anything.

**Acceptance Criteria**
- **AC1** — Given a push/merge to `main`, When the workflow runs, Then it runs `npm ci`, typecheck, lint, i18n check, unit tests, build and e2e smoke, then deploys via `actions/deploy-pages`; any failed step blocks deployment (verified with an intentionally failing PR).
- **AC2** — Given the deployment, When I open `https://jaijimjim.github.io/spendy-project/` *(v7; เดิม `omnitrix-project`)*, Then the app loads with the correct base path; assets, hash routes and self-hosted Tesseract worker/core/language files all resolve.
- **AC3** — Given the repository **variable** `VITE_GOOGLE_CLIENT_ID`, When the workflow builds, Then it is injected at build time; CI builds both with and without it and both succeed (without → OMX-004 state). *(v2)*
- **AC4** — Given Tesseract assets, When building, Then they are copied from pinned npm packages at build time (not committed to git, no CDN). *(v2)*
- **AC5** — Given the README, When read, Then it includes the live URL, local dev steps, and deployment/config notes.

### E8 — Non-functional Requirements

#### OMX-029 — NFR — Performance budget *(rewritten v2)*
**Priority:** Should · **Pts:** 3 · **Status:** Ready — carry-over AC1/AC3/AC5 (remaining 2) · **Sprint:** ~~S2~~ → S3-stretch #2 *(v11)*
**Story:** As a user on a mid-range phone, I want the app to load and respond quickly so that recording slips doesn't feel slow.

**Reference devices:** 1 mid-range Android (2023–2024, e.g. Samsung Galaxy A-series) + 1 iPhone 2–3 generations old; exact models owned by the team are recorded in the QA test plan.

**Acceptance Criteria**
- **AC1 (load)** — Given Lighthouse **mobile preset** (simulated Slow 4G, 4× CPU throttle) on the deployed URL, When run 3 times, Then median LCP ≤ 2.5 s.
- **AC2 (bundle)** — Given the production build, When CI runs the bundle-size check, Then JavaScript loaded before first interaction ≤ 300 KB gzipped; Tesseract and charts are not in the initial bundle (dynamic import).
- **AC3 (OCR time)** — Given the OCR model is cached, When processing 5 synthetic 1080×2400 PNG slips on each reference device, Then median OCR time ≤ 15 s per image.
- **AC4 (downscale)** — Given an image whose long edge > 2,000 px, When queued, Then it is downscaled to 2,000 px before OCR (unit-tested), and the image object URL is revoked after use.
- **AC5 (data scale)** — Given 1,000 seeded transactions (JSON fixture), When opening Dashboard or Transactions, Then render completes ≤ 1 s measured by in-app performance marks on the reference devices.

#### OMX-030 — NFR — Privacy: images stay in the browser
**Priority:** Must · **Pts:** 2 · **Status:** Accepted (pending deploy) · **Sprint:** S1
**Story:** As a privacy-conscious user, I want my slip images and financial data to stay on my device so that my personal information is not exposed.

**Acceptance Criteria**
- **AC1** — Given the full flow upload → OCR → review → save, When an automated network allowlist test runs, Then all requests go to the app's own origin (including Tesseract assets and fonts); Google domains (`accounts.google.com`, `apis.google.com`, `photospicker.googleapis.com`, `*.googleusercontent.com`) are allowed only during Google Photos import; POST/PUT to any other origin = 0. *(v2)*
- **AC2** — Given the app, When inspected, Then there is no third-party analytics/tracking, and a CSP `<meta>` restricts `connect-src` to self + the Google domains above. *(v2)*
- **AC3** — Given saved data, When stored, Then full images are not persisted (only derived fields + hash).
- **AC4** — Given Settings → danger zone "ลบข้อมูลทั้งหมด / Delete all data", When I confirm (default focus = Cancel), Then `omx.v1`, any `omx.v1.corrupt.*` backups and the in-memory OCR queue are cleared. *(v2)*
- **AC5** — Given the Add screen, When shown, Then a trust message with lock icon reads "รูปของคุณไม่ถูกส่งออกจากเครื่อง / Your images never leave this device" linking to the Privacy section (TH/EN) that explains what is processed and where. *(v2)*

#### OMX-031 — NFR — Security & configuration hygiene
**Priority:** Should · **Pts:** 2 · **Status:** Accepted (pending deploy) · **Sprint:** S1-stretch #10
**Story:** As the team, we want safe defaults so that the public app does not expose secrets or allow injection.

**Acceptance Criteria**
- **AC1** — Given the repository, When CI runs gitleaks, Then no secrets are found (Client ID via Actions variable; no client secret used).
- **AC2** — Given OCR text, payee and notes, When rendered, Then they are text only; ESLint `react/no-danger` is an error; a synthetic slip and a JSON backup containing `<img src=x onerror=alert(1)>` do not execute script. *(v2)*
- **AC3** — Given imported JSON, When parsed, Then it is schema-validated (zod) before use.
- **AC4** — Given the OAuth flow, When complete, Then only the minimum Photos Picker scope was requested and no token exists in localStorage/sessionStorage.

### E9 — Future

#### OMX-039 — Detect received transfers via owner name/account *(new v2, from Dev grooming input)*
**Priority:** Could · **Pts:** 3 · **Status:** New — deferred to Sprint 3 (v5) · **Sprint:** S4 candidate *(v11)* · **Depends on:** OMX-009, OMX-049 (payee ถูกต้อง), OMX-050b (`fold()` สำหรับเทียบชื่อ), Designer spec Settings "ชื่อของฉัน" (M)
**Story:** As a user who receives transfer slips from other people, I want the app to recognise slips where I am the recipient so that they are recorded as income automatically.

**Acceptance Criteria (draft — refine in next grooming)**
- **AC1** — Given Settings "ชื่อของฉัน / My names", When I add one or more names (TH/EN) and optionally the last 4 digits of my accounts/PromptPay, Then they are stored locally in `settings`.
- **AC2** — Given a transfer slip whose recipient (after removing prefixes นาย/นาง/นางสาว/Mr./Ms., spaces, and allowing ≤ 2 character OCR differences) matches one of my names, When classified, Then type = Income, category = `other_income`, confidence = High if account digits also match, otherwise Medium.
- **AC3** — Given the sender matches my name, When classified, Then type = Expense with High confidence.
- **AC4** — Given no names are configured, When classifying, Then behaviour is unchanged from OMX-006.
- **AC5** *(v8, BUG-014 r08)* — Given an expense "โอนเงินสำเร็จ" slip whose recipient matches my names (transfer to my own account at another bank), When classified, Then category = `transfer` (Medium) and the payee shows my name; verified on `tests/fixtures/real-slips/redacted/r08.txt`.

### New items from Sprint 1 Review / Retrospective (v3)

#### OMX-040 — Robust Thai-digit amount extraction (BUG-007)
**Priority:** Could · **Pts:** 2 · **Status:** Ready · **Sprint:** ~~S2~~ → S3-stretch #4 *(v11)* *(v8 scope change — สลิปจริง 16 ใบไม่พบปัญหาเลขไทย; ส่วน "prefer 2-decimal candidate" บางส่วนมากับ OMX-053)* · **Source:** BUG-007 (Low), Sprint 1 Review
**Story:** As a user whose slip shows Thai digits, I want the amount to be read correctly so that I don't need to type it.

**Acceptance Criteria**
- **AC1** — Given OCR text with mixed Thai/Arabic digits next to an amount label (e.g. `๓๕๒.๕6๐ บาท`), When extracted, Then digits are normalized and the candidate with exactly 2 decimals that fits the surrounding pattern is chosen (`35250` satang for the BUG-007 fixture), otherwise the field stays empty (no wrong guess).
- **AC2** — Given Layer B image `b16-bill-water-thai-digits.png`, When the benchmark runs, Then amount is correct and the Layer B amount accuracy is ≥ 96.3% (no regression on other images).
- **AC3** — Given existing Layer A fixtures, When unit tests run, Then all still pass.

#### OMX-041 — Google Photos per-item Failed row + Retry (K1)
**Priority:** ~~Must~~ Won't *(v12)* · **Pts:** 2 · **Status:** **Won't — removed by user decision 30 ธ.ค. 69 (FB-019)** · **Sprint:** — · **Source:** Dev K1, closes OMX-003b AC5
**Story:** As a user importing from Google Photos, I want each photo that fails to download to show its own Retry so that I don't lose photos when the network flickers.

**Acceptance Criteria**
- **AC1** — Given a Google Photos download fails (network, 401/403, timeout), When the import continues, Then that photo appears in the queue as a Failed row with its thumbnail/name and "ลองใหม่ / Retry"; other items continue.
- **AC2** — Given I press Retry and the token has expired, When retrying, Then a new token is requested (silent or consent) and the download is retried once more.
- **AC3** — Given all failed items are retried successfully, When done, Then they are OCR-processed like other items and the summary count updates; screen readers hear the status change (`aria-live`).
- **AC4** — Given the stub Google wrapper, When e2e tests run, Then failure → Retry → success is covered.

#### OMX-042 — Real-slip accuracy measurement (Layer C + UAT)
**Priority:** Must · **Pts:** 3 · **Status:** **Done** *(v8, PO accept 2026-11-23)* · **Sprint:** S2 · **Source:** QA risk R1, UAT exit #3
> *(v8)* **PO acceptance:** n = 16 สลิปจริง (make 9 · K PLUS 6 · Krungthai 1) — report `docs/qa/test-summary-report.md` §9, fixture `tests/fixtures/real-slips` (redacted text + `expected.json`; รูป/OCR ดิบ git-ignored, local-only) · AC1 ยอมรับ scope = **3 แอปที่ผู้ใช้ใช้จริง** (รายชื่อธนาคารใน AC1 เขียนก่อนมีข้อมูล) · AC2 ✓ (BUG-011…015, FB-014/015) · AC3 ✓ (`realSlips.test.ts` ratchet ใน CI) · **AC4 + bank mix ที่ขาด → OMX-057** · baseline: type 16/16, amount 13/16 (ผิด 2), date 13/16, time 16/16, payee 0/16, category 2/16 (ใบชัด 0/9)
**Story:** As the PO, I want accuracy measured on real, redacted slips so that we know whether the app meets the MVP metrics outside synthetic data.

**Acceptance Criteria**
- **AC1** — Given ≥ 11 redacted real slips (≥ 2 each of K PLUS, SCB EASY, Krungthai NEXT, PromptPay + 3 salary formats) stored privately (never committed), When QA runs the benchmark locally, Then a report lists type/amount/date/category accuracy per bank/format without any personal data.
- **AC2** — Given the report, When compared with the MVP metrics (amount ≥ 80%, type ≥ 90%, category ≥ 60%), Then gaps are logged as FB items with proposed rule/fixture changes.
- **AC3** — Given each failure, When analysed, Then its OCR text, with personal data replaced by fake values, is added as a Layer A fixture.
- **AC4** — Given UAT participants process their own slips on their own devices, When UAT ends, Then their correction rate (fields edited on Review) is collected anonymously by the participant reporting counts (no data leaves the device).

#### OMX-043 — Real-device & assistive-tech verification (Tier 1)
**Priority:** Must · **Pts:** 3 · **Status:** Ready · **Sprint:** ~~S2~~ → **S3** carry-over *(v11, session U-2)* · **Source:** QA condition C5, 12 Blocked TCs
**Story:** As a mobile user, I want the app verified on real phones and screen readers so that it works where I actually use it.

**Acceptance Criteria**
- **AC1** — Given the Pages build, When QA runs journeys 1–7 on a mid-range Android (Chrome) and an iPhone (Safari, latest and latest-1), Then all Must TCs pass, including native picker/camera (OMX-001 AC7), safe-area and Google Photos popup/tab behaviour.
- **AC2** — Given NVDA + Chrome, VoiceOver + iOS Safari, and a TalkBack smoke, When the main flows are run, Then there is no a11y blocker (OMX-027 AC3).
- **AC3** — Given a CSV export, When opened in Excel (Win/Mac) and Google Sheets, Then Thai text displays correctly (OMX-023 AC5).
- **AC4** — Given the results, When recorded in `docs/qa/test-cases.md`, Then the 12 previously Blocked TCs are Pass/Fail (none Blocked unless B2 is still open).

#### OMX-044 — Transaction list virtualization (large months)
**Priority:** Should · **Pts:** 3 · **Status:** New · **Source:** Dev K4, OMX-014 AC6 / OMX-029 AC5
**Story:** As a heavy user, I want long transaction lists to stay smooth so that the app doesn't lag with many entries.

**Acceptance Criteria**
- **AC1** — Given a month with > 200 transactions, When the list renders, Then only visible rows (+ overscan) are mounted and sticky date headers still work.
- **AC2** — Given 1,000 seeded transactions, When opening Transactions on the reference devices, Then first render ≤ 1 s and no long task > 200 ms while scrolling.
- **AC3** — Given keyboard and screen-reader use, When navigating the virtualized list, Then focus order, row count announcements and find-in-page behaviour stay acceptable (documented trade-offs).
- **AC4** — Given virtualization, When measured, Then the initial JS budget (≤ 300 KB gz) still holds.

#### OMX-045 — Salary slip date rule when the pay-period end is in the future (O2)
**Priority:** Could · **Pts:** 1 · **Sprint:** ~~S2~~ → S4 candidate *(v11)* *(v8)* · **Status:** Ready — **PO decision (Sprint 2 grooming): option A** (date = today ถ้าวันนี้อยู่ใน pay period; ไม่ยกเว้น R3 future-date rule) · **Source:** QA O2
**Story:** As a salaried user, I want a salary slip without a pay date to be dated sensibly so that it lands in the right month.

**Acceptance Criteria (draft, depends on the decision)**
- **AC1** — Given a salary slip with no pay date whose period is the current month (period end in the future), When extracted, Then the date = today if today is within the pay period *(option A)* or the period end *(option B, allows a future date for salary only)*. The PO picks one at grooming.
- **AC2** — Given the chosen rule, When Review opens, Then a hint explains how the date was chosen.

#### OMX-046 — Search placeholder fits at 320px (O5)
**Priority:** Could · **Pts:** 1 · **Status:** Ready · **Sprint:** ~~S2~~ → S3-stretch #3 *(v11)* *(v8)* · **Source:** QA O5
**Story:** As a user on a very small screen, I want the search hint to be fully readable so that I know what I can search.
- **AC1** — Given 320px width, TH and EN, When Transactions renders, Then the search placeholder is not truncated (shorter copy or responsive placeholder approved by the Designer); the 375px behaviour is unchanged.

#### OMX-047 — Manual light/dark theme switch
**Priority:** Could · **Pts:** 2 · **Status:** New — deferred to Sprint 3 (v5, Designer: auto theme ใช้ได้แล้ว ไม่ช่วย Sprint Goal) · **Source:** Designer retro (dark mode ships automatic only)
**Story:** As a user, I want to choose light, dark or system theme so that the app suits my preference regardless of device setting.
- **AC1** — Given Settings → Theme (ระบบ/System · สว่าง/Light · มืด/Dark), When I choose an option, Then `<html data-theme>` updates immediately and the choice persists in `settings`.
- **AC2** — Given either theme, When checked, Then contrast stays at WCAG AA (existing token tables) and axe reports 0 critical/serious.

#### OMX-048 — Post-deploy verification on GitHub Pages (DoD closure)
**Priority:** Must · **Pts:** **3** *(v8: +1 Dev `post-deploy.yml`)* · **Status:** In Progress (Sprint 2 Day 1, QA + PO) · **Sprint:** S2 · **Source:** Sprint 1 Review (QA condition C1). Depends on OMX-028 (B3 closed v7)
> *(v8)* Live smoke ผ่าน (QA §8) แต่ AC1–AC3 รันจาก sandbox ไม่ได้ (proxy บล็อก `github.io`) → **Dev task:** `.github/workflows/post-deploy.yml` (`workflow_run` หลัง "Deploy to GitHub Pages" สำเร็จ + `workflow_dispatch`) 3 jobs: `e2e-live` (Playwright `E2E_BASE_URL`, mobile + desktop) → AC1 · `lighthouse-live` (Lighthouse CI mobile ×3, assert a11y ≥ 0.90, บันทึก LCP) → AC2 + OMX-029 AC1 · `har-live` (Playwright `recordHar`, **สลิปสังเคราะห์เท่านั้น**, upload → real OCR → save → reload; assert host allowlist + Tesseract same-origin + cache visit 2) → AC3 · artifacts ให้ QA review · fallback: รันคำสั่งเดียวกันจากเครื่องที่เข้า github.io ได้ (planning §9.6)
> *(Dev, Day 1)* `post-deploy.yml` ทำแล้วใน draft PR (branch `ci/omx-028-048`): jobs `live-ready` → `e2e-live` (AC1; ไม่รวม Google Photos + Layer B benchmark) · `lighthouse-live` (AC2; `@lhci/cli@0.16.1`, `/` + `#/add` ×3, median ใน job summary) · `har-live` (AC3; `tests/e2e/live-har.spec.ts` project `live`, สลิปสังเคราะห์ b02/b05, visit 2 ตรวจว่า Tesseract ไม่ถูกดาวน์โหลดซ้ำ — traineddata มาจาก IndexedDB, worker/core จาก HTTP cache) · `workflow_run` ทำงานหลัง merge เข้า `main` เท่านั้น → orchestrator merge แล้ว *Run workflow* เพื่อยืนยัน · AC4 = PO (ไม่ automate)
**Story:** As the PO, I want every accepted story verified on the deployed Pages build so that Sprint 1 work becomes formally Done.

**Acceptance Criteria**
- **AC1** — Given the first successful deploy, When QA runs the e2e suite with `E2E_BASE_URL=https://jaijimjim.github.io/spendy-project/` *(v7)*, Then all non-Google journeys pass.
- **AC2** — Given the Pages URL, When Lighthouse mobile runs (median of 3), Then a11y ≥ 90 and LCP is recorded (OMX-029 AC1).
- **AC3** — Given a HAR capture of upload → OCR → save on Pages, When reviewed, Then no request leaves the allowlist (OMX-030), and Tesseract assets load from our origin and are cached on the second visit.
- **AC4** — Given AC1–AC3 pass, When the PO reviews, Then all stories in status "Accepted (pending deploy)" move to **Done** and the build is tagged `v0.1.0-uat`.

### New items from real-slip feedback (v4 → groomed v5)

> ที่มา: **FB-011** — ผู้ใช้ทดสอบสลิปจริงของตัวเอง 3 ใบ (14 พ.ย. 69): ยอด/วันที่/เวลา/ประเภท 3/3 · หมวดหมู่ 1/3 · ผู้รับ 0/3 (QA: TC-163 Fail interim n = 3) · ผู้ใช้เลือก **ไม่ทำ hotfix** → Sprint 2 · groomed 2026-11-23 (`sprints/sprint-2/01-grooming-minutes.md`)
>
> **Privacy rule (ใช้กับ OMX-049, 050a, 050b, 051):** **ห้าม commit รูปสลิปจริง** (repo ปัจจุบันเป็น **private** แต่กฎนี้ใช้เสมอ ไม่ว่า repo จะ private หรือ public — และอาจต้องเปลี่ยนเป็น public เพื่อเปิด Pages, UQ2) และห้าม commit OCR text ที่ยังมีข้อมูลส่วนตัว. Fixture = **OCR text ที่ปิดข้อมูลแล้วเท่านั้น** ตาม redaction guideline ของ QA (`grooming/sprint-2-qa.md` §2): ชื่อบุคคล → ชื่อสมมติความยาวใกล้เคียง คงคำนำหน้า, เลขบัญชี → **คง pattern masked** (`XXX-X-X0000-X`) เปลี่ยนตัวเลข, Ref/Biller ID/QR payload → ค่าปลอมความยาวเท่าเดิม, ชื่อร้าน → คง keyword ที่ตัดสิน category ("ไก่ย่าง", "FOOD", "ลาชาดาเพย") แต่เปลี่ยนส่วนที่ระบุตัวร้าน, **คง OCR noise เดิมทุกตัว**. QA ตรวจ redaction ก่อน merge; สงสัยว่าปิดไม่หมด → ไม่ commit (R7, OMX-042 AC3). fixture id `real-redacted-*`
>
> **OCR noise ที่พบในสลิปจริง (ต้องอยู่ใน fixture):** "พ.ย." → "พ.ุย." (date parser รองรับแล้วจาก BUG-001 — ใช้เป็น regression guard) · "ชำระเงิน" → "ชําระเจิน" (ทำให้ type ตกไป rule weak → confidence Medium) · ตัวอักษรขยะจากรูปการ์ตูน/QR code · ลูกศร "↓" หายหรือเป็นขยะ (`V`, `J`, `|`, `+`)
>
> **Fixture source (UQ1):** (A) ผู้ใช้คัดลอก OCR text จากหน้า Review (raw text, OMX-012b) แล้วปิดข้อมูลเองก่อนส่ง หรือ (B) fallback ถ้าไม่ได้ภายใน **Sprint 2 Day 2**: QA สร้าง synthetic จากคำบรรยาย FB-011 + seed S1–S4 จาก spike ของ Dev (ความมั่นใจต่ำกว่า). Dev เริ่มจาก seed ได้ แล้วสลับเป็น fixture จริงเมื่อมา
>
> **Joint dependency (spike Dev S2/S4):** สลิป "จ่ายบิล" + ไก่ย่าง แก้ได้ก็ต่อเมื่อมีทั้ง **OMX-049 และ OMX-050a** → ทั้งสอง (และ 050b) commit เป็นชุดเดียว ห้ามตัดตัวใดตัวหนึ่งออกตอน scope cut · ลำดับทำ **051 → 049 → 050a → 050b** (051 ขนานได้ตั้งแต่ Day 1)

#### OMX-059 — UI refresh ด้วย Impeccable skill *(new, คำขอผู้ใช้ 14 ธ.ค. 69)*

> **(v10) PO: ปิดเป็น spike Done (15 ธ.ค.)** — AC1 ✓ (skill pin `pbakaus/impeccable` @ `0e4429a`, ใช้เป็น checklist ไม่รัน launcher) · AC2 ✓ รายงาน `docs/design/omx-059-ui-audit.md` (15 ข้อ, health 14/20, mockup — branch `design/omx-059-audit` `d29c092`, ยังไม่เข้า `main`) · **AC3–AC5 (polish) ย้ายไปเป็น slice OMX-060a/060b/061/062/063 + OMX-058 AC8** ด้านล่าง — AC4 (a11y ไม่ถอย) และ AC5 (before/after) ใช้กับทุก slice

**Priority:** Should · **Pts (PO est.):** 5 · **Owner:** Designer (+ Dev) · **Sprint:** S3 candidate · **Epic:** E7

- **AC1** — ติดตั้ง skill `impeccable` จาก `pbakaus/impeccable` (Apache-2.0, pin เวอร์ชัน/commit) ไว้ที่ `.claude/skills/impeccable/` และตรวจเนื้อหา skill + scripts ก่อนใช้
- **AC2** — Designer รัน audit/critique บนหน้าหลัก (Home, Add slips, Review, Transactions, Settings) ที่ 320 / 390 / 1280px ทั้ง light/dark แล้วจัดลำดับ finding ร่วมกับ PO (รวม BUG-016 "รายจ่าย" ถูกตัดที่ 320px)
- **AC3** — Polish ผ่าน design tokens (`design/tokens.css`) และ copy deck เดิม ไม่เพิ่ม dependency runtime ใหม่ · bundle ไม่เกิน limit 300 KB gz
- **AC4** — ไม่ถอยหลัง: a11y score ≥ เดิม (Lighthouse 100), e2e + visual check ผ่าน, ข้อความ TH/EN ครบ
- **AC5** — บันทึก before/after (screenshot) ใน Sprint Review

#### OMX-052 — Rename app to Spendy Money *(new v6, FB-013)*

**Priority:** Must · **Pts:** 1 · **Status:** In QA — deployed in run `45208481550`, ยืนยัน AC บน live ใน OMX-048 *(v7)* · **Sprint:** S2 (chore, ทำก่อน Planning ตามคำขอผู้ใช้)

- **AC1** — Given the production build, When opened, Then `<title>`, meta description, sidebar brand และ copy deck TH/EN แสดง "Spendy Money"
- **AC2** — Given an export, Then filenames are `spendy-money-*.json|csv` and backup `app` = `spendy-money`
- **AC3 (backward compatible)** — Given a backup made before the rename (`app: "omnitrix-money"`), When imported, Then it imports normally; other `app` ids are still rejected (`errorSchema`)
- **AC4** — Storage key `omx.v1`, CSS token prefix `--omx-*` และ test hook `__OMX_TEST__` คงเดิม (internal, เปลี่ยนแล้วข้อมูลผู้ใช้หาย)
- **AC5** — Build/preview/e2e default base = `/spendy-project/`; deploy ใช้ `/<repo-name>/`

#### OMX-051 — Payee measurement in fixtures & benchmark (enabler) *(new v5, from grooming)*
**Priority:** Must (enabler ของ 049) · **Pts:** 2 · **Status:** In Progress (Day 1) · **Sprint:** S2 · **Owner:** QA (Dev pairs) · **Source:** Dev benchmark gap + QA estimate (grooming 2026-11-23)
**Story:** As the team, we want payee to be measured in Layer A and Layer B so that a payee fix (OMX-049) and any regression can be proven with numbers instead of eyeballing.

**Acceptance Criteria**
- **AC1 (Layer A schema)** — Given `QaFixture.expected`, When extended with optional `payee?: string`, Then `qaGolden.test.ts` compares it after `normalizePayee()` and existing fixtures without `payee` still pass unchanged.
- **AC2 (Layer B expected)** — Given `tests/fixtures/slips/expected.json`, When `payee` is added for all 27 synthetic slips (fake names), Then the real-OCR benchmark reports payee exact-match % and CER in `benchmark-results.json` — **report only, no gate** (OMX-009 AC6).
- **AC3 (baseline)** — Given the current `main` (before OMX-049), When the benchmark runs, Then the payee baseline is recorded in `docs/qa/test-summary-report.md` and used by OMX-049 AC7.
- **AC4 (no regression)** — Given the change, When CI runs, Then type/amount/date/category results on Layer A and the 27 Layer B slips are identical to before (test-infra change only).

#### OMX-049 — Recipient extraction for KBank / K PLUS arrow (↓) layout (BUG-009)
**Priority:** Must · **Severity:** High · **Pts:** **5** *(v8 PO prelim, เดิม 3 — Dev re-estimate trigger §6.2 เกิดแล้ว: หลายแอป/หลาย layout; Dev ยืนยัน Daily Day 2)* · **Status:** Ready → In Progress — DoR ✓ *(v8: มี real redacted fixtures แล้ว — แทนสมมติฐาน UQ1 = synthetic)* · **Sprint:** S2 · **Source:** FB-011 / BUG-009 · FB-014 (n = 16)
> *(v8 scope)* BUG-009 ขยาย: payee **0/16 ทุกแอป** (make 0/9, K PLUS 0/6, Krungthai 0/1) รวมใบ ชำระเงิน/จ่ายบิล/เติมเงิน ที่ผู้รับเป็นร้าน/biller/บริษัท (13/16) · layout เดียวกันทุกแอป = ชื่อผู้รับคือบรรทัดชื่อแรกหลังบรรทัดเลขบัญชี masked ของผู้โอน → AC1–AC4 ใช้กับ **make by KBank, K PLUS และ Krungthai** · ต้องทน mask ที่ OCR เพี้ยน (`2๐๐-%-%4417-%`, `2๐๐๐%-%4417-%`, `XXX=-X-XXXXXX8804-x`, `9๐๐๐%-๐๐๐๐๐%9183-%`), ข้ามบรรทัดชื่อธนาคาร ("ธ.กสิกรไทย", "กรงไทย") และ junk ลูกศร (`J`, `ง`, `ง/`, `WV`, `๐9`, `(ๆ`, `oy`, `dD`, `1โโธ(`), และ merchant 2 บรรทัด (บรรทัดแรก = payee, บรรทัดสอง = `payeeExtra`) · AC8 (3 ใบ FB-011) คงเป็น signal บนเครื่องผู้ใช้ — gate หลักย้ายไป **AC10**
**Depends on:** OMX-051 (AC7) · fixtures (UQ1 A/B) · extends OMX-009 AC1 · feeds OMX-010 / OMX-050a (`payee`, `payeeExtra`) · joint acceptance with 050a/050b on real slips
**Story:** As a K PLUS / KBank user, I want the app to read who I paid even when the slip shows the recipient under an arrow without a "ไปยัง/To" label, so that I can recognise each transaction later and the category is based on the right payee.

**Layout ที่พบ (make by KBank / K PLUS):** ชื่อผู้โอน → ธนาคาร/เลขบัญชีผู้โอนแบบ masked `XXX-X-X####-X` → ลูกศร "↓" (อาจหาย/เป็นขยะ) → **ชื่อผู้รับ / ร้าน** → (biller name บรรทัดสอง) → เลขบัญชีผู้รับ / PromptPay / Biller ID. ไม่มีป้าย "ไปยัง / ถึง / To"
**Scope decision (grooming):** fallback ใช้กับ **ทุกธนาคาร** ที่มี masked-account anchor แต่ **เฉพาะ type = expense** (ไม่ใช้กับสลิปรับเงิน/เงินเดือน — Dev R2); ถ้า Layer A ธนาคารอื่นพัง → จำกัดเฉพาะ K PLUS/KBank

**Acceptance Criteria**
- **AC1 (arrow layout)** — Given a redacted OCR fixture of a KBank/K PLUS expense slip with no recipient label, When extracted, Then payee = the first *name-like* line after the sender's masked account line and before the next account/ID line, equal to the expected redacted name after normalization (R4), and `payeeSource = 'arrow'`.
- **AC2 (noise tolerance)** — Given the arrow line is missing or OCR'd as junk (`↓`, `V`, `J`, `|`, `+`, a line of ≤ 2 non-name characters, cartoon/QR garbage), When extracted, Then up to 3 junk lines are skipped and AC1 still holds; Given the masked account is OCR'd with `x`/`X`/`×`/`*`, spaces around the dash or `–`/`—`, Then the anchor still matches.
- **AC3 (bill / merchant)** — Given a "จ่ายบิลสำเร็จ" or "ชำระเงินสำเร็จ" slip in the same layout, When extracted, Then payee = the merchant line (e.g. redacted "ร้านไก่ย่าง…", "บลูเพย-ลาชาดาเพย") shown **as OCR'd, not normalized** (Designer Q3); a second biller-name line (e.g. "… FOOD") is kept as `payeeExtra` for the categorizer and is not appended to the displayed payee; the Biller ID / reference line is never the payee.
- **AC4 (no sender confusion / no guess)** — Given the slip, When extracted, Then the sender's name is never returned as payee (sender-equality guard); Given no label and no anchor, or a received/salary slip, Then payee stays empty — same as Sprint 1.
- **AC5 (labeled layout unchanged)** — Given slips with a "ไปยัง / ถึง / To" label, When extracted, Then the label rule runs first and wins; all existing Layer A fixtures pass unchanged; Layer B b01, b08, b12, d15 keep category `transfer` and b08 keeps its type.
- **AC6 (payee empty state — Designer D1)** *(v5)* — Given an expense slip (not salary/income) where no payee was found, When Review renders, Then the payee field shows the info helper `review.noPayee` ("ไม่พบชื่อผู้รับในสลิป — แตะเพื่อกรอก" / "No recipient found on the slip — tap to add") with an `Info` icon and the `form.payeePlaceholder` placeholder, linked via `aria-describedby`; the helper disappears once the user types; the collapsed card shows the payee line, or "ไม่ระบุผู้รับ / No payee" (`transactions.noPayee`, muted) when empty; payee stays **optional** (no Save block) and the overall confidence badge is **not** lowered; TH/EN keys come from `design/copy-deck.json`.
- **AC7 (measured, no regression)** — Given OMX-051, When the benchmark runs on the original 27 Layer B slips, Then type 100%, amount ≥ 96.3% (26/27, b16 = BUG-007), category 100%, date 100%, and payee exact-match % / CER is not worse than the OMX-051 baseline; Layer B gains 2 arrow-layout templates (1 base + 1 degraded, fake bank/name) whose payee is correct.
- **AC8 (real slips — Layer C)** — Given the 3 real slips from FB-011, When the user re-tests on their own device with the Sprint 2 build, Then payee is correct for **3/3 (target)**; **≥ 2/3 is the acceptance minimum**; a shortfall is decided by the PO (UAT exit #3) and does not auto-block merge. Only counts are reported — no images/text leave the device.
- **AC9 (privacy)** — Given the PR, When reviewed, Then `git diff --stat` contains no real slip image (no `.png/.jpg/.heic` outside generated `tests/fixtures/slips/images`), fixtures are redacted text only (QA checklist) and gitleaks passes.
- **AC10 (real slips n = 16 — gate)** *(v8)* — Given `tests/fixtures/real-slips/redacted/r01–r16.txt` + `expected.json` (`payee` / `payeeAlt`), When `realSlips.test.ts` runs in CI, Then payee is correct for **≥ 12/16** (target 14/16) with **≥ 1 correct per app** (make, K PLUS, Krungthai); the sender's name is returned as payee on **0/16**; r08 (own account, recipient = sender) passes with payee empty (AC4; category → OMX-039 AC5); and `BASELINE.payee` is raised in the same PR. *(v9: ผู้ใช้ยืนยัน 24 พ.ย./14 ธ.ค. ว่า r08 ผู้รับว่างได้ — รายงานทั้งตัวเลข gate และ strict (QA §11.5: strict 11/16) ใน Review)* Category of r01, r02 (โอนให้บุคคล) = `transfer` once payee is found (BUG-014).
- **AC11 (fixtures promoted)** *(v8)* — Given each real slip fixed by this story, When merged, Then it is added to `qaGolden.ts` as `real-redacted-rNN` (redacted text only) so Layer A keeps it at 100%.

#### OMX-050a — Category precedence: merchant/biller outranks transaction-type phrase + Thai food keywords (BUG-010 part a) *(split v5)*
**Priority:** Must · **Severity:** High · **Pts:** **3** · **Status:** Ready — DoR ✓ *(v7: UQ1 = synthetic OCR text)* · **Sprint:** S2 · **Source:** FB-011 / BUG-010
**Depends on:** OMX-049 (joint — สลิปไก่ย่างต้องการทั้งคู่; `payeeExtra`) · fixtures (UQ1) · changes OMX-010 AC2 and §4 rule *(v5 confirmed)*
**Story:** As a user who pays restaurants through bill-payment flows, I want the category to follow the shop or biller rather than the words "จ่ายบิล/ชำระเงิน", so that my food spending is not counted as Bills.

**Acceptance Criteria**
- **AC1 (merchant over phrase)** — Given a redacted "จ่ายบิลสำเร็จ" fixture whose merchant name contains "ไก่ย่าง" and biller line ends with "FOOD", When categorised, Then category = `food` (not `bills`) both with payee from OMX-049 **and** with payee empty (match from text).
- **AC2 (weak tier)** — Given the rules file, When transaction-type phrases ("จ่ายบิล", "ชำระบิล", "ชำระเงิน", "โอนเงิน", "Bill Payment", "Payment") are matched, Then they live in a separate weak tier (`TX_PHRASES`) in `categories.rules.ts` and are used only when **no** strong merchant/biller/brand keyword matches anywhere; precedence = payee → payeeExtra → memo → person → text (strong) → weak tier → `other`. "จ่ายบิล" is removed from `bills.keywords`.
- **AC3 (real bills unchanged)** — Given "จ่ายบิล" + a utility biller (การไฟฟ้า/MEA/PEA/การประปา/AIS/TrueMove …), Then `bills` with High confidence; Given "จ่ายบิล" alone, Then `bills` with **Medium** confidence (R5). Existing tests that asserted High for "จ่ายบิล"-only are updated as an **expected change** (agreed by QA).
- **AC4 (Thai food keywords)** — Given new `food` keywords agreed in grooming (`ไก่ย่าง`, `ไก่ทอด`, `หมูปิ้ง`, `ข้าวมันไก่`, `ข้าวขาหมู`, `ก๋วยจั๊บ`, `ราดหน้า`, `ผัดไทย`, `ร้านข้าว`, `ShopeeFood`; **not** "ครัว"), When categorised, Then each maps to `food` with a table-driven test, and the BUG-006 guards ("นาขวัญ ฟาร์มสุข", "สวนนายเฒ่า") still pass.
- **AC5 (type unchanged)** — Given `type.ts`, When the rules change, Then type detection (OMX-006) results are identical on Layer A/B.
- **AC6 (category Medium highlight + a11y — Designer D2)** *(v5)* — Given a category with `confidence === 'medium'` and `field === 'text'`, When Review renders, Then the category field shows the existing §6.3 highlight (border + icon + `review.checkField`) and the card counts as "needs review" for auto-expand; `CategoryPicker` accepts `warning` and links it with `aria-describedby` (like AmountInput/DateInput) for both Low and Medium, so screen readers read it on focus (WCAG 1.3.1/3.3.1); no new copy.
- **AC7 (no regression)** — Given Layer A, Then category 100% (all existing + new fixtures); Given the original 27 Layer B slips, Then category 100% and type/amount/date unchanged (100% / ≥ 96.3% / 100%), incl. b05, b06, b16 (bills), b09 (housing), b17 (shopping), b18 (entertainment); Layer B gains 1 restaurant bill template (biller "…FOOD", fake names).
- **AC8 (real slips)** — Together with 049/050b: the 3 FB-011 slips re-tested by the user → category **3/3 target, ≥ 2/3 minimum** (counts only).
- **AC9 (privacy)** — Same as OMX-049 AC9.
- **AC10 (real slips n = 16)** *(v8)* — Given `tests/fixtures/real-slips` in `realSlips.test.ts`: (a) the 4 K PLUS "จ่ายบิล" slips (r03, r06, r09, r10 — none is a utility biller) are **not** `bills` (0/4, baseline 4/4); r03 (ก๋วยเตี๋ยวเรือ…) = `food`; r10 (บริจาค วัด) = `other` (หรือหมวดตามคำตอบ UQ8) · (b) new `food` keywords `ก๋วยเตี๋ยว`, `ก๋วยเตียว` (OCR หาย ๋), `ลูกชิ้น` with table tests + no false positive on Layer A/B · (c) **bundle gate (049 + 050a + 050b):** category on clear slips **≥ 6/9** (≥ 60%, target 7/9: r01, r02, r03, r05, r10, r15, r16); when the user answers UQ7 the confirmed slips join the clear set and the gate becomes ≥ 60% of it (rounded up) — *(v9, UQ7 ตอบแล้ว)* clear set = r01, r02, r03, r05, r08, r12, r15, r16 + r04 (housing), r06 (food), r07 (other), r09 (food), r11 (other), r13 (other) = **14 ใบ → gate ≥ 9/14**; r10 (donation) / r14 (travel) ย้ายไปวัดใน OMX-058 เพราะหมวดยังไม่มี · ห้ามเพิ่ม keyword เฉพาะชื่อร้านรายใบเพื่อให้ผ่าน gate (overfit) — ถ้าไม่ถึง QA รายงานทั้ง 6/9 (gate เดิม) และ x/14 แล้ว PO ตัดสินใน Review; ช่องว่างที่เหลือ → OMX-035 (จำหมวดจากการแก้ของผู้ใช้) / S3 · `BASELINE.category`/`categoryClear` raised in the same PR.

#### OMX-050b — Fuzzy keywords for Lazada / Shopee tolerant to Thai OCR noise (BUG-010 part b) *(split v5)*
**Priority:** Must · **Severity:** High · **Pts:** **3** *(v8, เดิม 2 — + transport keywords BUG-014)* · **Status:** Ready — DoR ✓ *(v7: UQ1 = synthetic; variant + negative list QA G6 Day 1)* · **Sprint:** S2 · **Source:** FB-011 / BUG-010 · BUG-014 (FB-014)
**Depends on:** OMX-050a (same rules file, merge after) · reusable later by OMX-039 (`fold()`)
**Story:** As a user who pays through Lazada/Shopee wallets, I want those payments recognised as Shopping even when OCR garbles the Thai name, so that they don't fall into Other.

**Approach agreed:** confusable-char **folding** (Dev option A) inside the keyword matcher only — **not** in `normalizeText()` (stored payee/memo/rawText stay as OCR'd). Fold table round 1: drop tone marks `่ ้ ๊ ๋`, `์`, `็`, `ๆ`; `ซ↔ช`, `บ↔ป`, `ผ↔พ`, `ฝ↔ฟ`, `ง↔จ`; Latin `0↔O`, `1↔l↔I`, `rn↔m`; **no `ด↔ต`** in round 1. Edit distance = not in Sprint 2.

**Acceptance Criteria**
- **AC1 (fuzzy Lazada)** — Given OCR text containing "Lazada", "LAZADA", "ลาซาด้า", "ลาซาดา", "ลาชาดา", "LazPay", "ลาซาด้าเพย์", "บลูเพย์-ลาซาด้าเพย์" or the noisy **"บลูเพย-ลาชาดาเพย"**, When categorised, Then category = `shopping`.
- **AC2 (fuzzy Shopee)** — Given "Shopee", "SHOPEE", "ช้อปปี้", "ShopeePay", "Shopee Pay", "ช้อปปี้เพย์" and their fold variants, When categorised, Then `shopping`; Given "ShopeeFood"/"GrabFood"/"LINE MAN", Then `food` still wins (longest match, §4).
- **AC3 (bounded)** — Given fuzzy applies only to keywords flagged `fuzzy: true` in `categories.rules.ts` (R6) whose folded length ≥ 5, When run on ≥ 20 negative fixtures (8 fake person names, 8 other merchants, 4 Thai words close to "ลาซาดา/ช้อปปี้" after folding) plus the text of the 27 Layer B slips, Then **0 false positives**.
- **AC4 (type confidence)** — Given "ชําระเจินสำเร็จ", When type is detected, Then fuzzy matching of `TRANSFER_STRONG` restores type = expense with **High** confidence.
- **AC5 (OCR noise invariance)** — Given fixtures with "พ.ุย.", "ชําระเจิน" and cartoon/QR garbage, When parsed, Then type/amount/date/category equal the clean-text version.
- **AC6 (no regression, perf)** — Layer A 100% · original 27 Layer B unchanged (as 050a AC7) · Layer B gains 1 marketplace e-wallet template (fake names) · parse time not measurably changed.
- **AC7 (real slips / privacy)** — As 050a AC8 / OMX-049 AC9.
- **AC8 (transport — Rabbit/BTS/MRT, BUG-014)** *(v8)* — Given keywords `Rabbit`, `แรบบิท`, `บางกอก สมาร์ทการ์ด` (+ `ซิสเทม`/OCR "ซิสแทม", "ซัส / เทม"), `BTS`, `MRT` in `transport` (Thai ones flagged `fuzzy: true`), When categorised, Then real slips **r05 and r16 = `transport`** in `realSlips.test.ts`; ≥ 5 new negative fixtures (e.g. คำว่า "สมาร์ท" ในชื่อร้านอื่น, "Rabbit" ในชื่อร้านอาหาร ถ้ามี merchant food match ให้ food ชนะตาม longest match) give 0 false positives; counts toward the bundle gate (050a AC10c).

### New items from real-slip measurement OMX-042 n = 16 (v8)

> ที่มา: **FB-014** — สลิปจริง 16 ใบ (make 9 · K PLUS 6 · Krungthai 1) · report `docs/qa/test-summary-report.md` §9 · bugs `docs/qa/bug-report.md` BUG-011…015 · fixture **`tests/fixtures/real-slips`** (`redacted/rNN.txt` + `expected.json` = commit ได้; `images/`, `*.local.json` = **git-ignored, local-only** — ห้าม `git add -f`) · วัดใน CI ด้วย `src/domain/slip/realSlips.test.ts` (ratchet `BASELINE` — PR ที่แก้ต้องยก baseline) · privacy rule เดียวกับ OMX-049 AC9 · triage: planning §9.2

#### OMX-053 — Amount robustness on make slips: junk after the label, "บาท" OCR variants (BUG-011) *(new v8)*
**Priority:** Must · **Severity:** High · **Pts:** 2 *(PO prelim; Dev ยืนยัน Day 2)* · **Status:** Ready · **Sprint:** S2 · **Owner:** Dev / QA · **Source:** BUG-011 (FB-014) · extends OMX-007 AC1/AC3 · shares amount-candidate code with OMX-040 (S3)
**Story:** As a user, I want the app never to fill in a wrong amount silently, so that my monthly totals can be trusted even when OCR adds junk around the amount.

**Acceptance Criteria**
- **AC1 (real slips)** — Given `tests/fixtures/real-slips/redacted/r04.txt` and `r05.txt`, When parsed, Then amount = `120000` and `20000` satang; in `realSlips.test.ts` amount ≥ **15/16** and **wrong-but-non-empty = 0/16** (r14 = BUG-012 may stay empty); `BASELINE.amount = 15`, `amountWrong = 0` in the same PR.
- **AC2 (label lookahead)** — Given an amount label (`จำนวน`, `จำนวนเงิน`, `Amount`) followed by up to 3 lines, When the next line has no money-like token (no 2-decimal number, no currency), Then it is skipped instead of taking its first digit.
- **AC3 (candidate ranking)** — Given several candidates, Then a 2-decimal token beats a single-digit integer next to junk or Thai letters; a lone digit before "บาท" at line start (`๑ บาท`) is not a candidate when the previous line holds a 2-decimal token; OCR variants of "บาท" (`vn`, `um`, `vm`, `unm`) count as currency.
- **AC4 (no silent guess)** — Given conflicting candidates that the rules cannot rank, When parsed, Then `amountFallback` is set so Review highlights the amount (OMX-012b) — never a confident wrong value.
- **AC5 (no regression)** — Layer A 100% incl. `qa-balance-and-fee-excluded`; Layer B amount 26/27 unchanged (b16 = BUG-007); r04/r05 added to `qaGolden.ts` as `real-redacted-r04/r05`; privacy as OMX-049 AC9.

#### OMX-054 — Thai month look-alike `w.g.` → พ.ย. on make slips (BUG-013) *(new v8)*
**Priority:** Should · **Severity:** Medium · **Pts:** 1 · **Status:** Ready · **Sprint:** S2 (first to cut) · **Owner:** Dev / QA · **Source:** BUG-013 (FB-014) · extends OMX-008 AC1/AC8
**Story:** As a make by KBank user, I want the slip date read correctly even when OCR turns "พ.ย." into Latin letters, so that the transaction lands in the right month.

**Acceptance Criteria**
- **AC1** — Given `redacted/r08.txt` (`16 w.g. 2569 17:10`), `r14.txt`, `r15.txt`, When parsed, Then dates = 2026-11-16 / 2026-11-03 / 2026-11-03 and `noDate` is false; date in `realSlips.test.ts` = **16/16** (`BASELINE.date = 16`).
- **AC2 (bounded)** — Given the Latin look-alike map (round 1 = `w.g.` → พ.ย. only; other months added only with a real fixture), When applied, Then it matches only the full pattern `dd <month> (25xx|xx) hh:mm` with a plausible BE year; ≥ 3 negative fixtures (e.g. `w.g.` in free text, no year/time) stay unchanged.
- **AC3** — Layer A 100%, Layer B date 100%; BUG-001 variants (`พุย.`, `พ.ุย.`) still pass.

#### OMX-055 — Spike: re-OCR the amount area when the amount is split across lines (BUG-012) *(new v8)*
**Priority:** Could · **Severity:** Low · **Pts:** 2 (timebox) · **Status:** New · **Sprint:** S4 candidate *(v11)* · **Owner:** Dev · **Source:** BUG-012 (r14)
**Story:** As a user, I want the amount found even when OCR splits big digits across two lines, so that I don't have to type it.
- **AC1** — Given r14 (local image on the QA machine only), When the spike re-OCRs a crop around the "จำนวน" label (PSM 7 and/or ×2 upscale), Then it reports whether the amount is recovered, the extra OCR time, and a go/no-go — **no digit-concatenation guessing** (conflicts with OMX-053 AC4).
- **AC2** — Results only as numbers/descriptions in `docs/`; no real image or raw OCR text committed. Until then: known limitation (amount empty + "ไม่พบยอดเงิน").

#### OMX-056 — Secondary fields on real slips: make memo, bank disclaimer, bank id, "เติมเงิน" type rule (BUG-015, BUG-014 r12) *(new v8)*
**Priority:** Should · **Severity:** Low · **Pts:** 3 · **Status:** New · **Sprint:** S4 candidate *(v11)* · **Owner:** Dev / QA · **Source:** BUG-015, BUG-014 (r12) · extends OMX-009, OMX-006
**Story:** As a user, I want memo and bank filled correctly and no needless "not sure" badge, so that I review less and memo can help categorise.
- **AC1 (make memo)** — Given make slips with an unlabelled memo box (r04 "ล้างแอร์", r08 "เดือนตุลา", r12 "ค่ากางเกง", r14), When parsed, Then `note` = the last Thai-text line after the transaction/reference lines with logo junk removed — ≥ 3/4.
- **AC2 (disclaimer)** — Given a bank disclaimer `หมายเหตุ: ธนาคาร…` (r10), Then it is not used as memo.
- **AC3 (bank)** — "make" / "by KBank" → `kplus`; "กรงไทย" → `ktb`; bank correct on ≥ 14/16.
- **AC4 (type confidence)** — "เติมเงินสำเร็จ" (+ OCR variant "เติมเงินสําเร็อ") is a strong expense rule; `lowType` on ≤ 1/16 (baseline 5/16).
- **AC5 (memo category)** — memo "ค่า<เสื้อผ้า>" (`กางเกง`, `เสื้อ`, `กระโปรง`, `รองเท้า`) → `shopping` (r12) without false positives on Layer A/B.

#### OMX-057 — Real-slip measurement round 2: bank mix + UAT correction rate (split from OMX-042) *(new v8)*
**Priority:** Should · **Pts:** 2 · **Status:** New (needs UQ10 slips / UAT) · **Sprint:** S4 candidate *(v11)* · **Owner:** QA / PO · **Source:** OMX-042 AC1 (bank mix not covered) + AC4
**Story:** As the PO, I want accuracy measured on the banks and slip types we have not seen yet, and the correction rate from UAT, so that the MVP metrics hold beyond the first user's three apps.
- **AC1** — Given additional redacted slips (≥ 2 SCB EASY, ≥ 1 more Krungthai NEXT, salary slips in 3 formats, ≥ 2 received-transfer slips), When added to `tests/fixtures/real-slips` under the same privacy rules, Then `realSlips.test.ts` reports per app/format and gaps are logged as FB/bugs.
- **AC1b** *(v12, FB-019)* — Given 3–5 real slips each from **Krungsri** and **PaoTang** (never in the real-slip set; r13 is a G-Wallet top-up made in Krungthai NEXT, not a PaoTang slip), When measured under the same privacy rules (images local-only, redacted text committed), Then type/amount/date/payee/category are reported per app, silent wrong amounts = 0, and gaps become bugs. **ลำดับที่เสนอ:** AC1b ต้องเสร็จ**ก่อนเปิด 066b ให้ 2 โฟลเดอร์นี้** (066b เริ่มกับ K PLUS / MAKE / Krungthai NEXT ก่อนได้) · รอสลิปตัวอย่างจากผู้ใช้
- **AC1c** *(FB-022, 31 ธ.ค.)* — ยอดหลังหักสิทธิและหมวดสลาก · Dev 1 ทำพร้อม BUG-043 (ตัวอ่าน PaoTang) · fixture สังเคราะห์เท่านั้น
  - Given สลิป PaoTang ที่มีราคาเต็ม สิทธิรัฐ และ "จำนวนเงินที่ชำระ" (เช่น 100.00 / 60.00 / 40.00 สมมติ), When อ่าน, Then ยอด = **40.00** (ยอดจ่ายจริงหลังหักสิทธิ) แม้ป้ายราคาเต็ม เช่น "ยอดชำระ" อยู่บรรทัดก่อน · *ตอนนี้ `extractAmount` รับป้ายแรกจากบนลงล่าง จึงต้องมี test ลำดับนี้*
  - Given อ่านป้ายยอดจ่ายจริงไม่ได้แต่พบราคาเต็มหรือสิทธิ, Then highlight ช่องยอด ห้ามใส่ราคาเต็มแบบเงียบ
  - Given สลิปซื้อสลาก (มีคำว่า "สลาก"), When อ่าน, Then หมวด = **อื่น ๆ** แม้ชื่อร้านมี keyword ของหมวดอื่น · ผู้ใช้แก้หมวดเองได้
- **AC2** — = OMX-042 AC4: UAT participants report correction counts (fields edited on Review) from their own devices; no data leaves the device.

#### OMX-058 — New expense categories: บริจาค / Donation + ท่องเที่ยว / Travel (taxonomy v2) *(new v9, FB-015)*
**Priority:** Should · **Pts:** 3 *(PO prelim — Dev/Designer ยืนยันใน Sprint 3 grooming)* · **Status:** New · **Sprint:** **S3** *(v11, 4 pts)* · **Owner:** Dev / Designer (icon, สี, copy) / QA · **Source:** FB-015 — ผู้ใช้ตอบ UQ8 (r10 บริจาควัด → "บริจาค") และ UQ7 (r14 วิสาหกิจชุมชนท่องเที่ยว → "ท่องเที่ยว"), 14 ธ.ค. 69 · changes §4 Category taxonomy v1 → v2
**Why not Sprint 2:** commit 29 pts เต็ม commit line และ sprint ยืดเกินกำหนดแล้ว · cut order ที่เหลือ (029, 043 AC3) เป็นงานยืนยันบน live/อุปกรณ์ที่ต้องปิดก่อน UAT — ไม่ตัดเพื่อเพิ่มฟีเจอร์ taxonomy
**Story:** As a user who donates to temples and travels, I want "บริจาค" and "ท่องเที่ยว" as their own expense categories, so that my monthly breakdown (and later tax-deductible donations) is not hidden in "อื่น ๆ / Other" or "บันเทิง".

**Acceptance Criteria**
- **AC1 (ids)** — Given `EXPENSE_CATEGORIES`, When updated, Then it gains `donation` and `travel` (placed before `other`, which stays last); `other` remains the fallback; income categories are unchanged.
- **AC2 (i18n)** — Given `design/copy-deck.json`, Then `categories.donation` = "บริจาค" / "Donation" and `categories.travel` = "ท่องเที่ยว" / "Travel"; the i18n check passes and the CSV export uses the localized names (OMX-023, BUG-004 rule).
- **AC3 (visual — Designer)** — Given the category picker, chips, list rows and the Dashboard breakdown chart, Then each new category has an icon and a colour token that is distinct from the existing 12 in light and dark themes, meets WCAG AA contrast (non-text ≥ 3:1) and is not distinguished by colour alone.
- **AC4 (keywords)** — Given `categories.rules.ts`, When categorised: `donation` ← "บริจาค", "ทำบุญ", "วัด" (as a word/prefix of a payee such as "วัด…", not inside other words), "มูลนิธิ", "ถุงเงิน เติมบุญ", "เติมบุญ", "Donation", "Foundation" · `travel` ← "ท่องเที่ยว", "วิสาหกิจชุมชนท่องเที่ยว", "ทัวร์", "Tour", "โรงแรม", "Hotel", "รีสอร์ท", "Resort", "Agoda", "Booking.com", "ที่พัก" · Thai ones flagged `fuzzy: true` where ≥ 5 chars (OMX-050b) · table-driven tests + ≥ 10 negative fixtures (e.g. "วัดผล", "ถนนวัด…" merchant that is food, "โรงแรม" restaurant with a food keyword → longest/merchant precedence per §4) → 0 false positives on Layer A/B.
- **AC5 (real slips)** — Given `tests/fixtures/real-slips`, Then **r10 = `donation`** and **r14 = `travel`** in `realSlips.test.ts`; r10 no longer falls to the "จ่ายบิล" weak tier; `BASELINE` raised in the same PR.
- **AC6 (backward compatible)** — Given existing `localStorage` data (`omx.v1`) and JSON backups made before this change (incl. `omnitrix-money` backups), When loaded/imported, Then they load unchanged (no migration, no re-categorisation of saved transactions); a backup that contains `donation`/`travel` imports in this version; the backup schema version/compat rule is documented (an older build rejecting unknown categories is acceptable only with a clear error, not data loss).
- **AC7 (no regression)** — Layer A 100%, Layer B type/category 100% (no existing fixture changes category), Dashboard/Transactions filters and CSV include the new categories; TH/EN, 320px and screen-reader labels checked (Designer design QA, AI-5).

### New items from OMX-059 UI/UX audit + Sprint 2 close (v10)

> ที่มา: `docs/design/omx-059-ui-audit.md` §2, §7 (Designer, 15 ธ.ค.) · FB-017 · BUG-019/020/021 · AC ด้านล่างเป็นร่างจาก audit — Designer + QA เขียนเป็น Given/When/Then ฉบับเต็มใน Sprint 3 grooming (DoR #2, #4) · ข้อมูลทดสอบ = สลิปสังเคราะห์เท่านั้น

#### OMX-060a — Review: don't pre-select risky slips + confirm amount before save *(new v10)*
**Priority:** Must (High — ป้องกันยอดผิดแบบเงียบ) · **Pts:** 2 · **Owner:** Dev / Designer (copy) / QA · **Sprint:** **S3** *(v11)* · **Source:** OMX-059 P0 #1, FB-017
**Story:** As a user saving many slips at once, I want risky slips left unticked and every amount confirmed before saving, so that a misread amount never goes into my totals without me seeing it.
- **AC1** — slip ที่ confidence Low หรือมี flag `noAmount` / `amountUnusual` / `amountFallback` เริ่มแบบไม่ติ๊ก
- **AC2** — ปุ่มบันทึกนับเฉพาะใบที่ยืนยันยอดแล้ว (ขอบเขต "ทุกใบ" vs "เฉพาะใบเสี่ยง" ตามคำตอบ DQ1)
- **AC3** — แก้ช่องยอด = ยืนยันในตัว · copy เตือนบอกค่าที่อ่านได้และสิ่งที่ต้องทำ (TH/EN)
- **AC4** — e2e: 4 สลิปสังเคราะห์ (รวมใบที่อ่าน 13.00 แบบ High) บันทึกไม่ได้จนกว่าจะยืนยัน · axe ไม่มี critical

#### OMX-060b — One-slip-at-a-time Review on mobile with the slip image beside the amount *(new v10)*
**Priority:** Should · **Pts:** 5 (re-estimate หลัง DQ1) · **Owner:** Dev / Designer · **Depends on:** 060a · **Source:** OMX-059 P0 #2, P2 #10, mockup `audit-s3/review-card-proposal`
- **AC1** — < 1024 px แสดงทีละใบ + แถบสถานะ (รูปทรง + เลข ไม่พึ่งสี)
- **AC2** — ภาพสลิป fit-width (crop บริเวณยอดถ้ามี bbox) อยู่เหนือกล่องยืนยันยอด
- **AC3** — ปุ่ม "ยอดตรง" ≥ 48 px ใน footer (โซนนิ้วโป้ง)
- **AC4** — ประกาศ "ใบที่ x จาก n" ผ่าน `aria-live` · axe ผ่าน
- **AC5** — สรุปก่อนบันทึก "ยืนยันแล้ว x · ข้าม y" · desktop ≥ 1024 px คง layout list แต่กติกาเดียวกัน

#### OMX-061 — BUG-019 type word truncated + reflow at 200% text *(new v10)*
**Priority:** Should · **Pts:** 2 · **Owner:** Dev / Designer · **Source:** BUG-019 (Low), OMX-059 P1 #4/#5
- **AC1** — 320/360/375 px ยอด 7 หลัก: คำ "รายจ่าย/Expense" มองเห็นครบ (wrap ได้ ไม่หาย)
- **AC2** — text 200% ที่ 390 px ไม่มี scroll แนวนอนทุกหน้า
- **AC3** — แถวรายการ wrap 2 บรรทัดแทน ellipsis กลางคำไทย
- **AC4** — toast ไม่บังปุ่มหลัก · e2e ครอบคลุมทั้ง 3 ความกว้าง (retro AI-S2-6)

#### OMX-062 — Colour tokens + placeholder contrast + in-app theme choice *(new v10, absorbs OMX-047)*
**Priority:** Should · **Pts:** 2 · **Owner:** Designer / Dev · **Source:** OMX-059 P1 #6/#7, P3 #14, FB-009
- **AC1** — token ตาม audit §4.1 (`text-subtle`, `verify*`, dark `text-muted`/`border-strong`) + `::placeholder` ≥ 4.5:1 ทั้ง 2 ธีม
- **AC2** — สคริปต์ contrast ใน CI (`scripts/check-contrast.mjs`) — ทุกคู่ ≥ เกณฑ์
- **AC3** — Settings → ธีม อัตโนมัติ/สว่าง/มืด เก็บใน settings (แทน OMX-047)
- **AC4** — badge "ไม่ครบ" มี icon · focus ring มองเห็นใน forced-colors

#### OMX-063 — Touch targets 44 px + primary actions in thumb zone *(new v10)*
**Priority:** Could · **Pts:** 1 · **Owner:** Dev · **Source:** OMX-059 P2 #9/#10
- **AC1** — segment รายจ่าย/รายรับ, ปุ่ม sm, `<summary>` สูง ≥ 44 px (probe Playwright)
- **AC2** — การกระทำหลักของ Review อยู่ใน footer · **AC3** — icon ใช้หน่วย `em` ขยายตามตัวอักษร

#### OMX-064 — Tech debt: GitHub Actions on Node 24 + e2e `live` project guard *(new v10)*
**Priority:** Should · **Pts:** 2 · **Owner:** Dev / QA · **Source:** BUG-020, BUG-021 (Low)
- **AC1** — `actions/checkout`, `setup-node`, `upload-artifact`, gitleaks ใน `ci.yml`/`deploy.yml`/`post-deploy.yml` เป็นรุ่นที่รองรับ Node 24 + pin SHA · run ไม่มี annotation Node 20
- **AC2** — project `live` ของ Playwright รันเฉพาะเมื่อมี `E2E_BASE_URL` → `npm run e2e` ในเครื่องเขียว (TC-191 → Pass)

#### OMX-058 — เพิ่ม AC (v10, จาก OMX-059 §4.3/§5)
- **AC8 (icon/สีกลุ่ม)** — mapping icon: อาหาร `Soup`, โอนให้คน `UserRound`, บริจาค `HandHeart`, ท่องเที่ยว `Luggage`, อื่น ๆ `CircleEllipsis` (lucide-react เดิม) · chip ใช้ tint 6 กลุ่มทั้ง 2 ธีม (ตามคำตอบ DQ5) · ชื่อหมวดคู่ icon ทุกที่ · bundle เพิ่ม ≤ 1 KB gz

### New items from FB-019 — เลิก Google Photos + sync จากเครื่อง (v12, 30 ธ.ค.)

> ที่มา: `feedback-log.md` FB-019 · ผู้ใช้: "ไม่เอา Google Photos แล้ว แต่จะให้อ่านจากในโทรศัพท์เลย" → "ไม่เลือก แต่ sync รูปเองเลย" · แอปยัง**ไม่เป็น PWA** (ไม่มี `manifest`/service worker — OMX-037 Won't) · OMX-003a/003b/041 → Won't

#### OMX-065 — Remove Google Photos from the app *(new v12)*
**Priority:** Must · **Pts:** 2 (PO est.) · **Owner:** Dev / QA (HAR, e2e) / Designer (copy) · **Status:** In Progress (Dev 30 ธ.ค., worktree แยก) · **Sprint:** S3 (scope change)
**Story:** As the product owner who no longer wants Google Photos, I want every Google Photos path removed so that the app only reads slips from my phone and never talks to Google.
**Scope:** ถอด Google Photos **อย่างเดียว** — ปุ่มเลือกรูปหลายรูปเดิม (OMX-001, FB-016) **คงไว้** และเป็นทางสำรองของ OMX-066
- **AC1** — Given UI ทุกหน้า TH และ EN (Add, action sheet ของ FAB, Settings/Privacy, empty states), When ตรวจ, Then ไม่มีปุ่ม แผง หรือข้อความที่อ้าง Google Photos (รวม state "ยังไม่ได้ตั้งค่า" ของ OMX-004) · key i18n ที่ไม่ใช้ถูกลบ (`i18n:check` ผ่าน) · `design/copy-deck.json` อัปเดต
- **AC2** — Given โค้ด, When ตรวจ, Then `src/services/google/**`, `GooglePhotosPanel.tsx` และ test hook `googlePhotos` ใน `testHooks.ts` ถูกลบ · ไม่มี import ค้าง · e2e/unit ที่ทดสอบ Google Photos ถูกลบหรือเปลี่ยนเป็น "ไม่มีปุ่ม Google Photos"
- **AC3** — Given production build, When อ่าน CSP `<meta>`, Then ไม่อนุญาต `accounts.google.com/gsi`, `oauth2.googleapis.com`, `photospicker.googleapis.com`, `*.googleusercontent.com` หรือ Google API ใด ๆ อีก (`script-src`/`style-src`/`img-src`/`connect-src`/`frame-src`)
- **AC4** — Given config/CI, When ตรวจ, Then `VITE_GOOGLE_CLIENT_ID` ถูกลบจาก `vite.config.ts`, `src/vite-env.d.ts`, `.env.example`, `ci.yml` (build matrix `with-google`/`without-google` → build เดียว), `deploy.yml` · `--grep-invert "Google Photos"` ใน `post-deploy.yml`/README ไม่จำเป็นอีก
- **AC5** — Given e2e + HAR (upload → OCR → review → save), When รันบน build และบน live หลัง deploy, Then **ไม่มี request ไป `*.google.com` / `*.googleapis.com` / `*.googleusercontent.com`** (OMX-030 AC1 allowlist = self เท่านั้น)
- **AC6** — Given `size:check`, When เทียบกับ `main` `68af4a5` (179.6 KB gz), Then initial JS **เล็กลงหรือเท่าเดิม**
- **AC7** — Given ข้อมูลเดิมใน `omx.v1` และ JSON backup เก่า (รวม `omnitrix-money`), When เปิด/นำเข้า, Then โหลดได้ไม่เปลี่ยน (ไม่ bump schema) · รายการที่เคยมาจาก Google Photos (ถ้ามี) แสดงปกติ
- **AC8** — Given เอกสาร, When ตรวจ, Then README (features, diagram, setup env, §Google Photos setup, privacy/CSP), CONTRIBUTING ไม่อ้าง Google Photos · **ADR ใหม่ `docs/adr/0004-remove-google-photos.md`** บันทึกการเลิก (เหตุผล FB-019, ผลต่อ CSP/OMX-030/OMX-031 AC4) + amendment สั้นใน ADR-0001 (บรรทัด "plus Google during Photos import") · charter DoD #7 วงเล็บ "ยกเว้นเรียก Google API" → PO แก้หลัง merge · QA ปรับ TC-015/016/017 เป็น Obsolete
- **AC9** — Given OMX-030 AC1/AC2 และ OMX-031 AC4, When อ่าน backlog, Then ข้อความอ้าง Google ถูกแก้เป็น "self only" (PO ทำหลัง merge)

#### OMX-066a — Spike: auto-sync slips from a phone folder — prove on S25 Ultra *(new v12)*
**Priority:** Must · **Pts:** 2 (timebox) · **Owner:** Dev / Designer · ผู้ใช้ (S25 Ultra) · **Status:** Ready · **Sprint:** S3 (scope change) · **Gate ของ:** OMX-066b
**ข้อเท็จจริงทางเทคนิค:** เว็บแอปอ่านแกลเลอรีทั้งเครื่องเองไม่ได้ และทำงานเบื้องหลังตอนปิดแอปไม่ได้ · ที่ทำได้ = File System Access API `showDirectoryPicker({ mode: 'read' })` (Chrome Android ≥ 132): เลือกโฟลเดอร์ครั้งเดียว → เก็บ `FileSystemDirectoryHandle` ใน IndexedDB → สแกนรูปใหม่เมื่อเปิดแอป
**คำถามที่ spike ต้องตอบ (ผลเป็นเอกสาร + prototype branch, ไม่ merge):**
- **Q1** — สิทธิ์ถาวร ("Allow on every visit" / `queryPermission` = `granted` หลังปิด-เปิดแอป) ใช้บน Chrome Android ของ S25 Ultra ได้ไหม หรือต้องกดอนุญาตทุกครั้ง (1 tap ต่อการเปิดแอป = ยังรับได้ไหม → ถามผู้ใช้)
- **Q2** — Samsung Internet รองรับไหม (ถ้าไม่ → ใช้ Chrome เท่านั้น / fallback ปุ่มเลือกรูป)
- **Q3** — ~~แอปบันทึกสลิปไว้ที่โฟลเดอร์ไหน~~ **ตอบแล้ว 30 ธ.ค. (screenshot ผู้ใช้):** ใต้ `Pictures/` — K PLUS 85 · Krungsri 51 · Krungthai NEXT 5 · MAKE by KBank 432 · PaoTang 72 (~645 รูป) · **เหลือพิสูจน์:** picker บน S25 เลือก `Pictures` ทั้งโฟลเดอร์ได้ไหม (Android อาจจำกัดบางโฟลเดอร์) · ถ้าไม่ได้ → fallback เลือกทีละโฟลเดอร์ และสิทธิ์ของหลาย handle อยู่ถาวรไหม
- **Q3b** — เลือก `Pictures` แล้วแสดงรายชื่อโฟลเดอร์ย่อยให้ติ๊กได้โดย**ไม่อ่านไฟล์**ในโฟลเดอร์ที่ไม่ได้ติ๊กไหม · หมายเหตุ: สิทธิ์ของเบราว์เซอร์ครอบคลุมทั้ง `Pictures` การจำกัดจึงเป็นของแอปเอง → ต้องบอกผู้ใช้ตรง ๆ ใน copy
- **Q4** — สแกน ~645 รูปจริง (โฟลเดอร์ใหญ่สุด 432) ใช้เวลาเท่าไร (อ่าน `lastModified` ก่อน hash) · กรองรูปไม่ใช่สลิปได้ด้วยอะไร (ขนาด/อัตราส่วน/OCR keyword)
- **Requirement ผู้ใช้ (ย้ำ 30 ธ.ค.):** เปิดแอปผ่าน Chrome แล้วต้องดึงสลิปเอง ไม่กดเลือกโฟลเดอร์/ไม่กดอัปโหลด · ยกเว้นการเลือกโฟลเดอร์ครั้งแรก 1 ครั้ง (ข้อจำกัดของเว็บ — ผู้ใช้รับทราบ)
- **Gate (ตัดสินด้วย Q1):** บน S25 Ultra ตั้งค่าแล้วปิด Chrome สนิท → เปิดแอปครั้งถัดไป สิทธิ์ยัง `granted` ไหม (ทดสอบซ้ำหลังรีสตาร์ตเครื่องและวันถัดไป)
- **ผล gate:** Q1 + Q3 ผ่านบน Chrome Android → 066b เข้า S4 · ไม่ผ่าน (ต้องแตะทุกครั้ง หรือเลือกโฟลเดอร์ใหม่) → **กลับไปถามผู้ใช้เรื่องแอป Android อีกครั้ง** ทางเลือก: (a) คงปุ่มเลือกรูป (b) **แอป Android native** (sync เบื้องหลังจริง — ยังไม่ commit, ต้องประเมินใหม่ทั้ง stack)
- **Process:** Dev ทำ prototype บน Chrome desktop ก่อน → พิสูจน์บนเครื่องผู้ใช้ใน session เดียวกับ OMX-043 (ผู้ใช้กดเอง, ไม่ส่งรูปออกจากเครื่อง — รายงานเป็นผล ใช่/ไม่ใช่ + ชื่อโฟลเดอร์)

#### OMX-066b — Auto-sync new slips from a chosen phone folder *(new v12)*
**Priority:** Must · **Pts:** 5 (PO est. — re-estimate หลัง 066a) · **Owner:** Dev / Designer (flow + copy) / QA · **Status:** New (รอ gate 066a) · **Sprint:** S4 candidate #1
**Design:** อนุมัติแล้วโดยผู้ใช้ 30 ธ.ค. 69 — `docs/design/omx-066-sync/` · **เสนอ owner:** Dev 1 (ต่อจาก 066a) · **ยังต้องผ่าน gate 066a ก่อนเริ่ม**
**Story:** As a user who doesn't want to pick slips every time, I want the app to pick up new slip images from my slip folder by itself whenever I open it, so that I only confirm amounts.
- **AC1** — Given เบราว์เซอร์รองรับ `showDirectoryPicker`, When ผู้ใช้กด "เชื่อมโฟลเดอร์สลิป" **ครั้งเดียว**, Then handle ถูกเก็บใน IndexedDB และขอสิทธิ์แบบ**อ่านอย่างเดียว** (`mode: 'read'`) — แอปไม่เขียน/ลบไฟล์
- **AC1b (โฟลเดอร์ย่อย)** *(v14 ตามแบบที่อนุมัติ)* — Given ผู้ใช้เลือก `Pictures` ครั้งเดียว, When เชื่อมสำเร็จ, Then **MAKE by KBank, K PLUS, Krungthai NEXT ติ๊กให้แล้ว** (เอาออกได้) · **PaoTang และ Krungsri ล็อก** ป้าย "กำลังทดสอบ" จนกว่า OMX-057 วัดผลและ PO ปลด · โฟลเดอร์อื่นไม่ติ๊ก · เริ่มอ่านเมื่อผู้ใช้กด "เริ่มดึง"
- **AC1b แก้ไข 1 ม.ค. 70 (ผู้ใช้สั่ง)** — **Krungsri ปลดล็อก** ไม่ติ๊กให้ล่วงหน้า และมีข้อความ "ตรวจวันที่เองทุกใบ" เพราะวันที่อ่านถูก 0/3 (ยอด 3/3) · PaoTang ยังล็อก · แทนกฎล็อก Krungsri ทุกที่ใน story นี้
- **AC1c (ขอบเขตการอ่าน)** — Given โฟลเดอร์ที่ไม่ได้ติ๊ก (เช่น LINE, Messenger, KTC Mobile, MWAonMobile), When sync, Then แอป**ไม่เปิดหรืออ่านไฟล์ในนั้นเลย** (unit test ด้วย fake handle ที่ throw เมื่อถูกอ่าน) · copy บอกว่าเบราว์เซอร์ให้สิทธิ์ทั้ง `Pictures` แต่แอปอ่านเฉพาะที่ติ๊ก
- **AC1d (เลือก `Pictures` ไม่ได้)** *(v14)* — Given Android ไม่ให้เลือก `Pictures` หรือผู้ใช้กดยกเลิก, When กลับมาที่แอป, Then บอกว่ายังไม่ได้เชื่อม และมีปุ่ม "เพิ่มโฟลเดอร์" ให้เลือกทีละโฟลเดอร์ได้หลายโฟลเดอร์ (กฎล็อก AC1b ใช้เหมือนเดิม) · ปุ่มเลือกรูปเดิมยังใช้ได้ · *Designer ยังไม่ได้วาดหน้านี้ ต้องมีก่อน Dev เริ่ม*
- **AC1e (นับรูป)** *(v14)* — Given โฟลเดอร์ที่ไม่ติ๊กหรือล็อก, When แสดงรายชื่อ, Then ไม่แสดงจำนวนรูป เพราะการนับต้องเปิดโฟลเดอร์ (AC1c)
- **AC2** — Given โฟลเดอร์เชื่อมแล้ว, When เปิดแอปครั้งต่อไป, Then สแกน**เฉพาะรูปใหม่** — ไม่ซ้ำกับรายการที่บันทึกแล้วหรือที่ผู้ใช้ข้าม/ลบออกจากคิว (ใช้ SHA-256 เดิมของ OMX-011 + รายการ hash ที่ข้าม) 
- **AC2b (ไม่ต้องแตะ)** — Given ตั้งค่าแล้วและ `queryPermission` = `granted`, When เปิดแอป, Then เริ่มสแกนเองโดย**ไม่ต้องแตะอะไร**
- **AC2c (แตะครั้งเดียว)** — Given สิทธิ์กลับเป็น `prompt`, When เปิดแอป, Then แสดงปุ่มเดียวที่แตะครั้งเดียวแล้วขอสิทธิ์และสแกนต่อทันที โดยไม่ต้องเลือกโฟลเดอร์ใหม่
- **AC2d (สลับกลับมาที่แท็บ)** *(v14)* — Given แอปเปิดค้างใน Chrome และสิทธิ์ยัง `granted`, When ผู้ใช้จ่ายในแอปธนาคารแล้วสลับกลับมา (`visibilitychange`), Then สแกนรูปใหม่เองเหมือนตอนเปิดแอป · ไม่สแกนซ้อนกัน · ไม่รบกวนใบที่กำลังตรวจหรือฟอร์มที่กรอกค้าง
- **AC3** — Given รูปในโฟลเดอร์, When สแกน, Then กรองรูปที่ไม่ใช่สลิปออก (MIME/magic bytes เดิม + เกณฑ์จาก 066a Q4) และแสดงจำนวนที่ข้าม
- **AC4** — Given sync ครั้งแรก, When เริ่ม, Then จำกัดช่วงวันที่ (ค่าเริ่ม = 30 วันล่าสุดตาม `lastModified`, เลือกได้) เพื่อไม่ดึงรูปเก่าทั้งโฟลเดอร์ (ของผู้ใช้ ~645 รูป) · แสดงจำนวนรูปก่อนเริ่ม · คิวรับได้ครั้งละ 20 ใบ (`MAX_QUEUE`) → แบ่งเป็นชุดและบอกจำนวนที่เหลือ ไม่ทิ้งรูปเงียบ ๆ
- **AC5** — Given รูปใหม่ถูกดึง, When อ่าน OCR เสร็จ, Then เข้า **Review** ตามกฎ 060a/060b — **ยังต้องยืนยันยอดทุกใบ ห้ามบันทึกเอง**
- **AC6** — Given Settings, When ผู้ใช้ต้องการ, Then หยุด sync / เปลี่ยนโฟลเดอร์ / ล้างประวัติ sync ได้ · "ลบข้อมูลทั้งหมด" (OMX-030 AC4) ลบ handle ด้วย
- **AC7** — Given เบราว์เซอร์ไม่รองรับ (Samsung Internet?, iOS, Firefox), When เปิดหน้า Add, Then ไม่มีปุ่ม sync หรือมีคำอธิบาย และ**ใช้ปุ่มเลือกรูปเดิม** (OMX-001) ได้ตามปกติ
- **AC8** — Given HAR, When sync, Then รูปไม่ออกจากเครื่อง (ไม่มี request นอก self — OMX-030) · TH/EN ครบ · a11y (สถานะ sync ประกาศผ่าน `aria-live`)
- **Risk:** sync ดึงสลิป Krungsri/PaoTang มาเองทั้งที่ยังไม่รู้ว่าอ่านถูกแค่ไหน (และ Krungthai NEXT วัดแค่ 1 ใบ) → ล็อก 2 โฟลเดอร์นี้ (AC1b) + ยืนยันยอดทุกใบ (AC5)
- **Out of scope:** sync เบื้องหลังตอนปิดแอป (เว็บทำไม่ได้ → แอป Android native = การตัดสินใจของผู้ใช้)

### Spendy board v2 — 4 แท็บ + ทีม 5 agent (v13, FB-020, 30 ธ.ค.)

> **แบบรอบ 4 อนุมัติแล้วโดยผู้ใช้ 30 ธ.ค. 69** *(v15)* — เริ่มได้หลัง bug High ของแอป · **เป็นงานนอก commit S3** ทำขนาน ไม่นับใน 24 pts และไม่แตะโค้ดแอป · bug High ของแอปแซงงานบอร์ดเสมอ
> **ข้อจำกัดที่บอร์ดต้องเขียนตรง ๆ:** (1) prompt ใหม่มีผลเมื่อ agent เริ่มงานรอบถัดไป (2) บอร์ดสั่งเริ่ม/หยุด agent เองไม่ได้ — orchestrator อ่านแล้ว spawn (3) สถานะอัปเดตเมื่อ agent รายงาน ไม่ใช่ real time

> **ทีม:** Hermione · PO, Harry · Dev 1 (ฟีเจอร์แอป), Ron · Dev 2 (bug และบอร์ด), Luna · Designer, Neville · QA
> **ข้อมูลรายละเอียด ticket:** `docs/agile/board/tickets.json` — ใช้ร่วมกันทุกแท็บ · `out: true` = ไม่นับคะแนนใน sprint

**แต่ละแท็บมีอะไร**

| แท็บ | เนื้อหา | แหล่งข้อมูล | Story |
|---|---|---|---|
| Summary | รอฉัน · ความคืบหน้า sprint · bug ค้างตาม severity + แผน · ทีมตอนนี้ + % ต่อ ticket + ถัดไปใน sprint นี้ · เพิ่งเปลี่ยนอะไร + ลิงก์เว็บจริง | `data.json`, `bug-report.md`, db `designs`/`agentStatus` | 071 |
| Sprint board | 5 lane: รอฉัน / To do / กำลังทำ / QA ตรวจ / เสร็จ + ชื่อ agent, %, เลือก sprint | `data.json`, `tickets.json`, db `designs` | 072 |
| Assets | ดีไซน์ (อนุมัติ/ขอแก้) · ไฟล์ทดสอบแยกธนาคาร · เอกสาร | db `designs`/`files`, ลิงก์เอกสาร | 068 |
| Sub agents | 5 ตัว: สถานะ, ticket, ความคืบหน้าล่าสุด + เวลา, งานถัดไป, สิ่งที่ต้องการให้ช่วย · แก้ system prompt + เวอร์ชัน · ตั้งรอบรายงานทีม | db `agents`, `agents/<id>/versions`, `agentStatus` | 069, 070, 073 |

#### OMX-067 — Design: board 4 แท็บ *(new v13)*
**Priority:** Should · **Pts:** 2 · **Owner:** Designer · **Dep:** — (mockup ของ orchestrator เป็นจุดเริ่ม) · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the product owner, I want to see and approve the 4-tab design first so that the team builds what I expect.
- **AC1** — Given mockup กดดูได้ที่ 390 px และ desktop ทั้ง light/dark, When ผู้ใช้เปิด, Then เห็นครบ 4 แท็บ + หน้าแก้ prompt และกดอนุมัติ/ขอแก้ได้ในแท็บดีไซน์เดิม
- **AC2** — Given state ว่าง, โหลดไม่ได้, ข้อมูลเก่า, บันทึกไม่สำเร็จ และแก้ค้างไว้ยังไม่บันทึก, When ตรวจ spec, Then มีหน้าตาและข้อความครบ รวมข้อจำกัด 3 ข้อด้านบน
- **AC3** *(v14)* — Given สถานะ 3 แบบ (กำลังทำ/ว่าง/ต้องการความช่วยเหลือ) และรูปประจำตัว 5 ตัว, When แสดง, Then แยกได้โดยไม่ใช้สีอย่างเดียว และ contrast ผ่าน AA
- **ผล:** อนุมัติแล้ว 30 ธ.ค. (รอบ 4) · **ไม่มีในแบบ — Dev 2 ทำตาม AC ของแต่ละ story แล้วให้ Designer ตรวจ:** ปุ่มคืนค่าเริ่มต้นของ prompt · หน้าตาเมื่อบันทึกไม่สำเร็จ, โหลดไม่ได้, ข้อมูลเก่า และมีคนแก้ซ้อน

#### OMX-068 — โครง 4 แท็บ + Assets *(new v13)*
**Priority:** Should · **Pts:** 3 · **Owner:** Dev 2 · **Dep:** 067 approved · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the product owner, I want four clear tabs with designs, test files and documents together in Assets so that I find everything in one place.
- **AC1** — Given บอร์ด, When เปิด, Then มี 4 แท็บ Summary / Sprint board / Assets / Sub agents · ลิงก์ hash เดิม (`#designs`, `#test-files`) ยังพาไปส่วนที่ถูกใน Assets
- **AC2** — Given ข้อมูลเดิมใน `designs/*` และ `files/*`, When เปิด Assets, Then เห็นครบ ไม่ migrate ไม่หาย · อนุมัติ/ขอแก้/อัปโหลด/ลบ ทำได้เหมือนเดิม · ไฟล์แยกตามธนาคาร
- **AC3** — Given ส่วนเอกสาร, When เปิด, Then มีลิงก์ Sprint Report และ audit ที่ใช้ได้จริง
- **AC5 (เลข ticket กดได้ทุกหน้า)** *(v15)* — Given เลข `OMX-…`/`BUG-…` ที่ใดก็ตามใน 4 แท็บ, When กด, Then เปิดรายละเอียด: คนทำ, ขนาด, แผน, ดีไซน์, ขั้นตอนทำซ้ำ (bug), เสร็จเมื่อ, ล่าสุด, ticket ที่เกี่ยวข้อง · กดต่อไป ticket อื่นและกลับได้ · Esc ปิด, focus อยู่ในหน้าต่างและกลับที่เดิม · เลขที่ไม่มีใน `tickets.json` เป็นข้อความธรรมดา
- **AC4 (แก้แยกแท็บได้)** — Given `template-body.html` เป็นไฟล์เดียว, When เสร็จ, Then แยกเป็นไฟล์ต่อแท็บ และ `board.mjs build` รวมเป็นหน้าเดียวเหมือนเดิม · เพิ่ม epic E10 ในป้ายและตัวกรอง

#### OMX-069 — Prompt ตั้งต้น 5 ตัว + ขั้นตอนของ orchestrator *(new v13)*
**Priority:** Should · **Pts:** 2 · **Owner:** Dev 2 / PO (เนื้อหา prompt) · **Dep:** 067 approved · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the product owner, I want each agent's prompt stored in one known place so that my edits are what the agent really runs with.
- **AC1** — Given repo, When ตรวจ, Then มี `docs/agile/agents/{po,dev-1,dev-2,designer,qa}.md` และกฎล็อกในไฟล์แยก `locked-rules.md`
- **AC2 (กฎล็อก)** — Given prompt ใด ๆ จาก db, When orchestrator spawn, Then ต่อกฎล็อก**จาก repo** ท้าย prompt เสมอ: ไม่ merge/push `main` โดยไม่ได้รับอนุมัติ · ไม่ commit สลิปจริง · ไม่ใส่ secret — แก้ใน db แล้วกฎไม่หาย
- **AC3** — Given spawn ทุกครั้ง, When เริ่ม, Then orchestrator อ่าน `agents/<id>` ก่อน · อ่านไม่ได้หรือว่าง → ใช้ไฟล์ตั้งต้นและแจ้งในรายงาน · บันทึกเลขเวอร์ชันที่ใช้ใน `agentStatus/<id>`
- **AC4** — Given agent เริ่ม/ส่งต่อ/ติด/จบงาน, When รายงาน, Then orchestrator เขียน `agentStatus/<id>` (สถานะ, รายการ ticket พร้อม % ของแต่ละใบ, ข้อความล่าสุด, งานถัดไป, สิ่งที่ต้องการให้ช่วย, เวลา) · ขั้นตอนอยู่ใน charter §6

#### OMX-070 — แท็บ Sub agents: ใครทำอะไรอยู่ + ตั้งรอบรายงาน *(new v13, แก้ v14)*
**Priority:** Should · **Pts:** 3 *(2 → 3: ความช่วยเหลือ + รอบรายงาน)* · **Owner:** Dev 2 · **Dep:** 068, 069 · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the product owner, I want to see all five agents, what each is doing and who needs my help, and choose how often I get a report.
- **AC1** — Given 5 ตัว, When เปิดแท็บ, Then แต่ละตัวมีชื่อ, รูปประจำตัว, หน้าที่, สถานะ, ticket ทุกใบพร้อม % ของแต่ละใบ, ล่าสุด + เวลา, **ถัดไปใน sprint นี้** เรียงตาม `order` (ไม่มี = บอกว่าไม่มี) · เขียนว่า % เป็นค่าประมาณ
- **AC2 (ต้องการความช่วยเหลือ)** — Given agent รายงานว่าติด, When แสดง, Then ขึ้นว่า**ต้องการอะไรจากใคร** พร้อมปุ่มไปทำสิ่งนั้น (เช่น อัปโหลดสลิป) และเรื่องเดียวกันขึ้นใน Summary
- **AC3** — Given ไม่มีรายงานเกิน 2 ชั่วโมง, When แสดง, Then มีป้าย "ข้อมูลอาจเก่า" · ไม่เคยมีรายงาน → "ยังไม่มีรายงาน" ไม่เดาสถานะ
- **AC4 (รอบรายงาน, FB-021)** — Given ปิด / 5 / 10 / 15 / 30 / 60 นาที (ค่าเริ่ม 5), When เลือก, Then ค่าถูกเก็บและคงอยู่หลังเปิดใหม่ · orchestrator ใช้ค่าใหม่ในรอบถัดไป · บอกว่ารายงานส่งเฉพาะตอนทีมทำงาน
- **AC5** — Given ถึงรอบ, When ส่งรายงานในแชต, Then ตามรูปแบบที่ผู้ใช้กำหนด: Status + ลิงก์บอร์ด, ลิงก์แอปจริง, จำนวน ticket กำลังทำ/เสร็จ/ทั้งหมด, แต่ละคนทำอะไรกี่ % · ตัวเลขตรงกับบอร์ด
- **หมายเหตุ:** บอร์ดปัจจุบันมีแท็บรายงานทีมและตั้งรอบแล้ว (`69c69af`) → ย้ายมาใช้ต่อ ไม่ทำใหม่

#### OMX-071 — แท็บ Summary *(new v13)*
**Priority:** Should · **Pts:** 3 · **Owner:** Dev 2 · **Dep:** 068, 069 · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the product owner, I want one page with what needs my decision and how the sprint is going so that I don't have to read every card.
- **AC1** — Given มีดีไซน์ `pending`, PR รอ merge, ไฟล์ที่ทีมขอ หรือนัดที่รอยืนยัน, When เปิด, Then อยู่บนสุดใน "รอฉัน" จำนวนตรงกับ lane รอฉันบวกแบบที่รออนุมัติ พร้อมปุ่มไปจุดนั้น · ไม่มี = บอกว่าไม่มี
- **AC2** — Given `data.json`, When แสดง sprint, Then pts Done/ทั้งหมดตรงกับแท็บ Sprint board และ ticket แยก On track / Delay / Done (Delay มีเหตุผล)
- **AC3** — Given `docs/qa/bug-report.md`, When build, Then จำนวน bug ค้าง Critical/High/Medium/Low ตรงกับไฟล์ พร้อมแผนแก้ · อ่านรูปแบบไม่ได้ → build ล้ม ไม่แสดงเลขผิด
- **AC4** — Given Summary, When เลื่อนดู, Then มีทีม 5 คนพร้อมชื่อ รูป สถานะ, % ต่อ ticket และ ticket ถัดไปใน sprint นี้, สิ่งที่เพิ่งเปลี่ยน + วันที่ และลิงก์เว็บจริง
- **AC5** *(v14)* — Given agent ต้องการความช่วยเหลือจากผู้ใช้, When เปิด, Then อยู่ใน "รอฉัน" พร้อมชื่อคนขอ, เหตุผล และปุ่มไปทำ

#### OMX-072 — Sprint board: lane "รอฉัน", ชื่อ agent, เลือก sprint *(new v13)*
**Priority:** Should · **Pts:** 3 · **Owner:** Dev 2 · **Dep:** 068 · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the product owner, I want to open a card and see who owns it and its acceptance criteria so that I can judge progress myself.
- **AC1** — Given การ์ด, When แสดง, Then มีชื่อและรูป agent, % ของ ticket ที่กำลังทำ, ป้าย Delay และสถานะดีไซน์ · กรองทีละคนได้
- **AC2 (lane รอฉัน)** *(v15)* — Given ticket ที่ `status` = `wait`, When เปิด, Then อยู่ lane "รอฉัน" ซ้ายสุดพร้อมบอกว่ารออะไร
- **AC2b (ส่งกลับ To do)** *(v15)* — Given ผู้ใช้ตอบแล้ว, When กด "ส่งกลับ To do" หรือลากการ์ด, Then การ์ดไป To do ป้าย "รอ Hermione แจกงาน" + เจ้าของเดิม · ย้ายกลับได้ · **บันทึกใน db** คงอยู่หลังเปิดใหม่และ PO อ่านได้ · บันทึกไม่สำเร็จ = การ์ดอยู่ที่เดิมพร้อมข้อความ
- **AC2c** *(v15)* — Given lane อื่น, When ลาก, Then ผู้ใช้ย้ายไม่ได้ (สถานะมาจากทีม) · ticket นอก commit แสดง "ไม่นับคะแนนใน sprint" และไม่รวมในยอด pts
- **AC3** — Given ตัวเลือก sprint, When เลือก S1–S5, Then การ์ดและยอด pts ตรงกับ sprint นั้น · การ์ดเก่าที่ field sprint ว่างถูกเติมก่อน · ยอด S2 = 24/29 ตาม Sprint Report

#### OMX-073 — แก้ system prompt ของแต่ละ agent *(new v13)*
**Priority:** Should · **Pts:** 3 · **Owner:** Dev 2 · **Dep:** 068, 069 · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the product owner, I want to edit an agent's prompt, see old versions and go back so that I can tune the team safely.
- **AC1** — Given หน้าแก้ prompt, When บันทึก, Then `agents/<id>` อัปเดตและเวอร์ชันเดิมอยู่ใน `agents/<id>/versions/*` พร้อมเวลา · แสดง "มีผลเมื่อ agent เริ่มงานรอบถัดไป"
- **AC2** — Given เวอร์ชันเก่า, When กดย้อนกลับหรือคืนค่าเริ่มต้น, Then สร้างเป็นเวอร์ชันใหม่ ประวัติไม่หาย
- **AC3** — Given กฎล็อก, When เปิดหน้าแก้, Then เห็นแต่แก้ไม่ได้ และบอกว่ากฎนี้ถูกใส่เสมอ
- **AC4** — Given บันทึกไม่สำเร็จ, prompt ว่าง หรือมีคนแก้จากอีกแท็บ, When กดบันทึก, Then ข้อความที่พิมพ์ไม่หาย มีคำเตือน และไม่ทับของใหม่กว่าเงียบ ๆ
- **AC5 (สิทธิ์)** — Given คนอื่นที่เปิดบอร์ดได้แต่ไม่ใช่เจ้าของ, When เขียน `agents/*`, Then ถูกปฏิเสธที่กฎของ db ไม่ใช่แค่ซ่อนปุ่ม (prompt = คำสั่งที่ agent ทำตาม) · ทำไม่ได้ → ห้ามแชร์บอร์ดและเขียนเตือนไว้

#### OMX-074 — ชุดทดสอบบอร์ดแบบรันซ้ำได้ *(new v13)*
**Priority:** Should · **Pts:** 2 · **Owner:** QA · **Dep:** 068–073 (เริ่มเขียนได้หลัง 068) · **ทำ:** ขนานกับ S3 นอก commit
**Story:** As the team, we want repeatable board tests so that a board change never breaks approvals, files or prompts.
- **AC1** — Given db/assets จำลอง (ไม่แตะข้อมูลจริงของบอร์ด), When รันคำสั่งเดียวสองรอบติดกัน, Then ผ่านเหมือนกันและไม่ทิ้งข้อมูลค้าง
- **AC2** — Given 4 แท็บ, When ทดสอบ, Then ครอบคลุม อนุมัติ/ขอแก้, ส่งกลับ To do/ย้ายกลับ, เปิดรายละเอียดจากเลข ticket ทุกแท็บ, อัปโหลด/ลบ, แก้/ย้อน/คืนค่า prompt, กฎล็อก, db ใช้ไม่ได้, 390 px, คีย์บอร์ด และ axe
- **หมายเหตุ:** story 068–073 ต้องมี test ของตัวเองก่อนส่ง QA — 074 คือชุด regression รวม

**ลำดับทำ (v15, ผู้ใช้ให้เริ่มเลย):** Dev 2: bug High ของแอป → 068 (3) → 069 (2) → 072 (3) → 071 (3) → 070 (3) → 073 (3) · QA: 074 (2) เริ่มหลัง 068 · รวม 19 pts รายงานแยกจาก velocity ของแอป

- **ไม่กระทบแอป:** Dev 1 ทำ 066a → 066b ต่อ · แก้เฉพาะ `docs/agile/board/` และ `docs/agile/agents/`
- **Dev 2 รับบอร์ด 17 pts คนเดียว** → bug ใหม่ของแอปทำให้บอร์ดเลื่อน ไม่ใช่กลับกัน
- **S4 ของแอป:** 066b (5) อันดับ 1 · BUG-038 (1) · 057 ส่วนที่เหลือ · BUG-041/042/043 ก่อนปลดล็อก Krungsri และ PaoTang

#### BUG-044 — เติม G-Wallet ไม่นับเป็นรายจ่าย *(v16, FB-022, 31 ธ.ค.)*
**Priority:** Must (High) · **Pts:** 3 · **Owner:** Dev 1 (ตรวจจับ + ค่าเริ่มต้นใน queue + ข้อความบนการ์ด) · review: Dev 2 · QA · **Sprint:** S4 อันดับ 1
**วิธีที่เลือก:** ใบเติม G-Wallet เข้า Review ด้วยสถานะ **"ข้าม" (`skipped`) ที่มีอยู่แล้ว** พร้อมเหตุผล · **เหตุผล:** ไม่เปลี่ยน `Transaction`/storage/CSV/backup และไม่ต้อง migrate (flag อยู่ในหน่วยความจำของ queue) · ไม่เพิ่มประเภท "ย้ายเงิน" (ต้องแก้ Dashboard, filter, export ทั้งชุด)
**ดีไซน์:** ไม่มีหน้าจอใหม่ เปลี่ยนเฉพาะข้อความและป้ายปุ่มบนการ์ดสถานะ "ข้าม" เดิม → ไม่เข้าเกณฑ์ §6.2 (Designer ตรวจ copy) · ถ้าจะเปลี่ยน layout หรือเพิ่มหน้าจอ ต้องให้ผู้ใช้อนุมัติดีไซน์ก่อน

- **AC1 (ตรวจจับ)** — Given สลิปเติมเงินที่ผู้รับคือ G-Wallet ("เติมเงิน G-Wallet" / "(G-WALLET)" ทน OCR เรื่องตัวพิมพ์ ขีด ช่องว่าง) จากธนาคารใดก็ได้, When อ่านเสร็จ, Then ถูกระบุเป็นใบเติม G-Wallet · ตัวอย่างที่มีตอนนี้คือ **Krungthai NEXT เท่านั้น** (r13 + ชุดวัด 5 ใบในเครื่อง ต้องเจอ 5/5) ธนาคารอื่นยังไม่ยืนยัน
- **AC1b (ไม่จับผิด)** — Given สลิป PaoTang ที่จ่ายจาก G-Wallet (มี "G-Wallet ID" ของผู้จ่าย) หรือสลิป "เติมเงินสำเร็จ" ปลายทางอื่น (เช่น บัตร Rabbit), Then ไม่ถูกข้าม
- **AC2 (Review)** — Given ใบเติม G-Wallet, When แสดงใน Review (มือถือและ desktop), Then สถานะเริ่มเป็น "ข้าม" มีข้อความเหตุผล (AC5) เห็นยอดและรูปสลิปตามปกติ นับในตัวเลข "ข้าม" และไม่ถูกบันทึกเมื่อกดบันทึก · การแก้ช่องใด ๆ (รวมยอด) ไม่ยกเลิกสถานะข้ามเอง
- **AC3 (ไม่รวมยอด)** — Given บันทึกชุดที่มีใบเติมและใบจ่าย PaoTang, Then ยอดรายจ่าย, Dashboard, ยอดรายหมวด, รายการ, CSV และ backup มีเฉพาะใบจ่าย
- **AC4 (เปลี่ยนเป็นรายจ่ายเอง)** — Given ใบเติมที่ถูกข้าม, When กด "นับเป็นรายจ่าย", Then กลับเป็น "ยังไม่ตรวจ" และต้องยืนยันยอดเหมือนใบอื่น · เมื่อบันทึกเป็นรายจ่ายปกติ (หมวดเริ่มต้น อื่น ๆ แก้ได้) และรวมในยอด/CSV/backup · กด "ข้ามไว้ก่อน" ได้อีก · กฎใบซ้ำยังใช้ · focus ตาม BUG-031
- **AC5 (ข้อความ)**

| key | TH | EN |
|---|---|---|
| `review.verifyWalletTopUp` | เติม G-Wallet ไม่นับเป็นรายจ่าย จะนับตอนจ่ายผ่าน PaoTang (อย่าลืมเพิ่มสลิป PaoTang) | G-Wallet top-up — not an expense. It counts when you pay with PaoTang (remember to add those slips) |
| `review.countAsExpense` | นับเป็นรายจ่าย | Count as expense |
| `review.countAsExpenseItem` | นับเป็นรายจ่าย — รายการ {{index}} | Count as expense — item {{index}} |

- **AC6 (รายการเก่า)** — Given รายการเติม G-Wallet ที่บันทึกเป็นรายจ่ายไว้แล้ว (ในเครื่องหรือจาก backup ที่นำเข้า), When อัปเดตแอปหรือนำเข้า, Then **ไม่แก้ ไม่ลบ ไม่ย้ายหมวด** · ผู้ใช้ลบเองได้ที่หน้ารายการ · ไม่มี migration หรือหน้าจอใหม่
- **AC7 (sync, ใช้กับ OMX-066b)** — Given ใบเติมถูกข้ามอัตโนมัติ, When sync รอบถัดไป, Then ถือเป็น "ใบที่ข้าม" ตาม 066b AC2 ไม่ดึงซ้ำ
- **ข้อจำกัดที่รับไว้:** ถ้าไม่ได้นำเข้าสลิป PaoTang ยอดรายจ่ายจะต่ำกว่าจริง (ข้อความ AC5 เตือนไว้)

#### BUG-047 — คำเตือนสลิปซ้ำถูกบังบนจอเล็กหรือตัวอักษร 200% *(v17)*
**Priority:** Could (Low) · **Pts:** 1 · **Owner:** Dev 2 · Designer (copy) · **Sprint:** S4
- **AC1** — Given จอ 320 หรือตัวอักษร 200%, When เปิดใบซ้ำหรือใบเสี่ยง, Then เห็นป้าย "อาจซ้ำ" / "ไม่แน่ใจ" (TH/EN) โดยไม่ต้องเลื่อน ก่อนกดยืนยัน
- **AC2** — Given ใบเดียวกัน, When เลื่อน, Then อ่านข้อความเตือนฉบับเต็มได้ ไม่ถูก footer บังถาวร
- **AC3** — Given ใบไม่ซ้ำและอ่านมั่นใจ, Then ไม่มีป้าย
- **AC4** — Given screen reader, When โฟกัสปุ่มยืนยัน, Then ได้ยินคำเตือน

#### OMX-075 — เว็บทดลองแยก (staging) *(new v17, candidate)*
**Priority:** Should · **Pts:** 3 (คร่าว) · **Owner:** Dev 2 · **Status:** New — รอผู้ใช้เลือกวิธี · **Sprint:** —
**Story:** As the product owner, I want to try changes on a separate site so that the live app only gets what I have checked.
- **AC1** — Given branch ทดลอง, When deploy, Then มี URL แยก มีป้าย "เว็บทดลอง" และเว็บจริงไม่เปลี่ยน
- **AC2** — Given บันทึกรายการบนเว็บทดลอง, When เปิดเว็บจริง, Then ข้อมูลไม่ปน (localStorage และ IndexedDB)
- **AC3** — Given repo, Then ไม่มี secret ในโค้ด · ขึ้นเว็บจริงยังต้องผู้ใช้อนุมัติ

| ทางเลือก | ข้อดี | ข้อควรระวัง |
|---|---|---|
| โฟลเดอร์ย่อย/repo ที่สองบน GitHub Pages | ไม่ต้องสมัครบริการ | origin เดียวกับเว็บจริง → ต้องแยกชื่อที่เก็บข้อมูล ไม่งั้นข้อมูลจริงโดนแก้ได้ |
| โฮสต์อื่น (preview ต่อ PR) | ข้อมูลแยกเองตาม origin | ผู้ใช้ต้องสมัครและใส่ token เป็น secret |

##### แผน bug ของตัวอ่านสลิป (S4)

| ลำดับ | ID | Pts | Owner | หมายเหตุ |
|---|---|---|---|---|
| 1 | BUG-044 | 3 | Dev 1 | แก้ `ReviewCard` ให้รวมงาน BUG-037 ของ Dev 2 ก่อนเริ่ม |
| 2 | OMX-066b | 5 | Dev 1 | หลังผ่าน gate 066a |
| 3 | BUG-042 | 3 | Dev 1 | วันที่ PaoTang |
| 4 | BUG-043 | 2 | Dev 1 | ชื่อร้าน PaoTang + OMX-057 AC1c |
| 5 | BUG-041 | 2 | Dev 2 | วันที่ Krungsri · เริ่มหลัง 042 |
| 6 | BUG-045 | 1 | Dev 1 | stretch |

ไม่ดันเข้า S3 (ปิด ส. 2 ม.ค.) · S4: commit 17 pts (ลำดับ 1–5 + BUG-038, 047) + stretch 2 · ดู `sprints/sprint-4/02-sprint-planning.md` · Dev 2 ทำ UI/บอร์ดต่อ และ review งานนี้

#### Won't (this release)

| ID | Title | Story (summary) | Notes |
|---|---|---|---|
| OMX-032 | Cloud sync & login | As a user, I want to log in and sync across devices so that I don't lose data. | ต้องมี backend/auth → เปลี่ยน architecture constraint |
| OMX-033 | Budgets & overspend alerts | As a user, I want monthly budgets per category with alerts so that I control spending. | ต่อยอดจาก E5 |
| OMX-034 | PDF payslip import | As a salaried user, I want to import PDF payslips so that I don't need screenshots. | pdf.js render → OCR / text layer |
| OMX-035 | Learn custom category rules | As a user, I want the app to remember my category corrections per payee. | ต่อยอด OMX-039 · *(v5)* = Designer D4 — คง Won't ใน Sprint 2; พิจารณา revive เป็น Sprint 3 candidate หลังผล OMX-049/042 · *(v10)* ทางแก้หลักของ BUG-017/018 (Low) → ถามผู้ใช้ (S3 grooming Q10) ว่าเปิดเป็น S4 ไหม |
| OMX-036 | Recurring transactions | As a user, I want recurring items (rent, subscriptions) added automatically. | |
| OMX-037 | Installable PWA / offline mode | As a mobile user, I want to install the app and use it offline. | ได้ประโยชน์จาก self-hosted Tesseract assets |
| OMX-038 | HEIC/HEIF image support | As an iPhone user, I want to upload HEIC photos directly. | ต้องมี decoder ใน browser (ขนาดใหญ่) |

**Deferred option — แอป Android native** *(v12, FB-019)*: sync ได้โดยไม่ต้องเลือกโฟลเดอร์ · ผู้ใช้เลือกทางเว็บก่อน (30 ธ.ค.) → ทบทวนเมื่อได้ผล gate 066a · ความเสี่ยงที่แจ้งแล้ว: ติดตั้งนอก Play Store (Samsung Auto Blocker, กฎ developer verification ในไทย) · สิทธิ์เห็นรูปทั้งเครื่อง · ข้อมูลหายเมื่อลบแอป · ความเข้ากันได้กับแอปธนาคารยังไม่ทราบ · การเก็บ signing key

**Parked ideas (from grooming, not yet stories):** ~~หมวดบริจาค~~ → OMX-058 (v9), ~~อัปโหลดหลายรูป~~ (FB-016 Closed v9 — ใช้ได้บน S25 Ultra), *(v5)* **D3 quick chip หมวดอันดับ 2 บน Review** (Designer, Sprint 2 grooming — ประเมินใหม่หลังผล OMX-042; ทำคู่กับ amount chips), *(v5)* hint "จัดหมวดจาก…" (explainability — ทำคู่กับ OMX-035 ถ้า revive), *(v5)* search ที่ค้นชื่อหมวดด้วย (Designer Q3), *(v5)* tech debt: อัปเกรด GitHub Actions ที่รันบน Node 20 → major ที่รองรับ Node 24 (Dev, PR แยกหลัง deploy แรกเขียว), amount alternative chips on Review (Designer), "บันทึกและเพิ่มอีก / Save & add another" (Designer), backup nudge after 20 new transactions (Designer), dark mode, staging path separate from production (QA Q10), multi-currency, multiple wallets, receipt line-item parsing, LLM/ML classification, shared household ledger.

---

### E11 — หารบิล *(v18, FB-023, 31 ธ.ค.)*

> ฐานกติกา `briefs/bill-split-brief.md` · ตัวอย่างคำนวณ `briefs/bill-split-cases.json` · รวม 41 pts · ดีไซน์ต้องอนุมัติก่อนทำ UI (charter §6.2)
> **ข้อเสนอเติม brief (ยังไม่ใช่ข้อสรุป):** (1) "ค่าอาหารของแต่ละคน" = หลังส่วนลดเฉพาะรายการและคูปองส่วนตัว (2) SC ก่อนส่วนลด เฉลี่ยตามค่าอาหารก่อนส่วนลด (3) ลำดับส่วนลด: รายการ → ส่วนตัว → ทั้งบิลตามที่ใส่ · ปัด half-up (4) backup เก็บข้อมูลบิล ไม่เก็บรูป (5) เก็บบิลแยกจาก `omx.v1` และ backup เป็น `schemaVersion` 2

#### OMX-076 — ดีไซน์แท็บหารบิล
**Priority:** Must · **Pts:** 2 · **Owner:** Designer · **Test:** QA · **Sprint:** S4 · **Dep:** brief
**Story:** As a ผู้ใช้, I want เห็นและอนุมัติหน้าจอหารบิลก่อน so that ได้ตรงที่ต้องการ
- **AC1** — Given mockup ที่ 320, 390, 412 px ทั้ง light/dark และ TH/EN, When ผู้ใช้เปิด, Then เห็น 6 ขั้นของ brief ครบ (กลุ่ม, ใส่/สแกนบิล, แจกรายการ, คนจ่าย, สรุป, สรุปกลุ่ม) และกดอนุมัติหรือขอแก้ได้
- **AC2** — Given ตัวอย่าง C02 (ยอด 835.67 · ฉัน 204.02 · เอ 521.80 · บี 109.85), When ดูหน้าสรุป, Then เห็นที่มาของยอดแต่ละคน (อาหาร, ส่วนลด, service charge + VAT + เศษ)
- **AC3** — Given C09 (ต่าง 0.50) และ C10 (ไข่ดาว 15.00 ไม่มีคนรับ), When ดู spec, Then มีข้อความบอกส่วนต่าง ปุ่มยืนยันกดไม่ได้ และมีทางแก้
- **AC4** — Given ตัวอักษร 200%, When ดูทุกหน้าจอ, Then ไม่มีข้อความถูกตัด ปุ่ม ≥ 44 px และกำหนดว่าแท็บใหม่อยู่ตรงไหนใน nav เดิม

#### OMX-077 — Spike วัด OCR ใบเสร็จร้านอาหาร
**Priority:** Must · **Pts:** 2 · **Owner:** Dev 2 · **Test:** QA · **Sprint:** S4 · **Dep:** รูปบิลจริง ≥ 10 ใบจากผู้ใช้ (local-only)
**Story:** As a ทีม, I want วัดความแม่นของ OCR กับใบเสร็จจริง so that ไม่สัญญาเกินจริง
- **AC1** — Given ใบเสร็จจริง ≥ 10 ใบ เก็บ local-only และ git-ignored, When รัน OCR ในเครื่อง, Then รายงานเป็นจำนวนนับ: ยอดสุทธิถูกกี่ใบ, บรรทัดรายการถูกกี่จากทั้งหมด (เช่น 42/60), VAT/SC/ส่วนลดถูกกี่ใบ และเวลาอ่านต่อใบ
- **AC2** — Given ใบที่ยับ เอียง หรือจาง, When วัด, Then แยกผลตามสภาพใบ
- **AC3** — Given ผลวัด, When สรุป, Then เสนอ go/no-go และค่าประเมินใหม่ของ OMX-081 (ข้อเสนอเกณฑ์ go: ยอดสุทธิถูก ≥ 8/10 และรายการถูก ≥ 70%)
- **AC4** — Given สิ่งที่ commit, When ตรวจ git, Then ไม่มีรูป ข้อความ OCR ดิบ ชื่อร้าน หรือชื่อคนจากบิลจริง มีแค่ตัวเลขรวมและ fixture สังเคราะห์

#### OMX-078 — เครื่องคำนวณหารบิล (pure function)
**Priority:** Must · **Pts:** 5 · **Owner:** Dev 2 · **Test:** QA · **Sprint:** S4 · **Dep:** briefs/bill-split-cases.json
**Story:** As a ผู้ใช้, I want ยอดของทุกคนถูกทุกสตางค์ so that ไม่ต้องคิดซ้ำเอง
- **AC1** — Given ทุกชุดใน bill-split-cases.json (C01–C10), When รัน unit test, Then ผลตรง `expected` ทุกฟิลด์ (เช่น C01 100.00 หาร 3 = 33.34 / 33.33 / 33.33)
- **AC2** — Given C02 (อาหาร 710.00, SC 10% = 71.00, VAT 7% = 54.67), When คำนวณ, Then ยอดสุทธิ 835.67 = 204.02 + 521.80 + 109.85
- **AC3** — Given C05a/C05b, When เปลี่ยน SC หลัง/ก่อนส่วนลด, Then ยอดสุทธิ 823.90 / 856.00
- **AC4** — Given input เดิม, When รันซ้ำ, Then ผลเหมือนเดิมทุกครั้ง ผลรวมรายคน = ยอดสุทธิ และไม่ใช้ float
- **AC5** — Given C09 หรือ C10, When คำนวณ, Then `canConfirm=false` พร้อมเหตุผล `totalMismatch` (ต่าง 50 สตางค์) หรือ `unassigned` (1,500 สตางค์)
- **AC6** — Given ส่วนลดเกินยอด หรือค่าติดลบ (คูปองเกินค่าอาหารของคนนั้นให้เฉลี่ยส่วนเกินทุกคน ตาม brief), When คำนวณ, Then คืน error ไม่คืนยอดติดลบ

#### OMX-079 — แท็บหารบิล: ใส่บิลเดี่ยวเอง
**Priority:** Must · **Pts:** 5 · **Owner:** Dev 1 · **Test:** QA · **Sprint:** S5 · **Dep:** OMX-076 อนุมัติ, OMX-078
**Story:** As a ผู้ใช้, I want ใส่บิลเองได้โดยไม่ต้องมีรูป so that ใช้ได้แม้อ่านรูปไม่ออก
- **AC1** — Given แอป, When เปิดแท็บ "หารบิล" แล้วสร้างบิลใหม่, Then ใส่รายการ จำนวน ราคา ส่วนลด (บาท/%/รายรายการ/คูปองส่วนตัว), SC, VAT (บวกเพิ่ม/รวมแล้ว/ไม่มี), SC ก่อน/หลังส่วนลด, เศษปัด และยอดบนบิลได้
- **AC2** — Given รายการ 80.00, 220.00, 350.00 และ 20.00 × 3 กับ SC 10% VAT 7%, When ใส่ครบ, Then แสดงยอด 835.67
- **AC3** — Given คำนวณได้ 588.50 แต่ใส่ยอดบนบิล 589.00, When ดู, Then บอก "ต่าง 0.50" และยืนยันไม่ได้จนแก้หรือกดใส่ 0.50 เป็นเศษปัด
- **AC4** — Given บิลร่าง, When รีเฟรชหน้า, Then ข้อมูลยังอยู่ และเก็บแยกจาก `omx.v1` เพื่อให้ build เก่าเขียนทับไม่ได้
- **AC5** — Given TH/EN, light/dark, 320–412 px, 200%, When ใช้งาน, Then ตรงดีไซน์ ปุ่ม ≥ 44 px

#### OMX-080 — แจกรายการให้คนและเลือกคนจ่าย
**Priority:** Must · **Pts:** 3 · **Owner:** Dev 1 · **Test:** QA · **Sprint:** S5 · **Dep:** OMX-079
**Story:** As a ผู้ใช้, I want แตะว่าใครกินอะไร so that แต่ละคนจ่ายตามจริง
- **AC1** — Given ชื่อ ฉัน/เอ/บี, When เพิ่มชื่อครั้งต่อไป, Then ชื่อที่เคยใช้ขึ้นให้เลือก
- **AC2** — Given ต้มยำ 220.00, When แตะ 3 คน, Then หารเท่ากัน และกำหนดสัดส่วนเองได้ (C06: 599.00 สัดส่วน 2:1:1)
- **AC3** — Given กด "หารเท่ากันทุกคน" กับบิล 100.00, When 3 คน, Then 33.34 / 33.33 / 33.33
- **AC4** — Given ไข่ดาว 15.00 ไม่มีคนรับ, When จะสรุป, Then ไปต่อไม่ได้และชี้รายการนั้น
- **AC5** — Given ยังไม่เลือกคนจ่าย, When จะสรุป, Then ไปต่อไม่ได้

#### OMX-081 — สแกนบิลจากรูป
**Priority:** Must · **Pts:** 5 · **Owner:** Dev 1 · **Test:** QA · **Sprint:** — · **Dep:** OMX-077 (go), OMX-079
**Story:** As a ผู้ใช้, I want ถ่ายบิลแล้วได้รายการมาให้ so that ไม่ต้องพิมพ์ทั้งหมด
- **AC1** — Given ถ่ายหรือเลือกรูป, When OCR ในเครื่องเสร็จ, Then ได้รายการ จำนวน ราคา ส่วนลด SC VAT ยอดรวม และแก้/ลบ/เพิ่มได้ทุกช่อง
- **AC2** — Given อ่านรายการรวมได้ 588.50 แต่ยอดบนบิล 589.00, When ตรวจ, Then เตือนส่วนต่าง 0.50 และยืนยันไม่ได้
- **AC3** — Given อ่านไม่ออกเลย, When จบ OCR, Then ไปฟอร์มใส่เองได้ใน 1 แตะ รูปยังดูเทียบได้ และไม่เดายอด
- **AC4** — Given ออฟไลน์จาก server ภายนอก, When ตรวจ network, Then ไม่มีรูปหรือข้อความถูกส่งออก และรูปไม่ถูกเก็บใน localStorage

#### OMX-082 — สรุป แชร์ และทำเครื่องหมายจ่ายแล้ว
**Priority:** Must · **Pts:** 3 · **Owner:** Dev 2 · **Test:** QA · **Sprint:** S5 · **Dep:** OMX-080
**Story:** As a ผู้ใช้, I want ส่งสรุปให้เพื่อน so that เก็บเงินคืนได้
- **AC1** — Given C02 และฉันจ่าย, When เปิดสรุป, Then เห็น "เอ ให้ ฉัน 521.80" และ "บี ให้ ฉัน 109.85" พร้อมที่มา
- **AC2** — Given กดคัดลอกหรือแชร์, When เครื่องไม่รองรับการแชร์, Then คัดลอกข้อความได้ ข้อความมีเฉพาะชื่อที่ใส่ ยอด และชื่อบิล
- **AC3** — Given กด "จ่ายแล้ว" ของเอ, When รีเฟรช, Then สถานะคงอยู่ ยอดค้างเหลือ 109.85 และกดยกเลิกได้
- **AC4** — Given จ่ายแล้วแต่บิลถูกแก้จนยอดเปลี่ยน, When บันทึก, Then เตือนและแสดงส่วนต่าง

#### OMX-083 — รวมส่วนของเราเข้ารายจ่าย
**Priority:** Must · **Pts:** 5 · **Owner:** Dev 1 · **Test:** QA · **Sprint:** — · **Dep:** OMX-082, คำตอบเรื่องนับเฉพาะส่วนของเรา
**Story:** As a ผู้ใช้, I want ส่วนของฉันอยู่ในรายจ่ายอัตโนมัติ so that ยอดเดือนถูกต้อง
- **AC1** — Given C02 และฉันจ่าย, When ยืนยันบิล, Then เกิดรายจ่าย 204.02 หนึ่งรายการ และแสดง "รอรับคืน 631.65" ที่ไม่นับในรายจ่าย
- **AC2** — Given C04 และเอจ่าย, When ยืนยัน, Then เกิดรายจ่ายของฉัน 271.70
- **AC3** — Given ยืนยันซ้ำหรือเปิดบิลเดิม, When บันทึก, Then ยังมีรายการเดียว
- **AC4** — Given แก้บิลจนส่วนของฉันเป็น 250.00 หรือลบบิล, When บันทึก, Then บอกก่อนแล้วอัปเดตหรือลบรายการที่ผูกไว้ให้ตรง · ลบรายการจากหน้ารายการแล้วบิลแสดงว่าไม่ได้ผูก
- **AC5** — Given build เก่าอ่านข้อมูลใหม่, When โหลด, Then ไม่ถูกตีว่าข้อมูลเสีย (ห้ามเพิ่มค่าใหม่ใน `source` เดิม)

#### OMX-084 — กันนับซ้ำกับสลิปที่โอน
**Priority:** Must · **Pts:** 3 · **Owner:** Dev 1 · **Test:** QA · **Sprint:** — · **Dep:** OMX-083, BUG-044
**Story:** As a ผู้ใช้, I want บิลจับคู่กับสลิปที่มีอยู่ so that รายจ่ายไม่ซ้ำและเงินคืนไม่เป็นรายรับ
- **AC1** — Given มีรายจ่ายจากสลิป 835.67 วันเดียวกับบิล C02, When ยืนยันบิล, Then แอปเสนอจับคู่ (ยอดเท่า วันห่างไม่เกิน 1) เมื่อยืนยันแล้วรายการนั้นเป็น 204.02 และไม่เกิดรายการที่สอง
- **AC2** — Given สลิปเข้ามาหลังยืนยันบิล, When บันทึกสลิป, Then เสนอจับคู่แบบเดียวกัน
- **AC3** — Given สลิปรับเงิน 521.80 จากเอ, When เสนอจับคู่และยืนยัน, Then เอเป็น "จ่ายแล้ว" และรายรับเดือนไม่เพิ่ม
- **AC4** — Given สลิปที่เราโอนคืนเพื่อน 271.70 (C04), When จับคู่, Then รายจ่ายรวมของบิลยังเป็น 271.70
- **AC5** — Given ผู้ใช้กด "ไม่ใช่รายการเดียวกัน" หรือมีผู้เข้าข่ายหลายรายการ, When บันทึก, Then ไม่รวมเอง ให้ผู้ใช้เลือก

#### OMX-085 — กลุ่มหลายบิลและหักกลบ
**Priority:** Must · **Pts:** 5 · **Owner:** Dev 2 · **Test:** QA · **Sprint:** — · **Dep:** OMX-082
**Story:** As a ผู้ใช้, I want รวมหลายบิลเป็นกลุ่ม so that โอนกันน้อยครั้ง
- **AC1** — Given กลุ่มตาม C08 (1,412.40 ฉันจ่าย · 428.00 เอจ่าย · 300.00 บีจ่าย), When เปิดสรุปกลุ่ม, Then ซี ให้ ฉัน 560.10, บี ให้ ฉัน 260.10, เอ ให้ ฉัน 132.10
- **AC2** — Given C07 ฉันจ่าย 3 บิล รวม 991.46, When สรุป, Then เอ ให้ ฉัน 348.16, บี ให้ ฉัน 321.64 และส่วนของฉัน 321.66
- **AC3** — Given แก้หรือลบ 1 บิล, When กลับหน้ากลุ่ม, Then ยอดสุทธิคำนวณใหม่ ผลรวมสุทธิทุกคน = 0
- **AC4** — Given มีการจ่ายแล้วบางส่วน, When เพิ่มบิลใหม่, Then ยอดค้างหักเงินที่จ่ายแล้ว
- **AC5** — Given บิลในกลุ่มที่ยังยืนยันไม่ได้, When สรุปกลุ่ม, Then ไม่นับและบอกว่ามีกี่บิล

#### OMX-086 — Backup และย้ายข้อมูลหารบิล
**Priority:** Must · **Pts:** 3 · **Owner:** Dev 2 · **Test:** QA · **Sprint:** S5 · **Dep:** OMX-079
**Story:** As a ผู้ใช้, I want บิลและกลุ่มอยู่ใน backup so that ย้ายเครื่องแล้วไม่หาย
- **AC1** — Given รายการ 3, กลุ่ม 1, บิล 2, When export แล้ว import บนเครื่องว่าง, Then ได้ครบ 3/1/2 ยอดและสถานะจ่ายแล้วตรง
- **AC2** — Given backup เก่า (`schemaVersion` 1) และ `omnitrix-money`, When import, Then ผ่านเหมือนเดิม
- **AC3** — Given ไฟล์ใหม่เป็น `schemaVersion` 2, When build เก่า import, Then แจ้งว่าเวอร์ชันใหม่กว่า ไม่ทิ้งบิลเงียบ ๆ
- **AC4** — Given import ซ้ำ, When merge, Then ไม่เกิดบิลซ้ำ · Given ลบข้อมูลทั้งหมด, Then บิล กลุ่ม ชื่อคน และรูปถูกลบด้วย
- **AC5** — Given รูปบิล, When export, Then ไม่อยู่ในไฟล์ (เพดาน 5 MB) และหน้า export บอกไว้

---

## 8. Resolved Questions (Sprint 1 Grooming)

| # | Question | Decision |
|---|---|---|
| OQ1 | ใครจัดหาสลิปตัวอย่าง | **QA เป็นเจ้าของ** fixtures: synthetic slip images ≥ 5 ต่อธนาคาร/รูปแบบ (commit ใน repo) + golden OCR-text; ทีมบริจาคสลิปจริงที่ปิดข้อมูล ≥ 2/คน และ PO ขอสลิปเงินเดือนจากลูกค้า → calibration set (private, ไม่ commit) |
| OQ2 | Tesseract language data host | **Self-host same origin** — copy จาก npm packages ที่ pin version ตอน build (ไม่ commit binary, ไม่ใช้ CDN) |
| OQ3 | สลิป "ได้รับเงินโอน" | **Keyword rules (OMX-006 AC2) + ผู้ใช้สลับ type บน Review (OMX-012a AC3)**; การ match ชื่อ/บัญชีเจ้าของ = OMX-039 (Could) |
| OQ4 | Chart library | **Hand-rolled SVG**; category = **horizontal bar**, trend = grouped bar |
| — | Money / date representation | Integer satang; `YYYY-MM-DD` ใน Asia/Bangkok (R1, R2) |

---

## 9. Sprint 2 Candidate List (groomed 2026-11-23 — **confirmed at Sprint 2 Planning, v7**)

> *(v8, Day 1 scope change)* หลัง OMX-042 (n = 16): commit **26 → 29** — +053 (2, High), +054 (1), 049 3→5, 050b 2→3, 048 2→3 · 040/045/046 → S3 · 042 Done · cut order ใหม่ 054 → 029 → 043 AC3 · ห้ามตัด bundle และ 053 · stretch B2 ดึงได้เฉพาะเมื่อมี pts Done เกินแผน · planning §9
> *(v7, Sprint 2 Planning)* **ผลการวางแผน:** commit **26 pts** = ranks 1–8, 11–14 ด้านล่าง (ยกเว้น 003a/b และ 041) + OMX-052 (1) · B3 ปิดแล้ว → 028/048/043/029 Ready · 003a/b + 041 (4) = **stretch** เพราะ B2/UQ3 ยังไม่ยืนยัน · DoR 049/050a/050b ✓ ภายใต้สมมติฐาน UQ1 = synthetic · Sprint Goal ปรับเป็น "live แล้ว → ยืนยันบน live ปิด DoD 92 pts (Day 2) + bundle parser deploy Day 3 ให้ผู้ใช้ re-test" · รายละเอียด/งานรายวันใน `sprints/sprint-2/02-sprint-planning.md` · ตารางด้านล่างคงไว้เป็นบันทึก grooming

**Proposed Sprint 2 Goal (v5, unchanged from v4):** ทำให้ MVP_0001 **ใช้งานได้จริงบน GitHub Pages** (ปิด DoD ของงาน 92 pts จาก Sprint 1) และ **อ่านสลิปจริงของ KBank/K PLUS ได้ถูกต้อง** — ผู้รับและหมวดหมู่ถูก 3/3 (ขั้นต่ำ 2/3) บนสลิปของผู้ใช้ (BUG-009/010) พร้อมวัดความแม่นยำบนสลิปจริงและเริ่ม UAT เพื่อปล่อย `v0.1.0`
*(v3 goal เดิม: get MVP_0001 live on GitHub Pages, verify it on real devices and real slips, connect Google Photos for real, and complete UAT with the customer, so that `v0.1.0` can be released.)*

Planning basis (retro AI-3): commit at **measured velocity (~40 pts) minus a UAT/hotfix buffer (~10 pts)** → **commit ≈ 30 pts**. AI-assisted throughput is tracked separately and not used as the baseline.
Status ณ grooming: QA re-run Pass 120 / Fail 2 / Blocked 9 / Not run 1 · **NOT READY for UAT** (B3, BUG-009/010 High open, B2) — `docs/qa/test-summary-report.md` §7

| Rank | ID | Title | Priority | Pts (final, remaining) | Depends on | DoR | Note |
|---|---|---|---|---|---|---|---|
| 1 | OMX-028 | Deploy via GitHub Actions *(carry-over)* | Must | 1 | **B3** (UQ2) | ✗ B3 | Workflow ไม่ต้องแก้; error-message step เป็น task |
| 2 | OMX-048 | Post-deploy verification on Pages (DoD closure) | Must | 2 | 028 | ✗ (028) | 92 pts → Done, tag `v0.1.0-uat` |
| 3 | **OMX-051** *(v5)* | Payee measurement in fixtures & benchmark (enabler) | Must | 2 | — | ✓ | QA owner, เริ่ม Day 1 ขนานได้ |
| 4 | **OMX-049** | Recipient under ↓ on KBank/K PLUS + payee empty state D1 (BUG-009) | Must (High) | 3 | 051, UQ1 | ✗ fixtures | Joint bundle กับ 050a/050b |
| 5 | **OMX-050a** *(v5 split)* | Precedence merchant/biller > phrase + Thai food keywords + D2 (BUG-010a) | Must (High) | 3 | 049 (joint), UQ1 | ✗ fixtures | |
| 6 | **OMX-050b** *(v5 split)* | Fuzzy Lazada/Shopee (BUG-010b) | Must (High) | 2 | 050a | ✗ lists (QA Day 1) | |
| 7 | OMX-042 | Real-slip accuracy measurement | Must | 3 | UQ4 slips | ✗ slips | 3 สลิป FB-011 = Layer C ชุดแรก |
| 8 | OMX-043 | Real-device & assistive-tech verification | Must | 3 | 028 | ✗ B3 | |
| 9 | OMX-003a / 003b | Google Photos real OAuth *(carry-over)* | Must | 2 | **B2** (UQ3) | ✗ B2 | ทดสอบบน localhost:4173 ได้ไม่ต้องรอ B3 |
| 10 | OMX-041 | Google Photos per-item Retry (K1) | Must | 2 | 003b (acceptance) | ✓ | Dev ทำกับ stub ได้ก่อน B2; Designer spec Day 1 |
| 11 | OMX-029 | Performance budget *(carry-over AC1, AC3, AC5)* | Should | 2 | 028 | ✗ B3 | local LCP 755 ms (interim) |
| 12 | OMX-040 | Thai-digit amounts (BUG-007) | Could | 2 | — | ✓ | |
| 13 | OMX-045 | Salary slip date rule (O2) — option A | Could | 1 | — | ✓ | |
| 14 | OMX-046 | Search placeholder at 320px | Could | 1 | — | ✓ | copy พร้อม (Designer) |
| — | OMX-044 | List virtualization | Should | 3 | 029 AC5 fail | conditional | ไม่นับใน commit |
| — | OMX-039 | Received transfers via owner name | Could | 3 | 049, 050b, Designer spec | ✗ | **Deferred → Sprint 3** |
| — | OMX-047 | Manual theme switch | Could | 2 | — | — | **Deferred → Sprint 3** |
| — | *UAT execution, feedback triage, hotfixes* | — | Buffer | ~10 | R5 freeze | — | Not a story. Capacity is reserved |

**Proposed commit (for Planning) = 29 pts:** Must 23 (ranks 1–10) + Should 2 (029) + Could 4 (040, 045, 046) · buffer ~10 · total ≈ 39 ≤ velocity ~40
**B3 risk:** ranks 1, 2, 8, 11 (= 8 pts) ทำไม่ได้จนกว่า Pages เปิด — ถ้า B3 ยังไม่ปิดภายใน Day 2 ให้ทำ 051/049/050a/050b/041/040 ก่อน และ PO ทบทวน Sprint Goal ร่วมกับทีม (charter §8)
**Cut order (if needed, last-in first-out):** 046 → 045 → 040 → 029 → 041. **ห้ามตัด** 049/050a/050b แยกกัน (joint dependency)

---

## 10. Sprint 3 Candidate List (prep v10 → **committed v11, 16 ธ.ค.**)

ข้อเสนอ PO (รอผู้ใช้ยืนยัน): goal = ยืนยันยอดก่อนบันทึก + UI refresh ที่เข้าถึงได้ + หมวดใหม่ + bug Low ด้าน CI แล้วตรวจบน S25 Ultra · velocity S2 = 24 → **commit ≈ 20** + buffer ~4 · commit ที่เสนอ: 060a 2 · 061 2 · 062 2 · 058 4 · 060b 5 · 043 3 · 064 2 · stretch: 063, 029, 046, 040 · รายละเอียด + คำถามผู้ใช้: `sprints/sprint-3/00-grooming-agenda.md`

*(v11, Sprint 3 Planning 16 ธ.ค.)* **Commit 20 pts ตามข้อเสนอ** (ผู้ใช้ยังไม่ตอบ → ใช้สมมติฐาน planning §2) · ลำดับ Dev: 061 + 064 (เริ่มแล้ว) → 060a → 062 → 058 → 060b · stretch 063 → 029 → 046 → 040 · cut order: 060b AC1–AC3 → 058 tint → 062 AC3 → 064 · ห้ามตัด 060a, 043 · S4 candidate: 039, 045, 055, 056, 057 (+ 035 ถ้าผู้ใช้เปิด)

*(v12, 30 ธ.ค. — scope change FB-019)* **Commit 20 → 24:** + OMX-065 (2, In Progress) + OMX-066a (2, spike) — ใช้ buffer hotfix ~4 ที่ไม่ถูกใช้ (ผู้ใช้ยังไม่ re-test) · − OMX-003a/003b/041 ออกจาก stretch → Won't · **S4 candidate #1 = OMX-066b** (5, ขึ้นกับ gate 066a) · รายละเอียด `sprints/sprint-3/02-sprint-planning.md` §9
