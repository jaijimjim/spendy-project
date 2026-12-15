# Sprint 2 — Retrospective

> Date: 2026-12-15 ~23:30 น. (หลัง Review) · Timebox: 30 นาที · Facilitator: PO/PM · Attendees: PO/PM, Designer, Dev, QA
> Format: **4Ls** (Liked · Learned · Lacked · Longed for) → Start / Stop / Continue → action items (priority ≤ 3, มีเจ้าของ) · blameless (charter §6) · สรุปจาก `03-daily-standup.md`, `02-sprint-planning.md` §9–§10, `docs/qa/test-summary-report.md` §8–§13, `docs/design/omx-059-ui-audit.md` (branch `design/omx-059-audit`)
> Sprint 3 จะเปลี่ยน format เป็น **Sailboat** (ตาม retro-of-retro ของ Sprint 1)

## 1. Sprint in Numbers (context)

- Commit **29 pts** (26 → 29 จาก scope change Day 1) · **Done 24 (83%)** · ยกไป 5 (043, 029 — ไม่ได้เริ่ม) · Sprint 1 92 pts → Done ผ่าน OMX-048
- ปฏิทิน: Day 1 = 23 พ.ย. → **หยุด 21 วัน** (ลิมิตการใช้งาน agent) → resume 14 ธ.ค. → ปิด 15 ธ.ค. · ทำงานจริง ≈ 3 session (ช่วงกลางคืน ~21:00 น. ตามที่ผู้ใช้ขอ)
- สลิปจริง n = 16: payee 0 → 12 · ยอดผิดแบบเงียบ 2 → 0 · date 13 → 16 · category ใบชัด 0/9 → 9/14 (หมวดที่ผู้ใช้ยืนยัน)
- Bugs ใหม่ 11 ตัว (BUG-011…021) — High 1 (011) · ไม่มี Critical/High เปิด ณ ปิด sprint · TC 154: Pass 144
- PR: #1 (failing-gate proof, ปิดไม่ merge) · #2 merge `2046e55` · #3 merge `f2d6983` — **ทุก merge รอผู้ใช้อนุมัติ** (sandbox/proxy)

## 2. 4Ls by Role

### PO/PM

| Liked | Learned | Lacked | Longed for |
|---|---|---|---|
| Scope change Day 1 ทำตาม charter §8 ภายในวันเดียว: เพิ่ม High (053) + ตัด Could 4 pts → commit ยังอยู่ใต้ commit line ~30 | **Sprint ที่ยืด 3 สัปดาห์ทำให้ feedback ของผู้ใช้มาจาก build เก่า** (FB-017 ยอดผิด 4/5 บน live ขณะที่ fix รออยู่บน branch) — ต้นทุนของการรอ deploy คือความเชื่อถือ ไม่ใช่แค่เวลา | แผนรองรับการหยุดยาว: ไม่มีกติกาว่าหยุดกี่วันแล้วต้อง re-plan · B2 (Client ID) ค้างทั้ง sprint และ AI-6 ของ S1 ไม่ได้ปิด | Approval รวบเดียวจากผู้ใช้ (merge/push/ลบ branch) แทนการขอทีละเรื่อง |
| Gate เป็นตัวเลขบนสลิปจริง (§9.3) ทำให้ accept ได้โดยไม่ต้องเถียงความรู้สึก | Gate ที่ผ่าน "พอดี" (category 9/14) คือสัญญาณว่าต้องมี safety net ที่ UX ไม่ใช่ parser อย่างเดียว | ผลจากเครื่องผู้ใช้ (AC8) ก่อนปิด sprint | — |

### Designer

| Liked | Learned | Lacked | Longed for |
|---|---|---|---|
| OMX-059 audit วัดได้จริง (contrast 82 คู่, CVD, glare) ไม่ใช่ความเห็น · mockup ใช้ token จริง | ปัญหาอันดับ 1 ของ UI ไม่ใช่สี แต่เป็น **flow** — Review ติ๊กทุกใบไว้ก่อน จึงบันทึกยอดผิดได้ใน 1 tap | Design QA ต่อ story ทำผ่าน QA ad-hoc (320px) — BUG-019 เกิดจาก fix BUG-016 และหลุดมาถึง audit | ทดสอบบน S25 Ultra จริง (ตอนนี้ emulate 390×844 + text 200% จำลอง) |
| D1/D2 (payee ว่าง, category Medium) มี `aria-describedby` ตั้งแต่ spec | Skill ภายนอก (Impeccable) ใช้เป็น checklist ได้ แต่ไม่ควรรัน binary ที่เขียนนอก repo | เอกสาร audit ยังไม่เข้า `main` (branch local) | คำตอบผู้ใช้ 6 ข้อก่อนออกแบบ 060b |

### Dev

