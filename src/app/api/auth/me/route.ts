import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify, type JWTVerifyOptions } from "jose";

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";

function getSecret(): Uint8Array {
  const s = process.env.JWT_SECRET || "";
  if (s.length < 16) throw new Error("JWT_SECRET too short");
  return new TextEncoder().encode(s);
}
const VERIFY_OPTS: JWTVerifyOptions = {
  algorithms: ["HS256"],
  audience: "app",
  ...(process.env.JWT_ISSUER ? { issuer: process.env.JWT_ISSUER } : {}),
};

export async function GET(req: Request) {
  try {
    // 1) 미들웨어 헤더 우선 사용
    const idH = req.headers.get("x-user-id");

    // ★ 인코딩된 값 복원
    const nameRaw = req.headers.get("x-user-name");
    const nameH =
      nameRaw && nameRaw.length ? decodeURIComponent(nameRaw) : undefined;

    const emailRaw = req.headers.get("x-user-email");
    const emailH =
      emailRaw && emailRaw.length ? decodeURIComponent(emailRaw) : undefined;

    if (idH) {
      return NextResponse.json({
        ok: true,
        user: { id: idH, email: emailH, name: nameH },
      });
    }

    // 2) 쿠키 직접 검증
    const jar = await cookies();
    const token = jar.get(COOKIE)?.value;
    if (!token) return NextResponse.json({ ok: true, user: null });

    const { payload } = await jwtVerify(token, getSecret(), VERIFY_OPTS);
    const id =
      (typeof payload.userId === "string" && payload.userId) ||
      (typeof payload.sub === "string" && payload.sub) ||
      "";
    if (!id) return NextResponse.json({ ok: true, user: null });

    const email = typeof payload.email === "string" ? payload.email : undefined;
    const name = typeof payload.name === "string" ? payload.name : undefined;

    return NextResponse.json({ ok: true, user: { id, email, name } });
  } catch {
    return NextResponse.json({ ok: true, user: null });
  }
}
