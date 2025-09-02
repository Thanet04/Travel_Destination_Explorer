## Holiday Calendar (TH/EN)

แอป Next.js สำหรับค้นหาและแสดงวันหยุดของประเทศต่างๆ พร้อมโหมดภาษาไทย/อังกฤษ ปรับ UI และเนื้อหาให้เป็นภาษาที่เลือก และรองรับการแปลเนื้อหาวันหยุดอัตโนมัติเป็นภาษาไทย รวมถึงการแสดงวันที่แบบ พ.ศ. เมื่ออยู่ในโหมดไทย

### ฟีเจอร์หลัก
- สลับภาษา ไทย/อังกฤษ จาก Navbar และอัปเดตทั้ง UI + เนื้อหาวันหยุด
- FullCalendar พร้อม locale ไทยและปุ่มที่แปลแล้ว (วันนี้/เดือน/สัปดาห์/วัน/รายการ)
- รายการวันหยุดแบบแบ่งหน้า พร้อมแปลชื่อ/คำอธิบายเป็นไทยอัตโนมัติเมื่อเลือกภาษาไทย
- แสดงวันที่ในรายการเป็น พ.ศ. เมื่อภาษาไทย
- ค้นหาประเทศแบบพิมพ์ค้นหา + กด Enter เพื่อเลือกประเทศแรก + คลิกด้านนอกเพื่อปิด dropdown

### โครงสร้างหลักของโค้ดที่เกี่ยวข้อง
- `src/app/Main/page.tsx` หน้าหลัก: UI, ค้นหา, ปฏิทิน, รายการ, สลับภาษา/ธีม
- `src/lib/i18n.ts` การแปล/ข้อความ UI/ปุ่มปฏิทิน และฟังก์ชันแปลงวันที่
  - `translateHolidays` แปลชื่อ/คำอธิบายวันหยุดเป็นไทย (เรียก `/api/translate`)
  - `uiText` ข้อความ UI ตามภาษา (ค้นหา/ล้างข้อมูล/ก่อนหน้า/ถัดไป/ไม่มีข้อมูล ฯลฯ)
  - `calendarButtonText` ปุ่ม FullCalendar ตามภาษา
  - `formatDisplayDate` จัดรูปแบบวันที่ และบวกปี +543 เมื่อภาษาไทย
- `src/app/api/translate/route.ts` API ฝั่งเซิร์ฟเวอร์ เรียกไลบรารีแปล
- `src/app/components/Navbar.tsx` Navbar สลับธีม/ภาษา

### การติดตั้งและรัน
1) ติดตั้ง dependencies
```
npm install
```

2) รันโหมดพัฒนา
```
npm run dev
```

3) เปิดใช้งานที่ `http://localhost:3000`

### การตั้งค่าแปลภาษา
เราใช้แพ็กเกจแปลฝั่งเซิร์ฟเวอร์ผ่าน API ภายในโปรเจ็กต์:
- ไลบรารี: `google-translate-api-x`
- เอ็นด์พอยต์: `POST /api/translate` บอดี้ตัวอย่าง:
```
{
  "texts": ["New Year's Day", "Description..."],
  "to": "th"
}
```
ระบบหน้าเว็บจะเก็บข้อมูลภาษาอังกฤษเป็นฐาน แล้วเรียก API เพื่อแปลเป็นไทยเมื่อเลือกภาษาไทย โดยมีการแทนคำพิเศษบางคำ เช่น king→กษัตริย์, queen→ราชินี, Visakha Bucha Day→วันวิสาขบูชา

หมายเหตุ: การแปลจำนวนมากอาจมีดีเลย์เล็กน้อย ขณะโหลดจะแสดงข้อความ “กำลังโหลด...” ในช่องค้นหาและด้านบนผลลัพธ์

### การตั้งค่าปฏิทิน (FullCalendar)
- ตั้งค่า `locales` และ `locale` ตามภาษา (th/en)
- ปรับ `headerToolbar` และ `buttonText` ผ่านยูทิล `calendarButtonText(language)` ให้เป็นไทย/อังกฤษ

### แหล่งข้อมูลวันหยุด
- ใช้ Calendarific API (ตัวอย่างคีย์อยู่ในโค้ดสำหรับเดโม) แนะนำให้ย้ายคีย์ไปเก็บในตัวแปรแวดล้อม
  - ตัวอย่างไฟล์ `.env.local`:
```
NEXT_PUBLIC_CALENDARIFIC_KEY=YOUR_KEY
```
แล้วในโค้ดให้ดึงจาก `process.env.NEXT_PUBLIC_CALENDARIFIC_KEY`

### คีย์ลัด/พฤติกรรมการค้นหาประเทศ
- พิมพ์แล้ว Enter: เลือกประเทศแรกในรายการผลลัพธ์
- Escape: ปิด dropdown
- คลิกนอกกล่อง: ปิด dropdown

### การปรับแต่งเพิ่มเติม
- เพิ่มคำพิเศษสำหรับแทนที่ในการแปล: แก้ที่ `replaceSpecialThaiTerms` ใน `src/lib/i18n.ts`
- เพิ่ม/แก้ไขข้อความ UI: แก้ที่ `uiText`
- ปรับรูปแบบวันที่: แก้ที่ `formatDisplayDate`

### สคริปต์ที่มีให้
- `npm run dev` รันโหมดพัฒนา
- `npm run build` สร้างโปรดักชันบิลด์
- `npm run start` รันเซิร์ฟเวอร์โปรดักชัน (หลัง build)

### เวอร์ชันและสแตก
- Next.js 14+, TypeScript, TailwindCSS
- FullCalendar (dayGrid, interaction)
- google-translate-api-x (ฝั่งเซิร์ฟเวอร์)

### ใบอนุญาต
โปรเจ็กต์เพื่อการเดโม/ทดสอบ ปรับใช้ได้อิสระภายในทีมของคุณ

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
