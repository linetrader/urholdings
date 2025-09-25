import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = LoginSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    const lowerEmail = email.toLowerCase().trim();

    // 1) 사용자 조회
    const user = await prisma.user.findUnique({
      where: { email: lowerEmail },
      select: { id: true, email: true, passwordHash: true, name: true },
    });
    if (!user)
      return NextResponse.json(
        { ok: false, error: "INVALID_CREDENTIALS" },
        { status: 401 }
      );

    // 2) 비밀번호 검증 (bcrypt 또는 평문)
    const v = user.passwordHash;
    const ok =
      typeof v === "string" && v.startsWith("$2")
        ? await bcrypt.compare(password, v)
        : password === v;
    if (!ok)
      return NextResponse.json(
        { ok: false, error: "INVALID_CREDENTIALS" },
        { status: 401 }
      );

    // 3) JWT 발급: 미들웨어와 동일 옵션(audience/issuer) + name/email 포함
    const token = jwt.sign(
      { sub: String(user.id), email: user.email, name: user.name },
      process.env.JWT_SECRET!, // >=16자
      {
        expiresIn: "7d",
        audience: "app",
        ...(process.env.JWT_ISSUER ? { issuer: process.env.JWT_ISSUER } : {}),
      }
    );

    // 4) 쿠키 저장: http면 secure=false, https면 secure=true
    const proto =
      req.headers.get("x-forwarded-proto") ||
      new URL(req.url).protocol.replace(":", ""); // "http" | "https"
    const secure = proto === "https";

    const res = NextResponse.json(
      { ok: true, user: { id: user.id, email: user.email, name: user.name } },
      { status: 200 }
    );
    res.cookies.set(COOKIE, token, {
      httpOnly: true,
      secure, // ← 핵심: 프로토콜에 맞춤
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
