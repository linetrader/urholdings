// src/app/api/auth/me/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify, type JWTVerifyOptions } from "jose";
import { prisma } from "@/lib/prisma";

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

async function fetchProfile(id: string) {
  const u = await prisma.user.findUnique({
    where: { id },
    select: { name: true, email: true, phone: true, dob: true, address: true },
  });
  if (!u) return null;
  return {
    name: u.name,
    email: u.email,
    phone: u.phone,
    dob: u.dob ? u.dob.toISOString().slice(0, 10) : null,
    address: u.address ?? "정보없음",
  };
}

export async function GET(req: Request) {
  try {
    // 1) 미들웨어 헤더 우선
    const idH = req.headers.get("x-user-id") || undefined;
    const nameH = req.headers.get("x-user-name");
    const emailH = req.headers.get("x-user-email");
    const nameH2 = nameH
      ? (() => {
          try {
            return decodeURIComponent(nameH);
          } catch {
            return nameH;
          }
        })()
      : undefined;
    const emailH2 = emailH
      ? (() => {
          try {
            return decodeURIComponent(emailH);
          } catch {
            return emailH;
          }
        })()
      : undefined;

    if (idH) {
      const prof = await fetchProfile(idH);
      return NextResponse.json({
        ok: true,
        user: {
          id: idH,
          name: prof?.name ?? nameH2,
          email: prof?.email ?? emailH2,
          phone: prof?.phone ?? null,
          dob: prof?.dob ?? null,
          address: prof?.address ?? "정보없음",
        },
      });
    }

    // 2) 쿠키 JWT 검증
    const jar = await cookies();
    const token = jar.get(COOKIE)?.value;
    if (!token) return NextResponse.json({ ok: true, user: null });

    const { payload } = await jwtVerify(token, getSecret(), VERIFY_OPTS);
    const id =
      (typeof payload.userId === "string" && payload.userId) ||
      (typeof payload.sub === "string" && payload.sub) ||
      "";
    if (!id) return NextResponse.json({ ok: true, user: null });

    const prof = await fetchProfile(id);
    return NextResponse.json({
      ok: true,
      user: {
        id,
        name:
          prof?.name ??
          (typeof payload.name === "string" ? payload.name : undefined),
        email:
          prof?.email ??
          (typeof payload.email === "string" ? payload.email : undefined),
        phone: prof?.phone ?? null,
        dob: prof?.dob ?? null,
        address: prof?.address ?? "정보없음",
      },
    });
  } catch {
    return NextResponse.json({ ok: true, user: null });
  }
}
