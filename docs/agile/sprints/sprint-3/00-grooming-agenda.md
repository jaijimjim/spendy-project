# Sprint 3 — Backlog Grooming Agenda (prep)

> เตรียมโดย PO/PM · 2026-12-15 ~23:30 น. · Grooming: session ถัดไป (~21:00 น.) · Planning เสนอ **พฤ. 17 ธ.ค. 69** (หลังได้คำตอบผู้ใช้)
> **สถานะ: ข้อเสนอ — ยังไม่ commit Sprint 3 จนกว่าผู้ใช้ยืนยัน** (goal, commit, คำถาม §5)
> Inputs: `../sprint-2/06-sprint-report.md`, `../sprint-2/05-retrospective.md`, `01-product-backlog.md` **v10**, `docs/design/omx-059-ui-audit.md` (branch `design/omx-059-audit` `d29c092` §7–§8), `docs/qa/bug-report.md` Summary, board (`S3` = candidate)

## 1. Sprint Goal ที่เสนอ

> **ให้ผู้ใช้บันทึกสลิปหลายใบได้อย่างมั่นใจว่ายอดถูก:** Review ต้องให้ยืนยันยอดก่อนบันทึก (ไม่ติ๊กใบเสี่ยงไว้ก่อน + ภาพสลิปอยู่ติดกับยอดบนมือถือ), UI อ่านง่ายและเข้าถึงได้บนมือถือจริง (token สี/ธีม, BUG-019, ตัวอักษร 200%, icon ใหม่), มีหมวดบริจาค/ท่องเที่ยว และเก็บ bug Low ด้าน CI — แล้วตรวจบน S25 Ultra + TalkBack เพื่อเข้า UAT
>
> *EN:* Let the user save many slips with confidence that every amount is right — confirm-before-save Review with the slip image beside the amount on mobile, an accessible UI refresh (colour tokens/theme, BUG-019, 200% text, new icons), Donation/Travel categories and CI tech-debt bugs — verified on the user's S25 Ultra + TalkBack to reach UAT entry.

**Success measures (เสนอ)**

| # | Measure | Target |
|---|---|---|
| S1 | e2e: 4 สลิปสังเคราะห์ (รวมใบที่อ่าน 13.00 แบบ High) บันทึกไม่ได้จนกว่าจะยืนยันยอด | ผ่าน (060a AC4) |
| S2 | ผู้ใช้ re-test FB-017 5 ใบ + FB-011 3 ใบบน live | ยอดผิดแบบเงียบ **0** · BUG-009/010/011/013 Closed |
| S3 | สลิปจริง n = 16 ไม่ถอย + category รวมหมวดใหม่ | type/amount/date/payee เท่าเดิม · category ≥ 11/16 (r10/r14 ผ่าน OMX-058) |
| S4 | a11y | Lighthouse a11y ≥ 90 บน live (ตอนนี้ 100) · text 200% ไม่มี scroll แนวนอน · placeholder ≥ 4.5:1 ทั้ง 2 ธีม |
| S5 | UAT entry | 043 Done · Critical/High เปิด = 0 · B2 ปิดหรือมีการตัดสินใจ |

## 2. Capacity

| Item | Pts |
|---|---|
| Velocity จริง Sprint 2 (pts ที่ Done จาก commit) | **24** (29 commit, 83%) |
| Velocity Sprint 1 (planning baseline เดิม) | ~40 — AI-assisted, ไม่ใช้เป็น baseline (retro S1 AI-3) |
| รูปแบบงาน | ~5 session กลางคืน (~21:00 น.) · merge/push ต้องให้ผู้ใช้อนุมัติ (approval pack — AI-S2-2) |
| Buffer: hotfix จากผล re-test FB-017 / UAT triage | ~4 |
| **Commit ที่เสนอ** | **≈ 20** (= velocity 24 − buffer 4) |
| Stretch | ≤ 6 — ดึงเมื่อ commit เสร็จก่อน session สุดท้ายเท่านั้น |

## 3. Candidates (เรียงลำดับ)

