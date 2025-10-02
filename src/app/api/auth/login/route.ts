// src/app/api/auth/login/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";

function assertJwtSecret(): string {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) throw new Error("JWT_SECRET missing or too short");
  return s;
}

async function passwordMatches(input: string, stored: string) {
  if (stored?.startsWith("$2")) return bcrypt.compare(input, stored); // 해시
  return input === stored; // 평문
}

export async function POST(req: Request) {
  try {
    const parsed = LoginSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const pw = parsed.data.password;

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        passwordHash: true,
        role: true,
      },
    });
    if (!user?.passwordHash) {
      return NextResponse.json(
        { ok: false, error: "INVALID_CREDENTIALS" },
        { status: 401 }
      );
    }

    const ok = await passwordMatches(pw, user.passwordHash);
    if (!ok) {
      return NextResponse.json(
        { ok: false, error: "INVALID_CREDENTIALS" },
        { status: 401 }
      );
    }

    // 첫 로그인 시 평문 → 해시로 업그레이드
    if (!user.passwordHash.startsWith("$2")) {
      const newHash = await bcrypt.hash(pw, 12);
      await prisma.user.update({
        where: { id: user.id },
        data: { passwordHash: newHash },
      });
    }

    const token = jwt.sign(
      {
        sub: String(user.id),
        email: user.email,
        name: user.name,
        role: user.role,
      },
      assertJwtSecret(),
      {
        expiresIn: "7d",
        audience: "app",
        ...(process.env.JWT_ISSUER ? { issuer: process.env.JWT_ISSUER } : {}),
      }
    );

    const isProd = process.env.NODE_ENV === "production";
    const res = NextResponse.json(
      {
        ok: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      { status: 200 }
    );
    res.cookies.set(COOKIE, token, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
