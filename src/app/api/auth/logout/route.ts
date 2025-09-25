import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";

export async function POST(req: Request) {
  // 요청 프로토콜에 맞춰 secure 설정(삭제에도 일치시키는 편이 안전)
  const proto =
    req.headers.get("x-forwarded-proto") ||
    new URL(req.url).protocol.replace(":", "");
  const secure = proto === "https";

  const jar = await cookies();
  jar.set({
    name: COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure,
    maxAge: 0,
    expires: new Date(0),
  });

  return NextResponse.json({ ok: true });
}
