import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

const H48 = 48 * 60 * 60 * 1000;

export async function POST(
  req: Request,
  { params }: { params: { orderid: string } } // ✅ 여기를 꼭 orderid로
) {
  const userId = await requireUserId(req);
  const orderId = params.orderid; // ✅ 이름 통일

  const order = await prisma.order.findFirst({
    where: { id: orderId, userId }, // ✅ id + userId 모두 필터
    select: {
      id: true,
      status: true,
      createdAt: true,
      paidAt: true,
      cancelYn: true,
    },
  });

  if (!order) {
    console.error("❌ 주문을 찾을 수 없습니다:", orderId);
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }

  console.log("🧩 [취소 요청 확인]", order);

  if (order.cancelYn) {
    return NextResponse.json({ error: "ALREADY_CANCELED" }, { status: 400 });
  }

  if (order.status !== "PENDING") {
    return NextResponse.json(
      { error: `NOT_CANCELABLE (${order.status})` },
      { status: 400 }
    );
  }

  if (order.paidAt) {
    return NextResponse.json({ error: "PAID_ALREADY" }, { status: 400 });
  }

  const now = new Date();
  const due = new Date(order.createdAt.getTime() + H48);

  if (now >= due) {
    await prisma.order.update({
      where: { id: orderId },
      data: {
        status: "CANCELED",
        cancelYn: true,
        cancelAt: now,
        cancelBy: userId,
      },
    });
    return NextResponse.json({ ok: true, autoCanceled: true });
  }

  await prisma.order.update({
    where: { id: orderId },
    data: {
      status: "CANCELED",
      cancelYn: true,
      cancelAt: now,
      cancelBy: userId,
    },
  });

  return NextResponse.json({ ok: true });
}
