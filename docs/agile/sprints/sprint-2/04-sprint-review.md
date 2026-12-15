# Sprint 2 — Sprint Review / Demo

> Date: 2026-12-15 ~23:30 น. (เอกสารเตรียม Review — ส่งผู้ใช้พร้อม Sprint Report; ช่วงรับ feedback คือ session ถัดไป ~21:00 น.) · Facilitator: PO/PM · Attendees: PO/PM, Designer, Dev, QA · ผู้ใช้: รับเอกสาร + live URL
> Demo build: **live** https://jaijimjim.github.io/spendy-project/ = `main` @ **`f2d6983`** (PR #3) · Deploy run `49586718209` ✓ · Post-deploy verification run `49588307837` ✓
> Sprint Report (บังคับ — charter §5.1): [`06-sprint-report.md`](06-sprint-report.md) · Evidence: `docs/qa/test-summary-report.md` §12–§13 · `docs/qa/bug-report.md` · `03-daily-standup.md` · board `docs/agile/board/data.json`

## 1. Sprint Goal: outcome

> Sprint Goal (planning §1 + §9.7): Spendy Money ขึ้น live แล้ว → ยืนยันบน live ให้ 92 pts ของ Sprint 1 เป็น Done + tag `v0.1.0-uat` → แก้การอ่านสลิปจริงของ make by KBank / K PLUS / Krungthai ให้ได้ผู้รับ หมวดหมู่ ยอดเงิน และวันที่ถูกตามเกณฑ์บนสลิปจริง 16 ใบ แล้ว deploy → ตรวจบนอุปกรณ์จริง วัด accuracy สลิปจริง และผ่าน UAT entry ของ `v0.1.0`

| ส่วนของ goal | ผล |
|---|---|
| ยืนยันบน live → Sprint 1 92 pts Done + tag | ✅ post-deploy ✓ (e2e live 87 passed, HAR, Lighthouse LCP 0.76 s a11y 100) → 92 pts Done บน board · tag `v0.1.0-uat` → `f2d6983` (local, รอ push) · ช้ากว่าแผน (Day 2 → 15 ธ.ค.) |
| แก้การอ่านสลิปจริง ตาม gate §9.3 + deploy | ✅ payee 12/16 (≥ 12) · ชื่อผู้โอน 0 · amount 15/16 ยอดผิดเงียบ 0 · date 16/16 · category 9/14 (gate ที่ขยายหลังผู้ใช้ยืนยันหมวด) · deploy 15 ธ.ค. |
| ผู้ใช้ re-test บนเครื่องตัวเอง | ⏳ ยังไม่ได้ทำบน build ใหม่ (FB-011 3 ใบ + FB-017 5 ใบ) |
| วัด accuracy สลิปจริง | ✅ OMX-042 (n = 16) Day 1 |
| ตรวจอุปกรณ์จริง / screen reader | ❌ OMX-043 ไม่ได้เริ่ม → S3 |
| UAT entry | ❌ ยังไม่เข้า — Blocked 7 TC (B2 3 + อุปกรณ์ 4), ผู้ใช้ยังไม่ re-test |

**Verdict (PO): บรรลุบางส่วน** — แกนของ goal (live verification + อ่านสลิปจริงให้ถูก) ผ่านและอยู่บน live แล้ว แต่ส่วน "ตรวจอุปกรณ์จริง + UAT entry" ไม่ผ่าน และ sprint ยืดจาก 5 วันเป็น ~3 สัปดาห์ปฏิทิน (หยุด 23 พ.ย. → 14 ธ.ค. เพราะลิมิตการใช้งาน)

### Key numbers

| Metric | Value |
|---|---|
| Commitment | 29 pts (26 → 29 จาก scope change Day 1) |
| **Done (velocity S2)** | **24 pts (83%)** — 052, 042, 028, 048, 051, 049, 050a, 050b, 053, 054 |
| ยกไป S3 | 5 pts — 043 (3), 029 (2) |
| Sprint 1 → Done (ผ่าน 048) | 92 pts (นับเป็นผล S1) |
| นอก commit | OMX-059 spike (Designer) Done |
| Test cases | 154: Pass 144 · Fail 2 (Low) · Blocked 7 · Not run 1 |
| Automated | Vitest 464/464 · CI E2E 92 passed / 6 skipped · live E2E 87 passed · initial JS 173.1 KB gz |
| สลิปจริง n = 16 | type 16 · amount 15 (ผิดเงียบ 0) · date 16 · time 16 · payee 12 · category 9/14 |
| Bugs | 21 รวม · Critical 0 · High 4 (เปิด 0) · Medium 6 (เปิด 0) · Low 11 (เปิด 9) |

