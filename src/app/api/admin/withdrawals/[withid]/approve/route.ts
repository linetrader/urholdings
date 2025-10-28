// /src/app/api/admin/orders/[orderId]/approve/route.ts
export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  _req: Request,
  { params }: { params: { orderId: string } }
) {
  const { orderId } = params;

  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1) 주문 승인
      const order = await tx.order.update({
        where: { id: orderId },
        data: { status: "APPROVED", approvedAt: new Date() },
        select: {
          id: true,
          userId: true,
          approvedAt: true,
          totalCents: true,
          items: { select: { productId: true }, take: 1 },
        },
      });
      const productId = order.items[0]?.productId;
      if (!productId) throw new Error("NO_PRODUCT");

      // 2) 상품 기간
      const product = await tx.product.findUnique({
        where: { id: productId },
        select: { stoppedAt: true, termDays: true },
      });
      if (!product) throw new Error("PRODUCT_NOT_FOUND");

      const start = order.approvedAt ?? new Date();
      const end =
        product.stoppedAt ??
        (product.termDays
          ? new Date(start.getTime() + product.termDays * 86_400_000)
          : new Date("9999-12-31T00:00:00Z"));

      // 3) 포지션 생성
      const pos = await tx.userPosition.create({
        data: {
          userId: order.userId,
          productId,
          amount: 0,
          availableKrw: 0,
          quantity: 0,
          startDate: start,
          endDate: end,
        },
        select: { id: true },
      });

      // 4) 히스토리 기록: 반드시 positionId 포함
      const historyDeposit = {
        userId: order.userId,
        productId,
        positionId: pos.id, // ✅ 추가
        kind: "DEPOSIT",
        status: "COMPLETED",
        amount: String(Number(order.totalCents ?? 0)),
        quantity: null,
        currency: "KRW",
        memo: "주문 승인(원금 입금 확정)",
        processedAt: new Date(),
        externalRef: order.id,
      } satisfies Parameters<typeof tx.history.create>[0]["data"];

      await tx.history.create({ data: historyDeposit });

      return {
        ok: true as const,
        orderId: order.id,
        productId,
        positionId: pos.id, // ✅ 응답에도 포함
        principal: Math.max(0, Number(order.totalCents ?? 0)),
      };
    });

    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "APPROVE_FAILED";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
