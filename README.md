# Photobooth Chiangmai — เว็บไซต์ Astro

เว็บไซต์ static สำหรับบริการ Photobooth เชียงใหม่ สร้างด้วย Astro 5 (output: static)

## คำสั่งที่ใช้

```bash
npm install      # ติดตั้ง dependencies
npm run dev      # เปิด dev server ที่ http://localhost:4321
npm run build    # build ไปที่ dist/
npm run preview  # ดูผล build ล่าสุด
npm run check    # ตรวจ TypeScript/Astro
```

## โครงสร้าง

- `src/pages/` — หน้า `/`, `/packages`, `/faq`, `/blog`, `/blog/[slug]`, `/404`
- `src/components/` — Header, Hero, Services, Steps, Gallery, Packages, Reviews, Faq, Cta, Footer
- `src/content/blog/` — บทความ Markdown (content collection)
- `src/data/site.ts` — ข้อมูลธุรกิจ แพ็กเกจ รีวิว คำถามที่พบบ่อย
- `src/lib/media.ts` — ช่องรูปที่ตรวจไฟล์จริงอัตโนมัติ (ยังใช้ placeholder)
- `IMAGE-GUIDE.md` — วิธีใส่รูปจริงภายหลังโดยไม่ต้องแก้โค้ด
- `src/styles/global.css` — design tokens และสไตล์กลาง
- `public/` — logo.png (โลโก้ที่ได้รับ), favicon, og.png, robots.txt

## ก่อน deploy จริง

1. ตั้งค่า `site` ใน `astro.config.mjs` ให้ตรงโดเมนจริง
2. เปลี่ยนลิงก์ Facebook ใน `src/data/site.ts` (`facebookUrl`) ให้เป็นเพจจริง
3. ตรวจสอบเบอร์โทร/ที่อยู่จริง หากต้องการเก็บเป็น NAP ให้ครบถ้วน
4. Deploy โฟลเดอร์ `dist/` ขึ้น hosting (static)
