import { NextResponse } from "next/server";

// หมายเหตุ: ไลบรารีนี้ทำงานฝั่งเซิร์ฟเวอร์เท่านั้น
// ใช้ dynamic import เพื่อหลีกเลี่ยงปัญหา ESM/CJS
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const texts: string[] = Array.isArray(body?.texts) ? body.texts : [];
    const to: string = typeof body?.to === "string" ? body.to : "th";

    if (texts.length === 0) {
      return NextResponse.json({ translations: [] });
    }

    const { default: translate } = await import("google-translate-api-x");

    const translations: string[] = await Promise.all(
      texts.map(async (t: string): Promise<string> => {
        try {
          const res = await translate(t || "", { to });
          return (res as { text?: string }).text ?? "";
        } catch {
          return t || "";
        }
      })
    );

    return NextResponse.json({ translations });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: (error as { message?: string })?.message ?? "Translation error" },
      { status: 500 }
    );
  }
}


