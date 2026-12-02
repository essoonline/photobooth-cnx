# Image Guide — ใช้ placeholder ก่อน แล้วเปลี่ยนทีหลัง

## นโยบายปัจจุบัน

- **ไม่ดึงรูปจากเว็บไซต์เดิม** และไม่มี remote image ใด ๆ ในโค้ด
- ทุกพื้นที่รูปใช้ **placeholder ในเครื่อง** (gradient/ silhouette ที่ออกแบบไว้)
  พร้อมข้อความระบุว่าเป็นภาพตัวอย่าง
- ไฟล์รูปจริงที่มีอยู่ตอนนี้มีเพียง `public/logo.png` (จาก `Logo.svg` ที่ผู้ใช้ให้มา)
  และ `public/og.png` (ภาพประกอบสำหรับแชร์ลิงก์)

## วิธีเปลี่ยนเป็นรูปจริง (ไม่ต้องแก้โค้ด)

วางไฟล์ใน `public/images/` ตามชื่อด้านล่าง แล้ว `npm run build` หรือ `npm run dev`
ระบบจะตรวจว่าไฟล์มีอยู่จริงตอน build และสลับ placeholder เป็นรูปให้อัตโนมัติ
โดย render เป็น `<img>` จริงพร้อม `alt` และ `width`/`height` (hero เป็นภาพประกอบจึง `alt=""`,
การ์ดผลงานใช้ `title` + `meta` เป็น alt อัตโนมัติ) — ไม่มี layout shift เพราะกรอบล็อกสัดส่วนไว้แล้ว

| ชื่อไฟล์ (เลือกนามสกุลใดก็ได้) | ตำแหน่ง | สัดส่วน | ขนาดแนะนำ |
|---|---|---|---|
| `hero-a` | ช่องภาพที่ 1 ในการ์ดบูธ hero | 16:10 | 1600 × 1000 px |
| `hero-b` | ช่องภาพที่ 2 | 16:10 | 1600 × 1000 px |
| `hero-c` | ช่องภาพที่ 3 | 16:10 | 1600 × 1000 px |
| `gallery-1` … `gallery-6` | การ์ดผลงาน 6 ใบ | 4:3 | 1200 × 900 px |

รองรับ `jpg`, `jpeg`, `png`, `webp`, `avif` — ถ้ามีหลายนามสกุล ระบบเลือกตามลำดับนี้

ตัวอย่าง:

```text
public/images/
├── hero-a.jpg
├── hero-b.jpg
├── hero-c.jpg
├── gallery-1.webp
├── gallery-2.webp
└── ...
```

## หลังใส่รูปแล้วควรอัปเดต

1. **คำอธิบายภาพ (alt)** — แก้ `title`/`meta` ของแต่ละรายการใน `src/data/site.ts`
   (`gallery`) การ์ดผลงานจะใช้ข้อความนี้เป็น alt ให้ทันที ส่วนภาพ hero เป็นภาพประกอบ
   จึงไม่ประกาศให้ screen reader (`alt=""`)
2. **OG image** — แทน `public/og.png` ด้วยภาพ 1200×630 ที่มีโลโก้/ข้อความอ่านได้
3. **น้ำหนักไฟล์** — บีบอัดให้แต่ละรูปไม่เกิน ~250 KB และคงสัดส่วนตามตาราง
   เพื่อไม่ให้ performance ตก

## จุดที่เกี่ยวกับรูป

- `src/lib/media.ts` — ตรวจไฟล์ใน `public/images/` และคืน path ให้ component
- `src/components/Hero.astro` — 3 ช่องภาพในบูธ
- `src/components/Gallery.astro` — 6 การ์ดผลงาน
- `public/logo.png` — โลโก้ที่ optimize แล้ว (480 px wide, ~41 KB)

## ตรวจว่าไม่มีรูป hotlink

```bash
grep -RInE "https?://[^\"' )]+\.(jpg|jpeg|png|webp|avif|gif)" src public
```

คำสั่งนี้ต้องไม่พบผลลัพธ์
