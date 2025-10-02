// src/app/api/(site)/mypage/myinquiries/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser } from "@/lib/auth";

const TYPE_MAP = {
  PRODUCT: "상품 문의",
  GENERAL: "회원 문의",
  WITHDRAW: "출금 문의",
  OTHER: "기타 문의",
} as const;

type DbType = keyof typeof TYPE_MAP;

export async function GET() {
  const me = await getAuthUser();
  if (!me)
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );

  const rows = await prisma.supportInquiry.findMany({
    where: { userId: me.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      createdAt: true,
      type: true,
      title: true,
      content: true,
    },
  });

  const items = rows.map((r) => ({
    id: r.id,
    createdAt: r.createdAt.toISOString(),
    type: TYPE_MAP[r.type as DbType] ?? "기타 문의",
    title: r.title,
    content: r.content,
    status: "접수" as const, // 스키마에 status 없으므로 기본값
  }));

  const res = NextResponse.json({ ok: true, items });
  res.headers.set("Cache-Control", "no-store");
  return res;
}
