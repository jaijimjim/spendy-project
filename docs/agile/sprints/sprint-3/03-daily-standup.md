# Sprint 3 — Daily Stand-up

## Day 1 — Dev
*(16 ธ.ค. 69 · branch `feat/s3-dev-061-064` · ยังไม่ push)*

- **เมื่อวาน:** — (Sprint 2 ปิดแล้ว)
- **วันนี้ (เสร็จ):**
  - **OMX-064** `4341ee2` — actions ทุกตัวรัน Node 24 + pin SHA เต็ม (checkout v7.0.1, setup-node v7.2.0, upload-artifact v7.0.2, download-artifact v8.0.2, configure-pages v6.0.0, upload-pages-artifact v5.0.0, deploy-pages v5.0.1, gitleaks-action v3.0.0; SHA ตรวจด้วย `git ls-remote`) · `npm run actions:check` ใน CI · project `live` มีเฉพาะเมื่อตั้ง `E2E_BASE_URL` (BUG-021)
  - **OMX-061** `0b59c68` — BUG-019: คำ "รายจ่าย/รายรับ" ขึ้นบรรทัดใต้ยอด · text 200% ที่ 390 px ไม่ล้นจอทุกหน้า · แถวรายการ wrap 2 บรรทัด · toast อยู่เหนือ action footer · e2e ใหม่ `reflow.spec.ts` (20 เคส)
  - `npm run ci` ✓ · `npx playwright test` ในเครื่อง 114 passed / 26 skipped
- **อุปสรรค:** ยืนยัน "ไม่มี annotation Node 20" (064 AC1) ได้จาก CI run จริงหลัง push เท่านั้น
