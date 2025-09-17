import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const amount = Number(formData.get("amount") || 0);
  const product = String(formData.get("product") || "");

  const contractNumber =
    "CONTRACT_" +
    Date.now() +
    "_" +
    Math.floor(Math.random() * 1e12).toString(36);

  const f = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  const parts = f.formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value || "";
  const completedAt = `${get("year")}. ${get("month")}. ${get("day")}. ${get(
    "dayPeriod"
  )} ${get("hour")}:${get("minute")}:${get("second")}`;

  const payload = { amount, product, contractNumber, completedAt };

  // ✅ Redirect 응답 객체 생성
  const url = new URL("/products/f1/complete", request.url);
  const res = NextResponse.redirect(url, { status: 303 });

  // ✅ 쿠키는 여기서 set
  res.cookies.set({
    name: "completePayload",
    value: encodeURIComponent(JSON.stringify(payload)),
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/products/f1/complete",
    maxAge: 60 * 5,
  });

  return res;
}
