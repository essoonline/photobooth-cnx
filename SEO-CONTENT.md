# แผนเนื้อหาและ SEO — Photobooth Chiangmai

เว็บนี้เป็น **landing page หน้าเดียว** ที่ `/` รวมข้อมูลสำคัญทั้งหมดไว้ในหน้าเดียว
เอกสารนี้สรุปคีย์เวิร์ดและงาน SEO on-page ที่ทำไว้ ใช้เป็นแนวทางเวลาอัปเดตเนื้อหา

## กลุ่มคีย์เวิร์ดหลัก

| หน้า | คีย์เวิร์ดหลัก | คีย์เวิร์ดรอง |
| --- | --- | --- |
| `/` | photobooth เชียงใหม่ | เช่าโฟโต้บูธ เชียงใหม่, ราคา photobooth เชียงใหม่, photobooth งานแต่ง เชียงใหม่, photobooth งานบริษัท |

## Meta title / description

- Title: `Photobooth เชียงใหม่ ราคาเริ่ม 7,900 บาท | งานแต่ง งานบริษัท`
- Description: ระบุราคาเริ่มต้น จำนวนชั่วโมง พร็อพ ฉาก และช่องทางจอง LINE
- แก้ไขได้ที่ด้านบนของ `src/pages/index.astro`

## โครงสร้าง Semantic

- หนึ่ง `<h1>` ในหน้า
- `<h2>` สำหรับ section หลัก และ `<h3>` สำหรับการ์ด/หัวข้อย่อย
- ลำดับ section: Hero → บริการ → ขั้นตอน → ผลงาน → แพ็กเกจ → รีวิว → เนื้อหา SEO → CTA

## Structured data (JSON-LD)

| ชนิด | อยู่ที่ |
| --- | --- |
| `LocalBusiness` + `ProfessionalService` (พร้อม `aggregateRating`, `makesOffer`, `hasOfferCatalog`) | หน้าแรก |
| `WebSite` | หน้าแรก |
| `Service` + `AggregateOffer` | หน้าแรก |

ราคาใน schema ดึงจาก `src/data/site.ts` โดยตรง จึงไม่หลุดจากหน้าเว็บเมื่อแก้ราคา

## Internal linking

- เมนู Header/Footer เป็น anchor ภายในหน้า: `#services`, `#steps`, `#gallery`, `#packages`, `#reviews`
- ปุ่ม CTA ทุกจุดพาไป LINE หรือ `#contact`
- ไม่มีหน้าลูก แพ็กเกจ / คำถาม / บทความ แยกออกไปแล้ว

## เทคนิค

- `canonical`, `og:*` + `twitter:card`, `og.png` 1200×630
- `sitemap-index.xml` + `sitemap-0.xml` (มีเฉพาะ `/` และตัด `/404` ออก) และ `robots.txt`
- `lang="th"`, `og:locale=th_TH`, พิกัด geo และ `areaServed` ครอบคลุมภาคเหนือ
- รูปภาพ: ยังเป็นภาพประกอบ CSS ตามที่ตกลงให้เปลี่ยนภายหลัง
  เมื่อใส่ภาพจริงให้ใช้ `loading="lazy"`, กำหนด `width`/`height` และ alt ที่บรรยายภาพงานจริง

## งานที่ยังค้าง

1. ใส่ภาพผลงานจริงแทนภาพตัวอย่างใน `src/components/Gallery.astro` (และภาพ Hero ถ้าต้องการ)
2. ยืนยัน URL Facebook Page จริงใน `src/data/site.ts` (`facebookUrl`)
3. ถ้ามีโดเมนจริง ให้แก้ `site` ใน `astro.config.mjs` ก่อน deploy
