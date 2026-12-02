// Deploy target comes from astro.config.mjs (site + base), so the site works
// both under /photobooth-cnx/ on GitHub Pages and at a custom domain root.
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Absolute URL of the deployed site root, with no trailing slash. */
export const siteUrl = `${String(import.meta.env.SITE).replace(/\/$/, '')}${basePath}`;
/** Prefix a root-relative path (e.g. "/logo.png") with the deploy base path. */
export const assetPath = (path: string) =>
  `${basePath}${path.startsWith('/') ? path : `/${path}`}`;

export const site = {
  name: 'Photobooth Chiangmai',
  legalName: 'Photobooth Chiangmai by SNAP a FOTO',
  tagline: 'Photobooth เชียงใหม่ ภาพพิมพ์ทันใจใน 10 วินาที',
  description:
    'เช่า Photobooth เชียงใหม่ สำหรับงานแต่งงาน งานบริษัท และปาร์ตี้ พร็อพ 100+ ชิ้น ฉากหลัง 22 สไตล์ ภาพพิมพ์ไม่จำกัด พร้อมทีมงานดูแลหน้างาน เริ่มต้น 8,900 บาท',
  url: siteUrl,
  locale: 'th_TH',
  lang: 'th',
  phoneNote: 'ติดต่อผ่าน LINE หรือ Facebook',
  lineId: '@360cnx',
  lineUrl: 'https://line.me/R/ti/p/@360cnx',
  facebookName: 'Photobooth Chiangmai',
  facebookUrl: 'https://www.facebook.com/photobooth.th/',
  area: 'เชียงใหม่ และจังหวัดใกล้เคียง',
  address: {
    locality: 'Chiang Mai',
    region: 'Chiang Mai',
    country: 'TH',
  },
  geo: { latitude: 18.7883, longitude: 98.9853 },
  priceRange: '฿฿',
  openingHours: 'Mo-Su 09:00-22:00',
  stats: [
    { value: '1,200+', label: 'งานที่จัดมาแล้ว' },
    { value: '100%', label: 'ลูกค้าแนะนำ' },
    { value: '10 วินาที', label: 'พิมพ์ภาพทันใจ' },
    { value: '29', label: 'รีวิวบน Facebook' },
  ],
} as const;

export const navLinks = [
  { href: `${assetPath('/')}#services`, label: 'บริการ' },
  { href: `${assetPath('/')}#steps`, label: 'ขั้นตอน' },
  { href: `${assetPath('/')}#gallery`, label: 'ผลงาน' },
  { href: `${assetPath('/')}#packages`, label: 'แพ็กเกจ' },
  { href: `${assetPath('/')}#reviews`, label: 'รีวิว' },
] as const;

export type Service = {
  title: string;
  description: string;
  icon: 'print' | 'props' | 'ai' | 'share' | 'backdrop' | 'staff';
};

export const services: Service[] = [
  {
    icon: 'print',
    title: 'พิมพ์ภาพทันใจ 10 วินาที',
    description:
      'ภาพคุณภาพระดับสตูดิโอ พิมพ์ออกมาทันทีแบบ HD พร้อมกรอบที่ออกแบบตามธีมงานของคุณ',
  },
  {
    icon: 'props',
    title: 'พร็อพครบครัน 100+ ชิ้น',
    description:
      'แว่นตา หมวก ป้ายข้อความสุดฮา และพร็อพตามธีมงาน แต่งกันได้ไม่มีเบื่อทั้งงาน',
  },
  {
    icon: 'ai',
    title: 'AI Background & AR Filter',
    description:
      'ฉากหลังเสมือนจริงเปลี่ยนได้ไม่จำกัด ฟิลเตอร์สนุก ๆ และเอฟเฟกต์ที่ใส่ได้ทันที',
  },
  {
    icon: 'share',
    title: 'แชร์ภาพได้ทันที',
    description:
      'รับภาพดิจิทัลทาง QR Code หรือ LINE Official พร้อมอัลบั้มรวมภาพทั้งงานส่งให้หลังจบงาน',
  },
  {
    icon: 'backdrop',
    title: 'ฉากแบ็กดรอปหลายสไตล์',
    description:
      'เลือกได้ทั้งแฟลตเคลียร์ ไม้ดอก หลอดไฟ หรือออกแบบฉากใหม่ให้เข้ากับธีมงานคุณ',
  },
  {
    icon: 'staff',
    title: 'ทีมงานดูแลหน้างาน',
    description:
      'สตาฟมืออาชีพดูแลเครื่อง จัดคิว และชวนแขกสนุกกับบูธตลอดงาน โดยไม่มีค่าใช้จ่ายเพิ่ม',
  },
];

export const steps = [
  {
    title: 'เลือกแพ็กเกจ',
    description:
      'เลือกระยะเวลา ธีม และฟีเจอร์เสริมที่เหมาะกับจำนวนแขกและงบประมาณของงาน',
  },
  {
    title: 'คุยรายละเอียดกับทีม',
    description:
      'ออกแบบกรอบภาพ ฉากแบ็กดรอป และพร็อพให้ตรงธีมงานฟรี ก่อนยืนยันคิว',
  },
  {
    title: 'วันงาน วางบูธให้พร้อม',
    description:
      'ทีมมาถึงก่อนงาน 1–2 ชั่วโมง ติดตั้งและทดสอบระบบจนพร้อมให้แขกถ่ายได้ทันที',
  },
  {
    title: 'สนุกกับงาน ไม่ต้องห่วงอะไร',
    description:
      'แขกถ่ายได้ไม่อั้น เราเก็บภาพทั้งหมดและส่งอัลบั้มดิจิทัลให้หลังจบงาน',
  },
] as const;

