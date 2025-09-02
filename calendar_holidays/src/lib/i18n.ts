export type HolidayItem = { title: string; date: string; description: string };

const replaceSpecialThaiTerms = (text: string): string => {
  return text
    .replace(/\bking\b/gi, "กษัตริย์")
    .replace(/\bqueen\b/gi, "ราชินี")
    .replace(/visakha\s+bucha\s+day/gi, "วันวิสาขบูชา")
    .replace(/visakha\s+bucha/gi, "วิสาขบูชา");
};

export async function translateHolidays(
  rawHolidays: HolidayItem[],
  language: "TH" | "EN"
): Promise<HolidayItem[]> {
  if (!Array.isArray(rawHolidays) || rawHolidays.length === 0) return [];
  if (language !== "TH") return rawHolidays;

  try {
    const resp = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texts: rawHolidays.flatMap((i) => [i.title || "", i.description || ""]),
        to: "th",
      }),
    });
    const t = await resp.json();
    const translations: string[] = t?.translations || [];
    return rawHolidays.map((i, idx) => ({
      ...i,
      title: replaceSpecialThaiTerms(translations[idx * 2] ?? i.title),
      description: replaceSpecialThaiTerms(
        translations[idx * 2 + 1] ?? i.description
      ),
    }));
  } catch {
    return rawHolidays;
  }
}

export function formatDisplayDate(dateIso: string, language: "TH" | "EN"): string {
  // คาดว่า dateIso เป็นรูปแบบ YYYY-MM-DD
  if (!dateIso) return "";
  const [y, m, d] = dateIso.split("-");
  if (language === "TH") {
    const buddhistYear = Number(y) + 543;
    return `${d}/${m}/${buddhistYear}`;
  }
  return `${d}/${m}/${y}`;
}

export function uiText(language: "TH" | "EN") {
  if (language === "TH") {
    return {
      search: "ค้นหา",
      clear: "ล้างข้อมูล",
      calendar: "ปฏิทิน",
      list: "รายการ",
      loading: "กำลังโหลด...",
      searchCountry: "ค้นหาประเทศ...",
      prev: "← ก่อนหน้า",
      next: "ถัดไป →",
      noData: "ไม่มีข้อมูลวันหยุด",
      noCountry: "ไม่พบประเทศที่ค้นหา",
      showing: (start: number, end: number, total: number) =>
        `แสดง ${start}-${end} จาก ${total} รายการ`,
    } as const;
  }
  return {
    search: "Search",
    clear: "Clear",
    calendar: "Calendar",
    list: "List",
    loading: "Loading...",
    searchCountry: "Search country...",
    prev: "← Previous",
    next: "Next →",
    noData: "No holidays",
    noCountry: "No country found",
    showing: (start: number, end: number, total: number) =>
      `Showing ${start}-${end} of ${total} items`,
  } as const;
}

export function calendarButtonText(language: "TH" | "EN") {
  if (language === "TH") {
    return { today: "วันนี้", month: "เดือน", week: "สัปดาห์", day: "วัน", list: "รายการ" } as const;
  }
  return { today: "Today", month: "Month", week: "Week", day: "Day", list: "List" } as const;
}