| Liked | Learned | Lacked | Longed for |
|---|---|---|---|
| Ratchet `BASELINE` ใน `realSlips.test.ts` — ทุก PR ต้องยกตัวเลข, ถอยไม่ได้ | Rule ทั่วไป (memo "ค่า…", คำบริการ) ดีกว่า overfit ชื่อร้าน — ผ่าน anti-overfit ของ AC10c | **สิทธิ์ merge/push เอง** — sandbox/proxy ทำให้ทุก merge ต้องรอผู้ใช้ และงานค้างเป็น local commit "ยังไม่ push" ระหว่างหยุด | Layer B template พร้อมตั้งแต่ก่อนส่ง QA (QA §11 ตีกลับเพราะขาด b19/d25/b20/b21) |
| `post-deploy.yml` ย้ายงานที่ sandbox ทำไม่ได้ (เข้า github.io) ไปที่ runner — ใช้ซ้ำได้ทุก deploy | Fix UI เล็ก ๆ (BUG-016) มีผลข้างเคียง (BUG-019) → ต้องมี test ที่ 320/360/375 + ยอด 7 หลัก | Actions Node 20 deprecated (BUG-020) ยังไม่ได้เก็บ | — |

### QA

| Liked | Learned | Lacked | Longed for |
|---|---|---|---|
| **Real-slip fixtures** แบบ redacted + ตรวจ "redaction is neutral" กับ OCR ดิบ local → วัดซ้ำใน CI ได้โดยไม่มีข้อมูลส่วนตัวใน repo (denylist 0 match) | สลิปจริง 16 ใบเจอปัญหาที่ synthetic 27 ใบไม่เจอเลย (payee 0/16 ขณะที่ synthetic 100%) | อุปกรณ์จริง + screen reader (OMX-043) — TC Blocked 7 | ผู้ใช้ re-test เป็นตัวเลขภายใน 1 session หลัง deploy |
| Post-deploy ให้หลักฐานถาวร (run id) แทน screenshot | ตัวเลข Dev = QA redacted = QA raw ทุก field → เชื่อ CI gate ได้ | รูป FB-017 (UQ11) ไม่มา → วัด 5 ใบนั้นไม่ได้ก่อน deploy | — |

## 3. หัวข้อเฉพาะ Sprint 2

| หัวข้อ | เกิดอะไรขึ้น | บทเรียน |
|---|---|---|
| **Sprint ยืดเพราะลิมิตการใช้งาน** | หยุด 21 วันหลัง Day 1 · cadence รายสัปดาห์หาย · build บน live เก่ากว่า fix 3 สัปดาห์ | วางแผนเป็นจำนวน session ไม่ใช่วัน · checkpoint push ทุก session · resume แล้ว re-plan ทันที (ทำแล้วใน planning §10) |
| **ทำงานกลางคืน (~21:00 น.)** | ผู้ใช้ขอให้ทีมทำงานช่วงกลางคืน · คำถาม/อนุมัติถึงผู้ใช้จึงมีรอบเดียวต่อวัน | รวมคำถาม + approval ไว้ต้น session (approval pack) · งานที่ต้องใช้ผู้ใช้ (re-test, อุปกรณ์จริง) นัดเป็น slot ชัดเจน |
| **ข้อจำกัด sandbox/proxy** | เข้า `github.io` ไม่ได้ · artifact download ถูกบล็อก · merge ต้องให้ผู้ใช้อนุมัติ | ย้าย verification ไป Actions (ได้ผลดี) · อ่าน log ด้วย `gh run view --log` · ขออนุมัติ merge แบบมีลิงก์ CI ครบในข้อความเดียว |
| **Real-slip fixtures** | ผู้ใช้ส่ง 16 ใบ Day 1 → baseline + gate + ratchet ใน CI · รูปจริง/OCR ดิบ git-ignored | ใช้เป็นแม่แบบของ OMX-057 (SCB/เงินเดือน/รายรับ) · ทุกชุดใหม่ต้องผ่าน denylist ก่อน commit |
| **Board rule (§6.1)** | ผู้ใช้ตั้งกฎ 23 พ.ย. · ปิด sprint พบ data.json ค้างไม่ commit (แก้ใน commit นี้) | อัปเดต board ใน commit เดียวกับงาน · PO ตรวจ board vs เอกสารตอนปิด sprint |

## 4. Start / Stop / Continue (team consolidated)

| Start | Stop | Continue |
|---|---|---|
| Approval pack ต้น session (merge/push/ลบ branch/คำถาม) | ปล่อยให้ fix ที่ผ่าน QA ค้างบน branch นานกว่า 1 session โดยไม่ขอ merge | Gate ตัวเลขบนสลิปจริง + ratchet ใน CI |
| Safety net ที่ UX (ยืนยันยอด — OMX-060a) คู่กับ parser | ปล่อย blocker ภายนอก (B2) ค้างข้าม sprint โดยไม่มีการตัดสินใจเป็นลายลักษณ์อักษร | `post-deploy.yml` หลังทุก deploy |
| Test 320/360/375 + ยอด 7 หลัก + text 200% สำหรับ UI fix | ส่ง QA ก่อน Layer B template/fixture ครบ | Redacted fixture + local-only raw (privacy) |
| นับ sprint เป็น session (~5 session/สัปดาห์) | — | Change coordination (§8) เมื่อ scope เปลี่ยน |