export type Pkg = {
  name: string;
  badge?: string;
  price: number;
  hours: number;
  summary: string;
  features: string[];
  featured?: boolean;
};

export const packages: Pkg[] = [
  {
    name: 'เริ่มต้น',
    price: 8900,
    hours: 2,
    summary: 'เหมาะกับงานเล็ก งานบ้าน หรือปาร์ตี้ส่วนตัวที่อยากได้ภาพสวย ๆ กลับบ้าน',
    features: [
      'เครื่อง Photobooth 1 ชุด',
      'พิมพ์ภาพไม่จำกัดตลอดเวลาเช่า',
      'พร็อพ 100+ ชิ้นตามธีม',
      'ฉากแบ็กดรอปเลือกได้ 22 สไตล์',
      'กรอบภาพออกแบบตามธีมงาน',
      'อัลบั้มภาพดิจิทัลทั้งงาน',
      'สตาฟดูแลหน้างาน 2 คน',
    ],
  },
  {
    name: 'ยอดนิยม',
    badge: 'ยอดนิยมที่สุด',
    price: 10900,
    hours: 3,
    summary: 'ตัวเลือกที่ลูกค้าเลือกมากที่สุด คุ้มที่สุดสำหรับงานแต่งงานและงานบริษัท',
    featured: true,
    features: [
      'เครื่อง Photobooth 1 ชุด',
      'พิมพ์ภาพไม่จำกัดตลอดเวลาเช่า',
      'พร็อพ 100+ ชิ้นตามธีม',
      'ฉากแบ็กดรอปเลือกได้ 22 สไตล์',
      'กรอบภาพออกแบบตามธีมงาน',
      'อัลบั้มภาพดิจิทัลทั้งงาน',
      'สตาฟดูแลหน้างาน 2 คน',
    ],
  },
  {
    name: 'พรีเมียม',
    price: 12900,
    hours: 4,
    summary: 'สำหรับงานใหญ่ที่แขกเยอะ อยากให้บูธสนุกได้ยาว ๆ ตลอดงาน',
    features: [
      'เครื่อง Photobooth 1 ชุด',
      'พิมพ์ภาพไม่จำกัดตลอดเวลาเช่า',
      'พร็อพ 100+ ชิ้นตามธีม',
      'ฉากแบ็กดรอปเลือกได้ 22 สไตล์',
      'กรอบภาพออกแบบตามธีมงาน',
      'อัลบั้มภาพดิจิทัลทั้งงาน',
      'สตาฟดูแลหน้างาน 2 คน',
    ],
  },
];

export type Review = {
  name: string;
  quote: string;
  source: 'Facebook' | 'Google';
  occasion: string;
};

export const reviews: Review[] = [
  {
    name: 'แอน',
    source: 'Facebook',
    occasion: 'งานแต่งงาน',
    quote:
      'ดูแลดีมาก มีพร็อพถ่ายรูปเยอะมาก แขกในงานทั้งคุณพ่อคุณแม่และญาติ ๆ สนุกกันมาก ได้ภาพสวย ๆ เป็นที่ระลึกกันทุกคน ไม่ผิดหวังที่เลือกใช้บริการ',
  },
  {
    name: 'พริม',
    source: 'Facebook',
    occasion: 'งานแต่งงาน',
    quote:
      'เป็นบูธที่สนุกที่สุดในงาน แขกไม่เหงาเลย ภาพสวย เทมเพลตแก้ได้ตลอด มี QR Code ให้โหลดและอัปลงโซเชียลได้เลย สะดวกมาก ราคาย่อมเยาว์',
  },
  {
    name: 'ชล',
    source: 'Google',
    occasion: 'งานอีเวนต์',
    quote:
      'งานดูมีสีสันขึ้นมาก พร็อพมีให้เลือกเล่นเยอะแยะ แขกสนุกกันทุกคน ทีมงานบริการดี ช่วยเชิญแขกมาถ่ายรูปให้ตลอด ดูแลแบบมืออาชีพ',
  },
  {
    name: 'ขวัญ',
    source: 'Facebook',
    occasion: 'งานแต่งงาน',
    quote: 'ทีมงานน่ารักมาก รูปสวย ภาพคมชัด โฟโต้บูธเป็นกิจกรรมที่ดีในงานเลย แขกชอบมาก แนะนำร้านนี้เลย',
  },
];

export const gallery = [
  { title: 'งานแต่ง · Thai Traditional', tone: 'cream', meta: 'ชุดไทย + ฉากผ้าม่านสีทอง' },
  { title: 'งานอีเวนต์ · Northern Agriculture', tone: 'rose', meta: 'บูธในงานแฟร์ + พร็อพตามธีม' },
  { title: 'งานบุญ · Family Day', tone: 'plum', meta: 'ภาพครอบครัว + พร็อพเด็ก' },
  { title: 'งานแต่ง · Heart Hands', tone: 'night', meta: 'ฉากแฟลตเคลียร์ + แสงสตูดิโอ' },
  { title: 'งานแต่ง · White Party', tone: 'gold', meta: 'กลุ่มเพื่อนเจ้าบ่าว + มงกุฎพร็อพ' },
  { title: 'งานแต่ง · Fun Night', tone: 'sage', meta: 'พร็อพหลากสี + บูธไม้' },
] as const;

export const eventTypes = [
  'งานแต่งงาน',
  'งานหมั้น',
  'งานบริษัท',
  'งานเปิดร้าน',
  'ปาร์ตี้วันเกิด',
  'งานเลี้ยงรุ่น',
  'งานบุญ',
  'งานอีเวนต์',
] as const;

export function formatPrice(n: number): string {
  return n.toLocaleString('th-TH');
}

export function thb(n: number): string {
  return `฿${formatPrice(n)}`;
}
