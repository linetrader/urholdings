// src/app/api/(site)/mypage/mywithdrawals/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

type UiStatus = "진행중" | "완료" | "취소" | "반려" | "만료" | "중단";

const statusMap: Record<string, UiStatus> = {
  PENDING: "진행중",
  APPROVED: "완료",
  COMPLETED: "완료",
  REJECTED: "반려",
  CANCELED: "취소",
  CONTRACT_EXPIRED: "만료",
  STOPPED: "중단",
};

const toNum = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);

export async function GET(req: Request) {
  try {
    const userId = await requireUserId(req);
    if (!userId) {
      return NextResponse.json(
        { ok: false, items: [], error: "UNAUTHORIZED" },
        { status: 401 }
      );
    }

    // 스냅샷 컬럼 선택 제거
    const rows = await prisma.withdrawRequest.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        createdAt: true,
        amount: true,
        receive: true,
        status: true,
        productId: true,
        product: { select: { name: true } },
      },
    });

    if (rows.length === 0) {
      return new NextResponse(null, {
        status: 204,
        headers: { "Cache-Control": "no-store" },
      });
    }

    const productIds = Array.from(new Set(rows.map((r) => r.productId)));
    const positions =
      productIds.length === 0
        ? []
        : await prisma.userPosition.findMany({
            where: { userId, productId: { in: productIds } },
            select: { productId: true, amount: true },
          });

    const currentByPid = new Map(
      positions.map((p) => [p.productId, toNum(p.amount)])
    );

    const items = rows.map((r) => {
      const ui =
        statusMap[String(r.status ?? "PENDING").toUpperCase()] ?? "진행중";

      const current = currentByPid.get(r.productId) ?? 0;
      const out = Math.abs(toNum(r.receive ?? r.amount));
      const balance = ui === "완료" ? Math.max(current - out, 0) : current;

      return {
        id: r.id,
        datetime: r.createdAt.toISOString().replace("T", " ").slice(0, 19),
        type: "출금" as const,
        product: r.product?.name ?? "상품",
        memo: "수익금 출금요청",
        amount: -out,
        balance,
        status: ui,
        productId: r.productId,
      };
    });

    return NextResponse.json(
      { ok: true, items },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (e) {
    console.error("[withdrawals] GET failed", e);
    return NextResponse.json(
      { ok: false, items: [], error: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
