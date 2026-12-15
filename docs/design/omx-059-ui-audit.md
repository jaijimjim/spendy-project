# OMX-059 — UI/UX audit: สี · icon · การเข้าถึง · ผู้ใช้จริง (input สำหรับ Sprint 3)

> **ประเภท:** analysis spike (ไม่แก้โค้ดแอป) · **Designer** · 15 ธ.ค. 2569 · branch `design/omx-059-audit` @ `f4a1441`
> **ขอบเขต:** build ปัจจุบัน (ก่อน merge PR #3) · ข้อมูลสังเคราะห์ทั้งหมด (fake OCR + ภาพสลิปที่ render ขึ้นเอง, ชื่อร้าน/ชื่อคนสมมุติ) — **ไม่ใช้สลิปจริง**
> **หลักฐาน:** screenshot ใน [`audit-s3/`](audit-s3/) · สคริปต์คำนวณสี/CVD อยู่นอก repo (ดูภาคผนวก B) · mockup [`audit-s3/review-card-proposal.html`](audit-s3/review-card-proposal.html)

## 1. สรุป 5 บรรทัด

1. **ความเสี่ยงอันดับ 1 ไม่ใช่สี แต่คือ "ยอดผิดแบบเงียบ"**: Review ติ๊กเลือกทุกใบไว้ก่อน (`queueStore.ts:194`) และปุ่ม "บันทึกที่เลือก (4)" กดได้ทันที แม้ใบที่ OCR อ่าน 180.00 เป็น **13.00 แบบ High (ไม่มี badge)** หรือใบ **1,200,000.00 (Low)** — ผู้ใช้จริงเจอยอดผิด 4/5 ใบบน live มาแล้ว
2. **ระบบสีผ่าน WCAG AA เกือบทั้งหมด** (คำนวณ 80+ คู่) — ที่ตกคือ placeholder ใน dark (**3.74:1**, ใช้สี default ของ browser), `text-subtle` บน `bg` (**4.49:1**) และใต้แสงแดด (จำลอง veiling glare) **dark mode เสียคอนทราสต์มากกว่า light** (muted 2.37 vs 3.30)
3. **สถานะไม่ได้พึ่งสีอย่างเดียวแล้ว** (เครื่องหมาย +/−, ลูกศร, ข้อความ, ลาย hatch) — ผ่านการจำลอง protan/deutan/tritan; แต่ **12 หมวดแยกด้วยสีไม่ได้จริง** ภายใต้ CVD (พิสูจน์ด้วยการค้นหา: ดีที่สุด ΔE 7.7) → ให้ icon + ชื่อเป็นตัวตนของหมวด และใช้สีแค่ **6 กลุ่ม** ช่วยกวาดตา
4. **Icon**: ใช้ lucide-react (ISC) อยู่แล้ว ถูกทางแล้ว — แต่ `UtensilsCrossed` ดูเหมือนป้าย "ห้ามกิน", `Send` (เครื่องบินกระดาษ) ไม่สื่อ "โอนเงิน" สำหรับคนไทย, ต้องเพิ่มบริจาค/ท่องเที่ยว (OMX-058) — เปลี่ยน 4 ตัว, bundle ±1 KB gz
5. **S3 แนะนำ 6 slice (~13 pt)**: ยืนยันยอดทีละใบ (M) · ไม่ pre-select ใบเสี่ยง (S) · BUG-019 + reflow 200% (S) · token สี/placeholder/ธีมในแอป (S) · icon + สีกลุ่มหมวดใน OMX-058 (S) · touch target/มือเดียว (S)

## 2. ตารางปัญหา (เรียงตาม impact)

Severity ใช้สเกล Impeccable audit: **P0** ขวางงาน/ทำให้ข้อมูลผิด · **P1** ยากมากหรือผิด WCAG AA · **P2** รำคาญ มีทางเลี่ยง · **P3** ขัดเกลา

| #   | Sev    | ปัญหา                                                                                                                                                                                                                                     | หลักฐาน                                                                                                                                                                                              | Guideline                                                                                                       | ข้อเสนอ                                                                                                                                                                       | Effort |
| --- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 1   | **P0** | **ยอดผิดบันทึกได้โดยไม่เห็น**: ทุกใบถูกเลือกไว้ (ยกเว้นซ้ำ) → "บันทึกที่เลือก (N)" กดได้เลย แม้ใบ Low/ยอดผิดปกติ; ใบที่ OCR ผิดแต่ parser มั่นใจ (13.00 จากสลิป 180.00) **ไม่มีสัญญาณใด ๆ**                                             | `08-review-amountwarn-full-390-light-th.png` (ใบ 1,200,000.00 ติ๊กอยู่), `04-review-full-390-light-th.png` (ใบ 13.00 ไม่มี badge) · `queueStore.ts:194` · `ReviewPage.tsx:86-88` · FB-017 (live 4/5) | WCAG 3.3.4 Error Prevention (financial) · Impeccable harden "errors name problem and recovery"                  | ยืนยันยอด**ทุกใบ** 1 tap ("ยอดตรง") โดยวางภาพยอดในสลิปไว้ติดกับยอดที่อ่านได้ (§5) · ใบ Low/unusual/noAmount **ไม่ pre-select**                                              | M      |
| 2   | **P0** | **เทียบยอดกับสลิปบนมือถือทำไม่ได้จริง**: thumbnail 56×72 px อ่านตัวเลขไม่ออก; ภาพข้างฟอร์มมีเฉพาะ ≥1024px (`sideImage`); ต้องเปิด modal แล้วปิดสลับไปมา                                                                                  | `review.module.css:46-50`, `:127-136` · `ReviewCard.tsx:144-154`                                                                                                                                     | Impeccable "real usage scene leads" (Operate) · NN/g recognition > recall                                       | บนมือถือแสดงภาพสลิป fit-width ใน card ที่กำลังตรวจ (หรือ crop บรรทัดยอดจาก bbox ของ Tesseract) ติดกับช่องยอด                                                                  | M      |
| 3   | P1     | ข้อความเตือนยอดกว้างเกินไป: "ตรวจสอบช่องนี้" ไม่บอกว่าผิดอะไร/ต้องทำอะไร; badge "ไม่แน่ใจ" กับ "ควรตรวจ" ต่างกันแค่คำ                                                                                                                     | `08-review-amountwarn-full-390-light-th.png` · `ReviewCard.tsx:101-112` · copy-deck `review.checkField`                                                                                              | web-design-guidelines "Error messages include fix/next step" · Impeccable clarify                               | "ยอด 1.00 บาท อาจอ่านผิด — ดูยอดในสลิปแล้วแก้ถ้าไม่ตรง" (ใส่ค่าจริงในข้อความ)                                                                                                | S      |
| 4   | P1     | **BUG-019**: คำว่า "รายจ่าย" ถูกบีบเหลือ 0px ที่ 320px และที่ 390px เมื่อยอด 7 หลัก (เหลือ "ร")                                                                                                                                           | `04-review-320-light-th.png`, `08-review-amountwarn-full-390-light-th.png` (ใบ 1,200,000.00) · `review.module.css:69-80`                                                                             | WCAG 1.4.10 Reflow · web-design-guidelines "Flex children need min-w-0 / handle long content"                   | `.amount { flex-wrap: wrap }` + `.typeWord { flex: none }` — ให้คำประเภทขึ้นบรรทัดใหม่แทนการหาย                                                                              | S      |
| 5   | P1     | **Text 200% (Android "ขนาดตัวอักษร" ใหญ่)**: แถวรายการเหลือ "G." / "อ.." ; หน้าเพิ่มสลิปเลื่อนแนวนอน; toast บังปุ่มหลัก                                                                                                                  | `07-text200-transactions-390-light-th.png`, `07-text200-add-toast-over-cta-390-light-th.png` · `ui.module.css:20` (`.btn` nowrap) · `blocks.module.css:37,107,115`                                   | WCAG 1.4.4 Resize Text · 1.4.10 Reflow                                                                          | TransactionRow ซ้อนเป็น 2 แถวเมื่อแคบ (container query) · ปุ่ม `white-space: normal` · toast เลื่อนขึ้นเหนือ footer/FAB                                                       | S      |
| 6   | P1     | Placeholder ใช้สี default ของ browser `#757575` → **3.74:1 ใน dark** (light 4.61)                                                                                                                                                         | probe DOM `#/transactions/new` + Review (dark) · ไม่มี `::placeholder` ใน `src/**/*.css`                                                                                                             | WCAG 1.4.3 (best practice สำหรับ placeholder) · Impeccable craft-floor "placeholder ≥4.5:1"                     | `::placeholder { color: var(--omx-color-text-subtle) }` + ปรับ token (§4.1)                                                                                                  | S      |
| 7   | P1     | กลางแจ้ง (จำลอง glare 25%): dark mode ข้อความรอง **2.37:1**, ขอบช่องกรอก **1.65:1**, ปุ่มหลัก 2.50 — light ดีกว่าทุกคู่; แอปไม่มีตัวเลือกธีมในแอป (ตามระบบอย่างเดียว)                                                                    | `09-glare-sim-review-390-th.png` · ภาคผนวก A.2                                                                                                                                                       | Impeccable "Light or dark picked by … physical use scene" · WCAG 1.4.11                                         | เพิ่ม Settings → ธีม (อัตโนมัติ/สว่าง/มืด) ใช้ `data-theme` ที่ tokens รองรับอยู่แล้ว · ยก dark `text-muted`/`border-strong` (§4.1)                                            | S      |
| 8   | P2     | Icon หมวดสื่อผิด: `UtensilsCrossed` (ช้อนส้อมไขว้ = ป้ายห้าม/ปิด), `Send` (ส่งข้อความ ≠ โอนเงิน), `Shapes` (อื่น ๆ ไม่สื่อ); ยังไม่มี icon บริจาค/ท่องเที่ยว                                                                              | `02-home-data-320-light-th.png` · `CategoryIcon.tsx:22-35`                                                                                                                                           | Impeccable "icons from one library, one stroke" (ผ่าน) · ความหมายตามวัฒนธรรมผู้ใช้                              | mapping ใหม่ §4.4                                                                                                                                                             | S      |
| 9   | P2     | Touch target ต่ำกว่า token 44 px ของโปรเจกต์: segmented รายจ่าย/รายรับ 40, ปุ่ม "ทิ้ง" 40, `<summary>` OCR 40, input 42 (ผ่าน WCAG 2.5.8 ≥24 แต่ไม่ผ่าน OMX-027 AC8)                                                                     | probe DOM (ภาคผนวก A.3) · `ui.module.css:61,244`                                                                                                                                                     | WCAG 2.5.8 (AA ผ่าน) / 2.5.5 (AAA 44) · tokens `--omx-touch-min`                                                | `min-height: var(--omx-touch-min)` สำหรับ segment/sm/summary                                                                                                                  | S      |
| 10  | P2     | ใช้มือเดียวบน S25 Ultra (6.9"): checkbox มุมซ้ายบน + ปุ่มยุบ/ขยายมุมขวาบนของทุก card อยู่โซนนิ้วโป้งเอื้อมยาก; ต้องเลื่อนผ่านฟอร์ม 7 ช่องต่อใบ                                                                                            | `04-review-full-390-light-th.png` · `ReviewCard.tsx:136-213`                                                                                                                                         | Hoober thumb zone · Impeccable Operate                                                                          | flow ทีละใบ + ปุ่มยืนยันใน footer (§5)                                                                                                                                         | M      |
| 11  | P2     | วันที่/เวลาเป็น native input แสดง `11/13/2026` + `09:41 AM` (ตาม locale ของ browser) ซ้อนกับชิป "13 พ.ย. 2569" — สองรูปแบบในช่องเดียว, 12 ชม. ไม่ใช่แบบไทย                                                                                | `08-review-amountwarn-full-390-light-th.png` · `FormControls.tsx:204`                                                                                                                                | web-design-guidelines "Dates: Intl.DateTimeFormat"                                                              | แสดงค่าเป็น `Intl` (th-TH-u-ca-buddhist, 24 ชม.) บนปุ่ม แล้วเปิด picker เมื่อแตะ                                                                                              | M      |
| 12  | P2     | Side-stripe border สีแดงบน card ไม่ครบ (`border-left: 4px`) — Impeccable ban; สื่อสถานะด้วยแถบสีด้านเดียว                                                                                                                                 | `review.module.css:9-15`                                                                                                                                                                             | Impeccable `skill-ban-side-stripe-borders`                                                                      | กรอบเต็ม 2px + icon/ข้อความสถานะ (ดู mockup)                                                                                                                                   | S      |
| 13  | P2     | ชื่อไฟล์ในคิวไม่มีความหมายบนมือถือจริง (Samsung ตั้งชื่อ `Screenshot_2026…`) และ thumbnail เล็ก — แยกสลิปไม่ออกระหว่างอ่าน                                                                                                                | `03-add-queue-390-light-th.png`                                                                                                                                                                      | Impeccable Operate "real usage scene"                                                                           | แสดง "สลิป 1/4" + thumbnail ใหญ่ขึ้น; ซ่อนชื่อไฟล์ไว้ใน title                                                                                                                 | S      |
| 14  | P3     | Focus ring เป็น `box-shadow` + `outline: none` → หายใน forced-colors (Windows High Contrast)                                                                                                                                              | `tokens.css:263`, `ui.module.css:166`, `shell.module.css:31,217`                                                                                                                                     | web-design-guidelines "Never outline:none without replacement" · WCAG 2.4.7                                     | เพิ่ม `outline: 2px solid transparent` (จะแสดงใน forced-colors)                                                                                                               | S      |
| 15  | P3     | React: ทุก keystroke ใน Review re-render ทุก card (ไม่มี `memo`, `ReviewPage` subscribe `items` ทั้งก้อน) · `isDesktop()` อ่าน `matchMedia` ใน render (ไม่ตอบสนองการหมุนจอ) · bundle หลัก 177 KB gz ไม่มี route split (zod v4 อยู่ใน main) | `ReviewPage.tsx:70,216-236` · `ReviewCard.tsx:220,356-358` · `dist/assets/index-*.js`                                                                                                               | vercel-react-best-practices `rerender-memo`, `rerender-defer-reads`, `bundle-dynamic-imports`, `bundle-conditional` | `memo(ReviewCard)` + selector ต่อ item · `useSyncExternalStore(matchMedia)` · `React.lazy` หน้า Review/Settings/GooglePhotos — กระทบ UX เฉพาะ 20 สลิปบนเครื่องสเปกต่ำ (live LCP 0.76 s ดีอยู่แล้ว) | S      |

**ที่ทำได้ดีแล้ว (คงไว้):** สีทุกคู่หลัก ≥ 5:1 · income/expense มี +/−, ลูกศร, คำ และลาย hatch ในกราฟ (`charts.tsx:191-254`) · กราฟหมวดใช้สีเดียว + ชื่อ + ตัวเลข (ไม่ต้องแยกด้วยสี) · ทุกปุ่ม icon-only มี `aria-label` (probe ไม่พบชื่อว่าง) · `prefers-reduced-motion` ผ่าน token · `font-size: 100%` เคารพการตั้งค่าเครื่อง · `line-height 1.6` สำหรับไทย (สระบน/ล่างไม่ชน ใน screenshot ทุกภาพ) · `tabular-nums` บนยอด · empty state มีทางไปต่อ 2 ปุ่ม (`01-home-empty-390-light-th.png`)

### 2.1 Impeccable audit health score

| #         | Dimension                | Score     | Key finding                                                                       |
| --------- | ------------------------ | --------- | --------------------------------------------------------------------------------- |
| 1         | Accessibility            | 3         | placeholder dark 3.74:1, reflow 200% แตก, BUG-019                                 |
| 2         | Performance              | 3         | main 177 KB gz ไม่มี route split; re-render ทั้ง list ต่อ keystroke                 |
| 3         | Theming                  | 3         | token ครบ light/dark, `text-subtle`/placeholder หลุด, ไม่มีธีมในแอป               |
| 4         | Responsive               | 2         | 320 px/200% ตัดข้อความ, เทียบสลิปบนมือถือไม่ได้                                    |
| 5         | Implementation integrity | 3         | token ใช้สม่ำเสมอ, side-stripe 1 จุด, icon หมวดสื่อผิด 2 ตัว                        |
| **Total** |                          | **14/20** | **Good** — จุดอ่อนอยู่ที่ "ยืนยันยอด" ซึ่งเป็น flow ไม่ใช่ visual                    |

## 3. วิเคราะห์ตามหัวข้อ

### 3.1 สีและการพึ่งสี

- **Contrast:** 82 คู่ (ภาคผนวก A.1) — text/muted/primary/income/expense/warning/danger/info/focus/control border ผ่าน AA ทั้ง 2 ธีม (ต่ำสุดในกลุ่มข้อความ = income บน income-subtle **5.05:1**). ไม่ผ่าน: `text-subtle`/bg **4.49** (ปัจจุบันใช้เฉพาะ disabled จึงยกเว้นได้ แต่ design-system บอกว่าเป็น "placeholder/meta" → กับดักสำหรับงานต่อไป), placeholder dark **3.74**, `accent` บน surface 1.76 (ใช้เป็นภาพประกอบเท่านั้น — OK)
- **CVD (Machado 2009, severity 1.0):** income vs expense ΔE<sub>OK</sub> ปกติ 25.9 → protan 9.8 / **deutan 8.5** (light), dark **deutan 5.0** — แยกด้วยสีได้ยากสำหรับตาบอดสีเขียว แต่ **ไม่เป็นปัญหา** เพราะมี +/−, ลูกศร, คำ "รายรับ/รายจ่าย" และ hatch (`cvd-02-home-data-390-light-th.png`, `cvd-04-review-full-390-light-th.png`: แผง 2-4 = protan/deutan/tritan, แผง 5 = ขาวดำ). **warning vs danger deutan 0.5** (light) — badge "ไม่แน่ใจ" (warning) กับ "ไม่ครบ" (danger) แยกด้วยข้อความ+icon แล้ว แต่ badge "ไม่ครบ" **ไม่มี icon** (`ReviewCard.tsx:195-197`) → เพิ่ม `CircleAlert`
- **Confidence:** แสดงเฉพาะ Medium/Low เป็น badge สี+icon+คำ (ไม่พึ่งสี) ✓ — ปัญหาคือ High ที่ผิด (ข้อ 1) ซึ่งสีแก้ไม่ได้
- **ใต้แสงแดด:** ภาคผนวก A.2 — light ชนะทุกคู่; อย่าบังคับ light แต่ให้เลือกธีมในแอปได้ และยก dark ให้ทนขึ้น

### 3.2 Icon

- ชุดเดียว **lucide-react 1.72.0 (ISC)** 44 ตัว, stroke เดียวกัน, import แบบ named (tree-shaken) ✓ — ไม่ต้องเปลี่ยน library
- ปุ่ม icon-only ทุกตัวมี `aria-label`, icon ตกแต่งมี `aria-hidden` ✓ · `CategoryChip` เป็น `aria-hidden` และมีชื่อหมวดเป็นข้อความข้าง ๆ ทุกที่ ✓ (`CategoryIcon.tsx:21`)
- ลูกศร `ArrowUpRight` = รายจ่าย / `ArrowDownLeft` = รายรับ: ใช้คู่กับคำเสมอ ✓ แต่ขนาด 18 px แสดงความต่างทิศเล็กมาก — ไม่ใช่ตัวสื่อหลัก (OK)
- Icon ขนาด px คงที่ (`size={18}`) ไม่ขยายตาม text 200% (`07-text200-transactions-390-light-th.png`) — P3, ใช้ `size="1.25em"`

### 3.3 UX ผู้ใช้จริง (S25 Ultra, หลายสลิป)

- **Flow ปัจจุบัน:** เลือกหลายรูป → คิวอ่าน (`03-add-queue-390-light-th.png`) → Review แบบ list ยาว, การ์ดแรกที่ต้องดูขยายไว้ → "บันทึกที่เลือก (N)". จำนวน tap ขั้นต่ำ = **1 tap** ไม่ว่ากี่สลิป → เร็วแต่ไม่ปลอดภัย (ข้อ 1)
- **ภาษาไทย:** IBM Plex Sans Thai + `line-height 1.6` สระบน/ล่างไม่ถูกตัดในทุก screenshot (รวม 200%) ✓ · ปัญหาคือ **การตัดคำ** — ellipsis ตัดกลางคำไทย ("อาหารและ…", "อ..") เพราะไม่มีเว้นวรรค; ให้ wrap 2 บรรทัด (`line-clamp: 2`) แทน ellipsis 1 บรรทัดในแถวรายการ
- **Empty/error:** empty state ดี; "อ่านไม่สำเร็จทั้งหมด" มีทาง "กรอกเอง/อัปโหลดใหม่" ✓; Google Photos ปุ่ม disabled + ข้อความเตือนสีส้มโชว์ถาวรบน production (`03-add-queue-390-light-th.png`) = เสียงรบกวน → ซ่อนถ้าไม่ได้ตั้งค่า
- **Toast "ข้าม 1 ไฟล์: รูปซ้ำ"** บังปุ่มหลักที่ 200% (`07-text200-add-toast-over-cta-390-light-th.png`)

### 3.4 web-design-guidelines (สรุปแบบ file:line)

```text
src/components/FormControls.tsx:204 - native date shows browser-locale format → Intl display
src/components/ui.module.css:20 - .btn white-space: nowrap → overflows at 200% text
src/components/ui.module.css:166 - outline: none on inner input (ok: wrapper has :focus-within ring) – verify forced-colors
design/tokens.css:263 - :focus-visible outline:none + box-shadow → invisible in forced-colors
src/features/review/ReviewCard.tsx:195 - danger badge without icon (colour + text only)
src/features/review/ReviewCard.tsx:220 - matchMedia read in render
src/features/transactions/TransactionFormPage.tsx:241 - autoFocus on mobile opens keyboard on entry (guideline: desktop only)
(no ::placeholder rule) - browser default #757575 → 3.74:1 dark
✓ viewport allows zoom · theme-color light/dark · aria-live on processing · beforeunload + router guard · Intl for money/date display
```

## 4. ข้อเสนอระบบสี

### 4.1 ปรับ token (contrast คำนวณจริง)

| Token                                  | เดิม                | ใหม่                 | Ratio ใหม่                                         | เหตุผล                                  |
| -------------------------------------- | ------------------- | -------------------- | -------------------------------------------------- | --------------------------------------- |
| `--omx-color-text-subtle` (light)      | `#6B7186` (4.49 bg) | `#5D6378`            | 5.96 surface · 5.52 bg · 5.19 surface-2            | ใช้เป็น placeholder/meta ได้จริง         |
| `--omx-color-text-subtle` (dark)       | `#8D94AD`           | `#9AA1B8`            | 6.70 surface · 7.29 bg · 5.96 surface-2            | glare headroom                          |
| `::placeholder` (ใหม่)                  | browser `#757575`   | `var(--…-text-subtle)` | light 5.96 · dark 6.70                           | ข้อ 6                                   |
| `--omx-color-verify` (ใหม่)            | —                   | L `#7A3E00` · D `#FFD27A` | 7.43 / 9.54 บน verify-subtle                  | ข้อความ "ยอดที่อ่านได้ ตรงกับสลิปไหม"     |
| `--omx-color-verify-subtle` (ใหม่)     | —                   | L `#FFF1CC` · D `#3A2C0C` | text บนพื้นนี้ 15.46 / 11.74                  | พื้นกล่องยืนยันยอด                       |
| `--omx-color-verify-border` (ใหม่)     | —                   | L `#B76E00` · D `#E0A43A` | 4.00 / 7.83 บน surface (≥3 non-text)          | กรอบเต็ม 2px แทน side-stripe             |
| `--omx-color-text-muted` (dark)        | `#AAB0C6` (7.99)    | `#BCC1D4`            | 9.62 surface · 10.46 bg · 8.55 surface-2; glare 25% 2.37 → 2.69 | อ่านกลางแจ้งได้ขึ้น (ทดสอบซ้ำตอน implement) |
| `--omx-color-border-strong` (dark)     | `#767E9E` (4.31)    | `#8A92B0`            | 5.60 surface; glare 25% 1.65 → 1.90                | ขอบช่องกรอกใต้แสงแดด                    |

> mockup ใช้ token verify/text-subtle ชุดนี้แล้ว · glare ยังต่ำกว่า 3:1 ใน dark แม้ยกค่าแล้ว → ใต้แดดจัดแนะนำ light (เหตุผลของตัวเลือกธีมในแอป)

### 4.2 หลักการ

1. **สีไม่ใช่ตัวตน** — ตัวตนของหมวด = icon + ชื่อ (design-system §5.1 เดิม — ยืนยันซ้ำ) · ตัวตนของประเภท = เครื่องหมาย +/− + คำ · ตัวตนของสถานะ = **รูปทรง icon + คำ** (✓ วงกลม = ยืนยันแล้ว, △ = ต้องตรวจ, ○ = ยังไม่ดู)
2. สีเขียว/แดงของเงินคงไว้ (convention แอปธนาคารไทย) แต่ห้ามเป็นสัญญาณเดียว
3. กราฟรายจ่ายตามหมวด **คงสีเดียว** (`chart-bar`) — ไม่เปลี่ยนเป็น donut หลายสี

### 4.3 สีหมวด 12 หมวด — "6 กลุ่ม" (color-blind aware)

ผลค้นหาแบบ exhaustive (grid 4,096 สี, เงื่อนไข ≥ 4.5:1 บนขาว, maximin ΔE<sub>OK</sub>×100 ข้าม normal+protan+deutan+tritan): **12 สีดีที่สุดได้ min ΔE 7.7** และเป็นสีจัด ๆ ใช้จริงไม่ได้; palette 14 สีที่ Designer คนก่อนร่างไว้ deutan **transport/housing ΔE 0.9** (แยกไม่ออก). จึงเสนอ **6 กลุ่มความหมาย + กลาง** แทน — คนสายตาปกติกวาดเจอกลุ่มเร็วขึ้น, คนตาบอดสียังมี icon + ชื่อ

| กลุ่ม (สี)       | หมวด                    | Light icon / tint     | ratio icon/tint | Dark icon / tint      | ratio |
| ---------------- | ----------------------- | --------------------- | --------------- | --------------------- | ----- |
| amber            | อาหาร, ช้อปปิ้ง          | `#B34A00` / `#FCEBDD` | 4.64            | `#FFA45C` / `#3A2412` | 7.44  |
| blue             | เดินทาง, ท่องเที่ยว       | `#1C3A8C` / `#E3E9F8` | 8.50            | `#5E8EFF` / `#16284A` | 4.73  |
| olive            | ที่อยู่อาศัย, ค่าบิล       | `#574400` / `#F3EDD3` | 8.00            | `#F0DC6E` / `#2F2A10` | 10.39 |
| teal             | สุขภาพ, การศึกษา         | `#086E79` / `#DDF2F4` | 5.14            | `#A3F0E2` / `#0F2F33` | 10.93 |
| berry            | โอนให้คน, บริจาค         | `#A3195B` / `#FBE3EE` | 6.08            | `#F06AA6` / `#3D1628` | 5.45  |
| violet           | บันเทิง                 | `#6E5AAE` / `#EEEAFB` | 4.76            | `#B9A3FF` / `#272044` | 7.08  |
| neutral          | อื่น ๆ                   | `#4F566B` / `#EDEFF5` | 6.35            | `#AAB0C6` / `#1F2439` | 7.11  |
| income (เดิม)    | เงินเดือน, รายรับอื่น     | `#03754F` / `#E2F5EC` | 5.05            | `#4ADE9F` / `#0F2E25` | 8.51  |

min ΔE ระหว่าง 6 กลุ่ม (ไม่รวม neutral): **light** normal 14.9 · protan 9.0 · deutan 5.5 · tritan 6.5 — **dark** normal 13.4 · protan 8.8 · deutan 9.0 · tritan 9.3. icon บนขาว/surface ≥ 5.39 (light) / ≥ 5.57 (dark) ทุกสี. ข้อจำกัด: deutan teal↔berry (light) 5.5 = ต่างกันพอเห็นเมื่อวางคู่ แต่จำไม่ได้ถ้าเห็นเดี่ยว → **ต้องมี icon + ชื่อเสมอ** (เป็นกฎอยู่แล้ว)

## 5. ข้อเสนอ icon

- **Library:** คง **lucide-react 1.72.0 — ISC license** (ใช้อยู่) · ไม่เพิ่ม dependency · named import = tree-shaken: icon ละ ~0.4–0.55 KB gz ก่อน minify (วัดจาก `dist/esm/icons/*.mjs`) → เปลี่ยน 4 + เพิ่ม 2 ≈ **+1 KB gz** หลังตัด 4 ตัวเก่าออกเหลือ ~ +0.5 KB
- **Mapping หมวด → icon**

| หมวด              | เดิม                  | เสนอ                     | เหตุผล (บริบทไทย)                                     |
| ----------------- | --------------------- | ------------------------ | ---------------------------------------------------- |
| อาหารและเครื่องดื่ม | `UtensilsCrossed`     | **`Soup`**               | ชามก๋วยเตี๋ยว/ข้าว — ช้อนส้อมไขว้อ่านเป็น "ห้าม/ปิด"     |
| เดินทาง           | `Bus`                 | `Bus` (คง)               | รถเมล์/BTS เข้าใจตรง                                  |
| ช้อปปิ้ง           | `ShoppingBag`         | คง                        |                                                      |
| ค่าบิล            | `ReceiptText`         | คง                        |                                                      |
| ที่อยู่อาศัย/ค่าเช่า | `House`               | คง                        |                                                      |
| สุขภาพ            | `HeartPulse`          | คง                        | (ทางเลือก `Stethoscope`)                              |
| บันเทิง           | `Clapperboard`        | คง                        |                                                      |
| การศึกษา          | `GraduationCap`       | คง                        |                                                      |
| โอนให้คน          | `Send`                | **`UserRound`**          | "โอนให้คน" — เครื่องบินกระดาษ = ส่งข้อความ (LINE/Telegram) |
| **บริจาค** (ใหม่)   | —                     | **`HandHeart`**          | ทำบุญ/บริจาค — มือ + หัวใจ ไม่ผูกศาสนา                 |
| **ท่องเที่ยว** (ใหม่) | —                     | **`Luggage`**            | ไม่ใช้ `Plane` เพื่อไม่ปนกับ "เดินทาง" และเที่ยวด้วยรถ   |
| อื่น ๆ             | `Shapes`              | **`CircleEllipsis`**     | "…อื่น ๆ" ตรงความหมายกว่ารูปทรงเรขาคณิต                |
| เงินเดือน/รายรับอื่น | `BriefcaseBusiness` / `PiggyBank` | คง          |                                                      |

ขนาด icon ใน chip ใช้ `size="1.25em"` เพื่อขยายตาม text size

## 6. UX flow ที่ปรับ — "ยืนยันยอดทีละใบ"

ดู mockup [`audit-s3/review-card-proposal.html`](audit-s3/review-card-proposal.html) / [`.png`](audit-s3/review-card-proposal.png) (light + dark)

```text
อัปโหลด N รูป ─▶ คิวอ่าน (แสดง "สลิป 2/4" + thumbnail ใหญ่) ─▶ Review ทีละใบ
  ┌───────────────────────────────────────────────┐
  │ ✓1  △2  △3  ○4          ← แถบสถานะ (รูปทรง+เลข) │
  │ [ภาพสลิป: crop บรรทัด "จำนวน" หรือ fit-width ]  │
  │ ┌ ยอดที่อ่านได้ ตรงกับสลิปไหม ───────────┐  (verify) │
  │ │ ฿ 13.00                 [แก้ยอด]      │           │
  │ └───────────────────────────────────────┘           │
  │ ประเภท · หมวด · วันที่ · ผู้รับ  (แถวสรุป แตะเพื่อแก้)  │
  ├───────────────────────────────────────────────┤
  │ [ข้ามไว้ก่อน]        [✓ ยอดตรง ไปใบถัดไป]  ← โซนนิ้วโป้ง │
  └───────────────────────────────────────────────┘
ครบทุกใบ ─▶ สรุป "ยืนยันแล้ว 3 · ข้าม 1" ─▶ [บันทึก 3 รายการ]
```

กติกา: (1) ใบที่**ยังไม่ยืนยันยอด**จะไม่ถูกบันทึก — ไม่มี "บันทึกทั้งหมด" ข้ามการยืนยัน; (2) แก้ยอด = ยืนยันในตัว; (3) ใบ Low/unusual/noAmount เปิดกล่องแก้ยอดให้เลย; (4) desktop ≥1024 คง layout list + ภาพข้างฟอร์มเดิมได้ แต่ใช้กติกาเดียวกัน; (5) tap ต่อสลิป = **1** (ยอดตรง) — 20 สลิป = 20 tap ซึ่งเร็วกว่ากรอกเอง และเป็นราคาของ "ยอดไม่ผิดแบบเงียบ". ข้อจำกัด mockup: แถบสถานะออกแบบสำหรับ ≤ 8 ใบ — 20 ใบต้องเปลี่ยนเป็น "ใบที่ 2 จาก 20 · ต้องตรวจ 5" + ปุ่มกรอง

## 7. Backlog slice สำหรับ S3

| ID (เสนอ) | Slice                                                     | AC สั้น                                                                                                                                                                                        | Effort |
| --------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| OMX-060a  | Review: ไม่ pre-select ใบเสี่ยง + ห้ามบันทึกใบที่ยังไม่ยืนยันยอด | AC1 ใบ confidence Low หรือ flag noAmount/amountUnusual/amountFallback เริ่มแบบไม่ติ๊ก · AC2 ปุ่มบันทึกนับเฉพาะใบที่ยืนยันยอดแล้ว · AC3 แก้ช่องยอด = ยืนยัน · AC4 e2e: 4 สลิปสังเคราะห์ (รวม 13.00 แบบ High) บันทึกไม่ได้จนกว่าจะยืนยัน | 2 (S)  |
| OMX-060b  | Review ทีละใบบนมือถือ + ภาพยอดติดกับยอดที่อ่านได้            | AC1 <1024px แสดงทีละใบ + แถบสถานะรูปทรง+เลข · AC2 ภาพสลิป fit-width (crop จาก bbox ถ้ามี) อยู่เหนือกล่อง verify · AC3 ปุ่ม "ยอดตรง" ≥48px ใน footer · AC4 axe ผ่าน, ประกาศ "ใบที่ x จาก n" ผ่าน aria-live · AC5 copy เตือนใส่ค่ายอดจริง | 5 (M)  |
| OMX-061   | BUG-019 + reflow 200%                                     | AC1 320/360/375 px ยอด 7 หลัก: คำ "รายจ่าย/Expense" มองเห็นครบ · AC2 text 200% ที่ 390 px ไม่มี scroll แนวนอนทุกหน้า · AC3 แถวรายการ wrap 2 บรรทัดแทน "อ.." · AC4 toast ไม่บัง CTA                         | 2 (S)  |
| OMX-062   | Token สี + placeholder + ธีมในแอป                          | AC1 token §4.1 + `::placeholder` · AC2 สคริปต์ contrast ใน CI (ทุกคู่ ≥ เกณฑ์) · AC3 Settings: ธีม อัตโนมัติ/สว่าง/มืด เก็บใน settings · AC4 badge danger มี icon                                         | 2 (S)  |
| OMX-058+  | (เพิ่มใน OMX-058) icon + สีกลุ่มหมวด                         | AC1 mapping §5 (Soup, UserRound, HandHeart, Luggage, CircleEllipsis) · AC2 chip ใช้ tint กลุ่ม §4.3 ทั้ง 2 ธีม · AC3 ชื่อหมวดแสดงคู่ icon ทุกที่ · AC4 bundle เพิ่ม ≤ 1 KB gz                                | +1 (S) |
| OMX-063   | Touch target 44 + มือเดียว                                 | AC1 segment, ปุ่ม sm, `<summary>` สูง ≥44px (probe Playwright) · AC2 การกระทำหลักของ Review อยู่ใน footer · AC3 icon ใช้ `em` ขยายตามตัวอักษร                                                       | 1 (S)  |
| (P3)      | Perf Review 20 ใบ                                          | `memo(ReviewCard)` + selector ต่อ item; lazy route — ทำถ้าเหลือ capacity                                                                                                                          | 1 (S)  |

รวม ≈ **13–14 pt** (060a+061+062 = must สำหรับความปลอดภัย/การเข้าถึง; 060b คือแก้ต้นเหตุ). ลำดับแนะนำ: 060a → 061 → 062 → 058+ → 060b → 063. วันที่/เวลาแบบไทย (ข้อ 11, M) เก็บเป็น candidate S4

## 8. คำถามถึงผู้ใช้

1. ยอมกด "ยอดตรง" 1 ครั้งต่อสลิปไหม (20 สลิป = 20 ครั้ง) — หรืออยากให้ถามเฉพาะใบที่ระบบไม่มั่นใจ (เร็วกว่า แต่ใบที่อ่านผิดแบบมั่นใจจะหลุดเหมือน 180 → 13)
2. ตอนบันทึกสลิป ส่วนใหญ่อยู่ในร่มหรือกลางแจ้ง และตั้งโทรศัพท์เป็นโหมดมืดตลอดไหม — อยากได้ปุ่มเลือกธีมในแอปไหม
3. ตั้งขนาดตัวอักษรของ Samsung ไว้ใหญ่กว่าปกติหรือไม่ (เราจะทดสอบที่ขนาดนั้น)
4. icon อาหาร "ชามก๋วยเตี๋ยว" กับ โอนเงิน "รูปคน" สื่อกว่าแบบเดิมไหม · บริจาค = มือ+หัวใจ, ท่องเที่ยว = กระเป๋าเดินทาง โอเคไหม
5. อยากให้หมวดมีสี (6 กลุ่ม) หรือชอบแบบเทาเรียบเหมือนตอนนี้
6. ใช้มือเดียว (มือไหน) หรือสองมือตอนตรวจสลิป

## ภาคผนวก A — ตัวเลข

### A.1 Contrast (เฉพาะคู่ที่ตก / ใกล้เกณฑ์; ครบ 82 คู่ในผลสคริปต์)

| Theme | fg / bg                                   | Ratio | ต้องการ | ผล            |
| ----- | ----------------------------------------- | ----- | ------- | ------------- |
| light | text-subtle `#6B7186` / bg `#F5F6FA`      | 4.49  | 4.5     | **FAIL**      |
| light | text-subtle / surface-2 `#EDEFF5`         | 4.22  | 4.5     | FAIL (disabled — ยกเว้น) |
| dark  | placeholder `#757575` / surface `#161A2C` | 3.74  | 4.5     | **FAIL**      |
| light | placeholder `#757575` / surface `#FFFFFF` | 4.61  | 4.5     | ผ่านแบบเฉียด  |
| light | disabled icon (subtle @0.6) / surface     | 2.32  | —       | ยกเว้น (disabled) |
| light | accent `#F5B94A` / surface                | 1.76  | 3 (ภาพ) | ใช้เป็นภาพประกอบเท่านั้น |
| light | income `#03754F` / income-subtle          | 5.05  | 4.5     | ผ่าน (ต่ำสุดของข้อความ) |
| light | border-strong `#7C8297` / bg              | 3.54  | 3       | ผ่าน          |
| light | chart income vs expense                   | 1.04  | —       | แยกด้วย hatch ✓ |

### A.2 จำลองแสงแดด (veiling glare G = 0.25 ของความสว่างจอขาว; (L1+0.05+G)/(L2+0.05+G))

| คู่               | light | dark |
| ---------------- | ----- | ---- |
| ข้อความหลัก       | 4.19  | 3.72 |
| ข้อความรอง (muted) | 3.30  | 2.37 |
| placeholder      | 2.72  | 1.54 |
| badge เตือน       | 2.88  | 2.77 |
| ยอดรายจ่าย        | 3.05  | 2.33 |
| ขอบช่องกรอก       | 2.48  | 1.65 |
| ปุ่มหลัก           | 3.46  | 2.50 |

G = 0.5 (แดดจัด): light ข้อความหลัก 2.77 vs dark 2.51 — ภาพ `09-glare-sim-review-390-th.png` (veil 35%)

### A.3 Probe touch target (Playwright, 390×844, isMobile, `<44px` หรือไม่มีชื่อ)

`#/` `#/transactions` `#/add` `#/settings`: ปุ่มภาษา TH/EN 44×36 (มี `::after` ขยาย hit area — ตรวจด้วยมือ) · skip link 117×42 · Review/ฟอร์ม: segment รายจ่าย/รายรับ 159×40, input ผู้รับ 304×42, `<summary>` OCR 304×40, ปุ่ม "ทิ้ง" 79×40 · **ไม่พบ control ที่ไม่มี accessible name**

## ภาคผนวก B — skill ที่ใช้ และข้อจำกัด

| Skill                       | Repo @ SHA                                                                                   | ใช้อย่างไร                                                                                                                                                                         | ข้อจำกัด                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Impeccable                  | `pbakaus/impeccable` @ `0e4429a` (Apache-2.0)                                                | อ่าน `skill/SKILL.src.md`, `reference/audit.md` (rubric + P0-P3 + health score), `colorize.md`, `craft-floor.md` (anti-patterns: side-stripe, glyph icons, theme-by-habit)            | **ไม่ได้รัน** `scripts/impeccable` (`context`, `detect`, `shot`, `audit-storage`): launcher ต้องใช้ binary ที่ไม่มีใน clone และอาจดาวน์โหลด/เขียน `~/.impeccable` → ใช้เป็น checklist แทน; ไม่มี detector findings |
| vercel-react-best-practices | `vercel-labs/agent-skills` @ `18e8440` `skills/react-best-practices` (MIT)                  | กฎ `rerender-memo`, `rerender-defer-reads`, `bundle-dynamic-imports`, `bundle-conditional` เทียบกับ Review/bundle                                                                    | เน้น Next.js/server — ใช้เฉพาะหมวด client/bundle ที่กระทบ UX                                                                                                  |
| web-design-guidelines       | `vercel-labs/agent-skills` @ `18e8440` `skills/web-design-guidelines` (guideline snapshot `web-interface-guidelines@434b7f9`, sha256 `d246b026…0234` ตรงกับที่ระบุ) | ใช้ไฟล์ bundled `references/command.md` (skill สั่งไม่ให้ fetch จาก network) → §3.4                                                                                                  | ไม่ต้องเข้า URL ภายนอก                                                                                                                                       |
| frontend-design             | Skill `anthropic-skills:frontend-design`                                                     | ทบทวน mockup: ไม่มี eyebrow/ALL-CAPS/numbered marker ที่ไม่ใช่ลำดับจริง (แถบ 1-4 = ลำดับสลิปจริง), boldness อยู่ที่กล่อง verify จุดเดียว                                               | —                                                                                                                                                            |

**วิธีคำนวณ:** WCAG 2.x relative luminance · CVD = Machado et al. 2009 severity 1.0 ใน linear sRGB · ΔE = ระยะ OKLab ×100 · glare = additive veiling luminance. สคริปต์อยู่นอก repo (`/tmp/omx059/*.mjs`, `color.py`) — ถ้า S3 รับ OMX-062 AC2 ให้ย้ายเข้า `scripts/check-contrast.mjs`
**ข้อจำกัดอื่น:** ไม่ได้ทดสอบบน S25 Ultra จริง (Chrome headless emulate 390×844 @2x) · text 200% จำลองด้วย root `font-size: 200%` ไม่ใช่ Android font scale · glare เป็นแบบจำลองคณิตศาสตร์ ไม่ใช่วัดแสงจริง · screenshot ถ่ายจาก build ก่อน PR #3 (parser ใหม่อาจลดจำนวนใบที่ผิด แต่ไม่เปลี่ยนข้อสรุปเรื่อง flow ยืนยันยอด) · screenshot ที่ไม่ได้อ้างถูกลบออกเพื่อไม่ให้ repo บวม
