// src/app/api/(site)/order/[orderId]/route.ts
// GET /api/order/:orderId
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

export async function GET(
  _req: NextRequest,
  { params }: { params: { orderId: string } }
) {
  const cookieStore = await cookies(); // 버전에 따라 sync면 await 제거
  const userId = cookieStore.get("userId")?.value;
  if (!userId) {
    return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  }

  const order = await prisma.order.findFirst({
    where: { id: params.orderId, userId },
    include: { items: true },
  });
  if (!order) {
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }

  // bigint/Decimal 대비: JSON 직렬화 안전하게 변환
  const safe = JSON.parse(
    JSON.stringify(order, (_k, v) => (typeof v === "bigint" ? Number(v) : v))
  );

  return NextResponse.json(safe);
}