## 2. Demo (บน live — สิ่งที่ผู้ใช้ลองเองได้)

| # | Scene | สิ่งที่เห็น | Stories |
|---|---|---|---|
| 1 | เปิด live URL บนมือถือ | หน้า "Home · Spendy Money" โหลด LCP ~0.76 s (Lighthouse mobile) | 028, 048, 052 |
| 2 | อัปโหลดสลิป make by KBank หลายใบพร้อมกัน | คิว OCR ในเบราว์เซอร์ (รูปไม่ออกจากเครื่อง — HAR ยืนยัน) | 001, 005, 030 |
| 3 | Review: ผู้รับ | ชื่อร้าน/ผู้รับใต้ลูกศร ↓ ถูกดึงมาแล้ว (เดิมว่างทุกใบ) · ถ้าอ่านไม่ได้ แสดงช่องว่างพร้อมคำแนะนำ (D1) | 049 |
| 4 | Review: หมวด | "จ่ายบิล" + ร้านอาหาร → อาหาร (เดิม bills) · Lazada/Shopee แม้ OCR เพี้ยน · Rabbit → เดินทาง · หมวดที่ไม่มั่นใจ = highlight Medium (D2) | 050a, 050b |
| 5 | Review: ยอด + วันที่ | ยอดที่เคยอ่านผิดเป็น 1.00 → ถูก · "w.g." → พ.ย. | 053, 054 |
| 6 | GitHub Actions | `post-deploy.yml` รันเองหลัง deploy ทุกครั้ง (e2e/Lighthouse/HAR บน live) | 048 |

## 3. Story Acceptance (PO) — DoD ทีละข้อ

DoD (charter §4): #1 merge PR + review · #2 CI · #3 QA บน build ที่ deploy · #4 TH/EN · #5 a11y · #6 ไม่มี Critical/High ค้าง · #7 privacy · #8 docs · #9 PO accept

| ID | #1 | #2 | #3 (deployed) | #4–#5 | #6 | #7 | #8 | PO decision |
|---|---|---|---|---|---|---|---|---|
| OMX-028 | ✓ PR #2/#3 | ✓ | ✓ AC1 run `45218667703` · deploy ✓ | n/a | ✓ | ✓ | ✓ README live URL | **Accept → Done** |
| OMX-048 | ✓ PR #2 (`2046e55`) | ✓ | ✓ run `49588307837` บน `f2d6983` | ✓ a11y 100 | ✓ | ✓ HAR foreign 0 | ✓ | **Accept → Done** · AC4: 92 pts → Done, tag local |
| OMX-051 | ✓ PR #3 | ✓ | ✓ (enabler — benchmark ใน CI) | n/a | ✓ | ✓ | ✓ | **Accept → Done** |
| OMX-049 | ✓ PR #3 (`f2d6983`) | ✓ realSlips gate | ✓ deploy + live e2e · ◐ AC8 ผู้ใช้ re-test | ✓ D1 TH/EN + `aria-describedby` | ✓ | ✓ redacted only | ✓ | **Accept → Done พร้อม follow-up** AC8 |
| OMX-050a | ✓ | ✓ 9/14 | ✓ · ◐ AC8 | ✓ D2 | ✓ | ✓ | ✓ | **Accept → Done พร้อม follow-up** (gate ไม่มี margin) |
| OMX-050b | ✓ | ✓ | ✓ | n/a | ✓ | ✓ | ✓ | **Accept → Done** |
| OMX-053 | ✓ | ✓ ผิดเงียบ 0/16 | ✓ · ◐ FB-017 5 ใบยังไม่วัด | n/a | ✓ | ✓ | ✓ | **Accept → Done พร้อมเงื่อนไข** — ถ้า re-test พบยอดผิดเงียบ = bug High ใหม่, hotfix อันดับ 1 S3 |
| OMX-054 | ✓ | ✓ 16/16 | ✓ | n/a | ✓ | ✓ | ✓ | **Accept → Done** |
| OMX-043 | — | — | ❌ ไม่ได้เริ่ม | — | — | — | — | **Not accepted → S3** |
| OMX-029 | — | — | ◐ AC1 ✓ (LCP 0.76 s) · AC3/AC5 ไม่ได้วัด | — | — | — | — | **Not accepted → S3** (2) |
| OMX-059 (spike) | ✗ เอกสารยังไม่เข้า `main` | n/a | n/a | n/a | n/a | ✓ synthetic only | ✓ รายงาน | **Accept เป็น spike** (output = รายงาน + slice) · follow-up: PR เอกสารเข้า `main` |

