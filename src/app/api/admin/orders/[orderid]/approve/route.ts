//src/app/api/admin/orders/[orderId]/approve/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { OrderStatus } from "@/generated/prisma";

type Ctx = { params: Promise<{ orderId: string }> };

export async function POST(_req: Request, { params }: Ctx) {
  const { orderId } = await params;

  console.log("x-admin-id =", _req.headers.get("x-admin-id"));
  // 임시 어드민 인증: 헤더 필수
  const adminId = _req.headers.get("x-admin-id") ?? "";
  if (!adminId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  // 주문 조회
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      status: { not: "CANCELED" }, // 👈 where 안으로 이동
    },
    select: { id: true, status: true },
  });

  if (!order) {
    return NextResponse.json(
      { ok: false, error: "ORDER_NOT_FOUND" },
      { status: 404 }
    );
  }

  if (order.status === "APPROVED") {
    return NextResponse.json(
      { ok: true, code: "ALREADY_APPROVED" },
      { status: 200 }
    );
  }
  if (order.status === "CANCELED" || order.status === "REJECTED") {
    return NextResponse.json(
      { ok: false, error: "CANNOT_APPROVE" },
      { status: 409 }
    );
  }

  const now = new Date();

  const updated = await prisma.order.update({
    where: { id: orderId },
    data: {
      status: OrderStatus.APPROVED,
      approvedAt: now,
      approvedBy: adminId,
      paidAt: now, // 입금 확인과 승인 동시 처리
      completedAt: now, // 완료 시간도 동일 기준
    },
    select: {
      id: true,
      status: true,
      approvedAt: true,
      approvedBy: true,
      paidAt: true,
      completedAt: true,
    },
  });

  return NextResponse.json({ ok: true, order: updated }, { status: 200 });
}
