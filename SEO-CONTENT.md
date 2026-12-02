# แผนเนื้อหาและ SEO — Photobooth Chiangmai

เอกสารนี้สรุปโครงสร้างเนื้อหา คีย์เวิร์ด และงาน SEO on-page ที่ทำไว้ในเว็บ
ใช้เป็นแนวทางเวลาอัปเดตเนื้อหาหรือเพิ่มหน้าภายหลัง

## กลุ่มคีย์เวิร์ดหลัก

| หน้า | คีย์เวิร์ดหลัก | คีย์เวิร์ดรอง |
| --- | --- | --- |
| `/` | photobooth เชียงใหม่ | เช่าโฟโต้บูธ เชียงใหม่, photobooth งานแต่ง เชียงใหม่ |
| `/packages` | ราคา photobooth เชียงใหม่ | แพ็กเกจโฟโต้บูธ, เช่า photobooth ราคา |
| `/faq` | photobooth จองยังไง | พื้นที่ติดตั้ง photobooth, เลื่อนวันงาน |
| `/blog/photobooth-wedding-chiangmai-price` | ราคา photobooth งานแต่ง | เลือกกี่ชั่วโมง, งบงานแต่ง |
| `/blog/photobooth-wedding-themes` | ธีม photobooth งานแต่ง | ไอเดียฉากถ่ายรูป งานแต่ง |
| `/blog/corporate-event-photobooth-checklist` | photobooth งานบริษัท | อีเวนต์องค์กร, brand engagement |

## Meta title / description

ทุกหน้ามี title ไม่เกิน ~60 ตัวอักษร (ภาษาไทยนับกว้างกว่า จึงคงวลีหลักไว้ต้นประโยค)
และ description 140–165 ตัวอักษร พร้อมราคาและจุดขายที่ทำให้คนคลิก
แก้ไขได้ที่ด้านบนของแต่ละไฟล์ใน `src/pages/`

## โครงสร้าง Semantic

- หนึ่ง `<h1>` ต่อหน้า ทุกหน้า
- `<h2>` สำหรับ section หลัก และ `<h3>` สำหรับการ์ด/หัวข้อย่อย
- ลำดับ section: Hero → บริการ → ขั้นตอน → ผลงาน → แพ็กเกจ → รีวิว → เนื้อหา SEO → FAQ → CTA
- FAQ ใช้ `<details>/<summary>` (ทำงานได้แม้ไม่มี JS และเข้าถึงด้วยคีย์บอร์ด)

## Structured data (JSON-LD)

| ชนิด | อยู่ที่ |
| --- | --- |
| `LocalBusiness` + `ProfessionalService` (พร้อม `aggregateRating`, `makesOffer`, `hasOfferCatalog`) | ทุกหน้า |
| `WebSite` | หน้าแรก |
| `Service` + `AggregateOffer` | หน้าแรก |
| `FAQPage` | หน้าแรก (6 ข้อ), `/faq` (ทั้งหมด), `/packages` (3 ข้อเรื่องราคา) |
| `BreadcrumbList` | หน้าลูกทุกหน้า |
| `BlogPosting` | บทความทุกชิ้น |

ราคาใน schema ดึงจาก `src/data/site.ts` โดยตรง จึงไม่หลุดจากหน้าเว็บเมื่อแก้ราคา

## Internal linking

- หน้าแรก → `/packages`, `/faq`, `/blog` และบทความ 2 ชิ้น
- บทความ → `/packages` และบทความที่เกี่ยวข้อง (sidebar)
- `/packages` → `/faq`
- Footer → ทุกหน้าหลัก + บทความ

## เทคนิค

- `canonical` ทุกหน้า, `og:*` + `twitter:card`, `og.png` 1200×630
- `sitemap-index.xml` + `sitemap-0.xml` (ตัด `/404` ออก) และ `robots.txt`
- `lang="th"`, `og:locale=th_TH`, พิกัด geo และ `areaServed` ครอบคลุมภาคเหนือ
- รูปภาพ: ยังเป็นภาพประกอบ CSS ตามที่ตกลงให้เปลี่ยนภายหลัง
  เมื่อใส่ภาพจริงให้ใช้ `loading="lazy"`, กำหนด `width`/`height` และ alt ที่บรรยายภาพงานจริง

## งานที่ยังค้าง

1. ใส่ภาพผลงานจริงแทนภาพตัวอย่างใน `src/components/Gallery.astro` (และภาพ Hero ถ้าต้องการ)
2. ยืนยัน URL Facebook Page จริงใน `src/data/site.ts` (`facebookUrl`)
3. ถ้ามีโดเมนจริง ให้แก้ `site` ใน `astro.config.mjs` ก่อน deploy