**เหตุผลที่รับ 049/050a/053 แม้ AC8 (ผู้ใช้ re-test) ยังไม่ได้ทำ:** planning §9.3 กำหนดให้ gate หลักคือ `realSlips.test.ts` (n = 16, รันทุก PR) และ AC8 เป็น signal บนเครื่องจริง (A5: "ไม่ block อัตโนมัติ, PO ตัดสิน") · gate ผ่านทุกตัวบน `main` ที่ deploy แล้ว · แต่ **bug ที่เกี่ยวข้อง (009/010/011/013) ยังไม่ Closed** จนกว่าผล re-test จะมา — ไม่ปิดแทนผู้ใช้

## 4. Known issues สำหรับ UAT pack

- ยอดแตกหลายบรรทัด → ช่องยอดว่าง + flag (BUG-012) · เลขไทยในยอด → ว่าง (BUG-007)
- หมวดของร้านที่ไม่มีคำบอกประเภท → "อื่น ๆ" + highlight ให้แก้ (BUG-017/018)
- Review ยังติ๊กทุกใบไว้ก่อน → ใบที่ parser มั่นใจแต่ผิดอาจบันทึกได้โดยไม่เห็น (OMX-059 P0) → แก้ใน OMX-060a (S3)
- คำ "รายจ่าย" อาจหายที่จอแคบ 320px (BUG-019 → OMX-061)
- Google Photos = "ยังไม่ได้ตั้งค่า" (B2)

## 5. Feedback จากผู้ใช้ (ใน sprint)

| FB | สรุป | ผล |
|---|---|---|
| FB-014/015 | สลิปจริง 16 ใบ + ยืนยันหมวด 8 ใบ (หมวดใหม่ บริจาค/ท่องเที่ยว) | OMX-042 Done · gate 9/14 · OMX-058 (S3) |
| FB-016 | อัปโหลดหลายรูป | Closed — S25 Ultra อัปโหลด 5 รูปได้ |
| FB-017 | live (build เก่า) ยอดผิด 4/5 สลิป make | fix deploy 15 ธ.ค. → รอ re-test |
| FB-018 | ขอ UI refresh (Impeccable) | OMX-059 spike Done → 060a/060b/061/062/063 + 058+ |
| *(ใหม่จาก Review)* | *— รอ session ถัดไป —* | PO บันทึกเป็น FB-019+ |

## 6. Updated Release / UAT Plan

1. ผู้ใช้ re-test 8 สลิปบน live (U1) → QA ปิด BUG-009/010/011/013 หรือเปิด bug ใหม่
2. S3: OMX-060a (ยืนยันยอด) ก่อน UAT — PO เห็นว่า **ไม่ควรเริ่ม UAT ก่อนมี 060a** เพราะยอดผิดแบบเงียบคือความเสี่ยงความเชื่อถืออันดับ 1
3. S3: OMX-043 บน S25 Ultra + TalkBack → ปลด TC Blocked ด้านอุปกรณ์
4. UAT entry ใหม่ (เป้า ปลาย S3): 060a Done · 043 Done · Critical/High เปิด = 0 · B2 ปิดหรือมีการตัดสินใจเป็นลายลักษณ์อักษร
5. Sprint 3 grooming: [`../sprint-3/00-grooming-agenda.md`](../sprint-3/00-grooming-agenda.md)
