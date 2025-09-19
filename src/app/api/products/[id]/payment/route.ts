// src/app/api/products/[id]/payment/route.ts
import { NextResponse } from "next/server";
import { getDraft /*, finalizeOrder */ } from "@/lib/db";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const form = await request.formData();

  // 1) draft 우선
  const aid = String(form.get("aid") || "");
  const draft = aid ? await getDraft(aid) : null;
  const amount = draft?.amount ?? Number(form.get("amount") || 0);

  if (!amount || amount <= 0) {
    return new NextResponse("금액 정보가 없습니다.", { status: 400 });
  }

  //   // (선택) 개인정보도 읽어 DB 저장시 사용
  //   const name = String(form.get("name") || "");
  //   const birth = String(form.get("birth") || "");
  //   const email = String(form.get("email") || "");
  //   const phone = String(form.get("phone") || "");
  //   const address = String(form.get("address") || "");

  // await finalizeOrder({ productId: params.id, amount, name, birth, email, phone, address });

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

  const payload = { amount, product: params.id, contractNumber, completedAt };

  const res = NextResponse.redirect(
    new URL(`/products/${params.id}/complete`, request.url),
    303
  );
  res.cookies.set({
    name: "completePayload",
    value: encodeURIComponent(JSON.stringify(payload)),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: `/products/${params.id}/complete`,
    maxAge: 60 * 5,
  });

  return res;
}
