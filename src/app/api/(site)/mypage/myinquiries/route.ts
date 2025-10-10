export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

// 표시용 라벨 매핑
const TYPE_MAP = {
  PRODUCT: "상품 문의",
  GENERAL: "회원 문의",
  WITHDRAW: "출금 문의",
  DEPOSIT: "입금 문의",
  BILLING: "결제 문의",
  TECH: "기술 문의",
  OTHER: "기타 문의",
} as const;

const STATUS_MAP = {
  OPEN: "접수",
  IN_PROGRESS: "처리중",
  RESOLVED: "완료",
  REJECTED: "반려",
} as const;

type DbType = keyof typeof TYPE_MAP;
type DbStatus = keyof typeof STATUS_MAP;

type InquiryItem = {
  id: string;
  createdAt: string;
  type: string;
  title: string;
  content: string;
  status: string;
};

export async function GET() {
  // 인증 확인
  const me = await getSessionUser();
  if (!me) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  try {
    // 데이터 조회
    const rows = await prisma.supportInquiry.findMany({
      where: { userId: me.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        createdAt: true,
        type: true,
        title: true,
        content: true,
        status: true,
      },
    });

    // 변환
    const items: InquiryItem[] = rows.map((r) => ({
      id: r.id,
      createdAt: r.createdAt.toISOString(),
      type: TYPE_MAP[r.type as DbType] ?? "기타 문의",
      title: r.title,
      content: r.content,
      status: STATUS_MAP[r.status as DbStatus] ?? "접수",
    }));

    const res = NextResponse.json({ ok: true, items }, { status: 200 });
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
