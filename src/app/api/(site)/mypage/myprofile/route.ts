// src/app/api/mypage/myprofile/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";

function getSecret() {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) throw new Error("JWT_SECRET missing or too short");
  return s;
}

export async function GET() {
  try {
    const cookieStore = await cookies(); // ✅ await
    const token = cookieStore.get(COOKIE)?.value; // ✅ 사용
    if (!token) return NextResponse.json({ ok: false }, { status: 401 });

    const opts: jwt.VerifyOptions = {
      audience: "app",
      ...(process.env.JWT_ISSUER ? { issuer: process.env.JWT_ISSUER } : {}),
    };
    const payload = jwt.verify(token, getSecret(), opts) as { sub: string };

    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: {
        name: true,
        email: true,
        phone: true,
        referralCode: true,
        dob: true,
        address: true,
        addressDetail: true,
        postcode: true,
      },
    });
    if (!user) return NextResponse.json({ ok: false }, { status: 404 });

    return NextResponse.json({
      ok: true,
      user: {
        ...user,
        dob: user.dob ? user.dob.toISOString().slice(0, 10) : null,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }
}