## 5. ทบทวน action items ของ Sprint 1

| # | Action | ผล |
|---|---|---|
| AI-1 ⭐ | ปิด B1 + DoR #7 environment access | ✅ B1/B3 ปิด, repo public, deploy เขียว, DoR #7 มีแล้ว |
| AI-2 ⭐ | Fixture-first | ◐ สลิปจริง redacted มาก่อน parser ✓ แต่ Layer B template ใหม่มาหลัง Dev (QA §11 → TC-175/176 Fail ชั่วคราว) |
| AI-3 ⭐ | Commit ≤ velocity + buffer | ✅ commit 29 ≤ ~30 · Done 24 (83%) |
| AI-4 | Checkpoint ทุกครึ่งวัน | ◐ commit local ทุก ticket แต่ไม่ได้ push ก่อนหยุดยาว (ไม่มีงานหาย) |
| AI-5 | Design QA ต่อ story | ◐ D1/D2 ตรวจผ่าน QA ad-hoc · BUG-019 หลุดถึง audit |
| AI-6 | ปิด B2 หรือบันทึกการตัดสินใจ | ❌ ยังเปิด → AI-S2-5 |
| AI-7 | สลิปจริง ≥ 11 | ✅ 16 ใบ |
| AI-8 | เอกสาร environment quirks | ✅ `PW_CHROMIUM_PATH`/proxy อยู่ใน README (ไม่ใช่ CONTRIBUTING) |

## 6. Action Items for Sprint 3

| # | Action | Owner | Due | Success measure |
|---|---|---|---|---|
| **AI-S2-1** ⭐ | **Plan by session:** Sprint 3 = 5 session กลางคืน · จบทุก session ด้วย commit + push (เมื่อได้อนุมัติ) + HANDOFF 3 บรรทัด · ถ้าหยุด > 2 วัน → PO re-plan (cut ตาม cut order) ใน session แรกที่กลับมา | **PO** | S3 Planning | ปิด S3 ภายใน ≤ 7 session หรือมีบันทึก re-plan |
| **AI-S2-2** ⭐ | **Approval pack:** ต้นทุก session PO ส่งรายการ "ต้องอนุมัติ" (PR + CI link + ผลกระทบ, push, ลบ branch) ในข้อความเดียว | **PO + Dev** | ทุก session S3 | ไม่มี PR ที่ QA OK รอ merge เกิน 1 session |
| **AI-S2-3** ⭐ | **Real-slip first + user re-test slot:** story ที่แตะ parser/Review มี gate สลิปจริง (redacted) และนัดผู้ใช้ re-test ภายใน 1 session หลัง deploy · OMX-060a เป็น item แรกของ S3 | **QA** (+ PO นัดผู้ใช้) | S3 Day 1 | ผล re-test (ตัวเลข) ของทุก deploy ที่แตะ parser |
| AI-S2-4 | Board: อัปเดตใน commit เดียวกับงาน · PO ตรวจ board vs docs ตอนปิด sprint | ทุก role / PO | ต่อเนื่อง | ไม่มี data.json ค้างตอนปิด sprint |
| AI-S2-5 | ปิด B2 หรือบันทึก "UAT = Not configured" | **PO** | S3 Planning | การตัดสินใจอยู่ใน feedback-log |
| AI-S2-6 | UI fix ต้องมี e2e ที่ 320/360/375 + ยอด 7 หลัก + text 200% · Designer ตรวจก่อนส่ง QA | **Dev + Designer** | ทุก UI story S3 | ไม่มี regression แบบ BUG-019 |
| AI-S2-7 | เอกสาร OMX-059 เข้า `main` ผ่าน PR (ตรวจว่าภาพเป็น synthetic) | **Designer** | S3 Day 1 | `docs/design/omx-059-ui-audit.md` บน `main` |

⭐ = top 3 · ทบทวนทุก stand-up ของ Sprint 3

## 7. Retro of the Retro

- 4Ls + หัวข้อเฉพาะ (§3) ช่วยให้บทเรียนเรื่องสภาพแวดล้อม (ลิมิต, กลางคืน, sandbox) ไม่ปนกับเรื่องคุณภาพงาน
- Sprint 3 ใช้ **Sailboat** (ลม = สิ่งที่ช่วย, สมอ = สิ่งที่ถ่วง, หิน = ความเสี่ยง, เกาะ = เป้า UAT)
