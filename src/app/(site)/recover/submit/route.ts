import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const fd = await request.formData();
  const name = String(fd.get("name") || "");
  const email = String(fd.get("email") || "");

  // 실제 서비스에서는 DB 조회
  const foundId = email.split("@")[0] || "user1234";
  const masked = foundId.slice(0, 3) + "***";

  const url = new URL("/account/recover-id/result", request.url);
  url.searchParams.set("name", name);
  url.searchParams.set("maskedId", masked);

  return NextResponse.redirect(url, { status: 303 });
}