| Rank | ID | Title | Priority | Pts | Owner | Depends on / DoR | ข้อเสนอ PO |
|---|---|---|---|---|---|---|---|
| 1 | **OMX-060a** | Review: ไม่ pre-select ใบเสี่ยง + ต้องยืนยันยอดก่อนบันทึก (OMX-059 P0 #1, FB-017) | Must · High | 2 | Dev (+ Designer copy) | DQ1 (ยืนยันทุกใบ vs เฉพาะใบเสี่ยง) · AC จาก audit §7 | **Commit** — item แรก |
| 2 | **OMX-061** | BUG-019 + reflow 200% | Should | 2 | Dev | — · AC audit §7 | **Commit** |
| 3 | **OMX-062** | Token สี + placeholder + ธีมในแอป (รวม OMX-047) | Should | 2 | Designer / Dev | DQ2 | **Commit** |
| 4 | **OMX-058** | หมวดบริจาค/ท่องเที่ยว (taxonomy v2) + icon/สีกลุ่ม (+1 จาก audit) | Should | 4 | Dev / Designer | DQ4, DQ5 · copy TH/EN · migration หมวดเดิม | **Commit** |
| 5 | **OMX-060b** | Review ทีละใบบนมือถือ + ภาพสลิปติดกับยอด | Should | 5 | Dev / Designer | 060a · DQ1, DQ6 · mockup `review-card-proposal` | **Commit** (ถ้า DQ1 = "เฉพาะใบเสี่ยง" → PO re-estimate อาจเหลือ 3) |
| 6 | **OMX-043** | อุปกรณ์จริง + screen reader *(carry-over)* | Must | 3 | QA / Designer | U6 นัด session ผู้ใช้ · หลัง 060a/061 deploy | **Commit** |
| 7 | **OMX-064** | Actions Node 24 + e2e `live` guard (BUG-020/021) | Should | 2 | Dev | — | **Commit** |
| | | | | **20** | | | |
| 8 | OMX-063 | Touch target 44 px + โซนนิ้วโป้ง | Could | 1 | Dev | DQ6 · ทำคู่ 060b ได้ | Stretch #1 |
| 9 | OMX-029 | Performance — AC3 OCR time + AC5 1,000 rows *(carry-over, AC1 ✓)* | Should | 2 | QA / Dev | session เดียวกับ 043 | Stretch #2 (ทำใน session 043 ถ้ามีเวลา) |
| 10 | OMX-046 | Search placeholder 320px | Could | 1 | Dev | ทำคู่ 061 ได้ | Stretch #3 |
| 11 | OMX-040 | เลขไทยในยอด (BUG-007) | Could | 2 | Dev | — | Stretch #4 |
| 12 | OMX-056 | Secondary fields: disclaimer, bank id, "เติมเงิน" (BUG-015) | Should | 3 | Dev | — | S4 (หรือ stretch) |
| 13 | OMX-039 | รายรับ/โอนเข้าบัญชีตัวเองด้วยชื่อ/บัญชีใน Settings (BUG-014 r08) | Could | 3 | Dev / Designer | spec Settings | S4 |
| 14 | OMX-057 | สลิปจริงรอบ 2: SCB/Krungthai/เงินเดือน/รายรับ + UAT correction rate | Should | 2 | QA | UQ10 สลิปเพิ่ม | เมื่อได้สลิป (S4 ถ้าไม่มี) |
| 15 | OMX-055 | Spike: re-OCR ยอดที่แตกบรรทัด (BUG-012) | Could | 2 | Dev | — | S4 |
| 16 | OMX-045 | Salary slip date rule (option A) | Could | 1 | Dev | — | S4 |
| 17 | OMX-035? | จำหมวดจากการแก้ของผู้ใช้ (BUG-017/018) — ปัจจุบัน **Won't** | Won't → ? | ไม่ได้ estimate | Dev / Designer | ต้องเปลี่ยน priority (Q9) + spec | Groom เพื่อ S4 — ไม่ commit S3 |
| — | OMX-003a/b, 041 | Google Photos จริง | Must | 4 | Dev | **B2 (U4)** | Stretch เฉพาะเมื่อ B2 ปิด + มี pts Done เกินแผน |

**Commit ที่เสนอ 20 pts:** Must 5 (060a 2 + 043 3) · Should 15 (061 2 + 062 2 + 058 4 + 060b 5 + 064 2) · Could 0
**Bug ที่ปิดได้ถ้าทำตามนี้:** BUG-019 (061) · BUG-020/021 (064) · BUG-009/010/011/013 (re-test) · ลดความเสี่ยง BUG-011-type ด้วย 060a
**Cut order (LIFO):** 064 → 060b (ลดเหลือ AC1–AC3) → 058 icon/สี (+1) → 062 AC3 ธีม · **ห้ามตัด** 060a และ 043
**ลำดับงาน (เสนอ):** re-test ผู้ใช้ (session 1) → 060a → 061 → 062 → 058 → 060b → deploy → 043 + 029 บน S25 Ultra (session 4–5) → 064 แทรกเมื่อรอ review

## 4. หัวข้อ grooming

1. DoR ของ 060a/060b/061/062/063: AC จาก audit §7 → เขียนเป็น Given/When/Then ใน backlog (Designer + QA) · copy TH/EN ใน `design/copy-deck.json`
2. 060b estimate ใหม่หลัง DQ1 (ทุกใบ = 5 · เฉพาะใบเสี่ยง = อาจ 3)
3. 058: migration ของรายการเดิมที่เป็น "อื่น ๆ" (ไม่ย้ายอัตโนมัติ) · keyword บริจาค/ท่องเที่ยวต้องเป็น rule ทั่วไป (anti-overfit แบบ 050a AC10c)
4. 043: device list (S25 Ultra + TalkBack แน่นอน · iPhone/VoiceOver?) · ถ้าไม่มี iPhone → AC1/AC2 ส่วน iOS เป็น known gap ที่ผู้ใช้ยอมรับ
5. Merge เอกสาร OMX-059 เข้า `main` (AI-S2-7)
6. OMX-035 (Won't): เปิดใหม่ไหม — เป็นทางเดียวที่แก้ BUG-017/018 โดยไม่ overfit ชื่อร้าน

## 5. คำถามถึงผู้ใช้ (ต้องได้ก่อน Planning)

| # | คำถาม | ใช้กับ |
|---|---|---|
| **DQ1** | ยอมกด "ยอดตรง" 1 ครั้งต่อสลิปไหม (20 สลิป = 20 ครั้ง) — หรืออยากให้ถามเฉพาะใบที่ระบบไม่มั่นใจ (เร็วกว่า แต่ใบที่อ่านผิดแบบมั่นใจจะหลุดได้ เหมือน 180 → 13) | 060a, 060b |
| **DQ2** | ตอนบันทึกสลิปส่วนใหญ่อยู่ในร่มหรือกลางแจ้ง · ตั้งโทรศัพท์เป็นโหมดมืดตลอดไหม · อยากได้ปุ่มเลือกธีมในแอปไหม | 062 |
| **DQ3** | ตั้งขนาดตัวอักษรของ Samsung ใหญ่กว่าปกติไหม (จะทดสอบที่ขนาดนั้น) | 061, 043 |
| **DQ4** | icon อาหาร = ชามก๋วยเตี๋ยว, โอนเงิน = รูปคน สื่อกว่าเดิมไหม · บริจาค = มือ+หัวใจ, ท่องเที่ยว = กระเป๋าเดินทาง โอเคไหม | 058 |
| **DQ5** | อยากให้หมวดมีสี (6 กลุ่ม) หรือเทาเรียบแบบตอนนี้ | 058, 062 |
| **DQ6** | ตรวจสลิปด้วยมือเดียว (มือไหน) หรือสองมือ | 060b, 063 |
| Q7 | Re-test FB-017 5 ใบ + FB-011 3 ใบบน live (ตัวเลขทีละใบ ไม่ต้องส่งรูป) | ปิด BUG-009/010/011/013 |
| Q8 | **ลบ branch `ci/omx-028-failing-proof`** ได้เลยไหม · อนุมัติ push commit ปิด Sprint 2 + tag `v0.1.0-uat` | repo hygiene, 048 AC4 |
| Q9 | **Google Client ID (UQ3):** ตั้ง `VITE_GOOGLE_CLIENT_ID` + Photos Picker API + test users ได้ไหม — หรือยืนยันว่า UAT ใช้ "Not configured" | B2, 003a/b/041 |
| Q10 | เปิด OMX-035 (จำหมวดจากการแก้ของคุณ) เป็นงาน S4 ไหม | BUG-017/018 |
| Q11 | ว่าง session ~21:00 น. วันไหนสำหรับทดสอบบน S25 Ultra + TalkBack · มี iPhone ให้ทดสอบไหม | 043, 029 |
| Q12 | (UQ10) มีสลิป SCB EASY / Krungthai / เงินเดือน / รายรับ เพิ่มไหม | 057 |
| Q13 | ยืนยัน Sprint Goal + commit ~20 pts ข้างบน | Planning |
