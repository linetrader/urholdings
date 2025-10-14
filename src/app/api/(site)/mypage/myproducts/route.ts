// src/app/api/(site)/mypage/myproducts/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";
import type { Prisma } from "@/lib/prisma";
import { OrderStatus as GeneratedOrderStatus } from "@/generated/prisma";

type PrismaOrderStatus =
  (typeof GeneratedOrderStatus)[keyof typeof GeneratedOrderStatus];

export async function GET(req: Request) {
  const userId = await requireUserId(req);
  const url = new URL(req.url);

  const q = (url.searchParams.get("q") ?? "").trim();
  const orderDateStr = url.searchParams.get("orderDate") ?? "";
  const status = (url.searchParams.get("status") ?? "전체").trim();

  // 타입을 명시하고 any 제거
  const filters: Prisma.OrderWhereInput[] = [{ userId }];

  if (q) {
    filters.push({
      OR: [
        { contractNo: { contains: q, mode: "insensitive" } },
        {
          items: {
            some: { productNameSnapshot: { contains: q, mode: "insensitive" } },
          },
        },
      ],
    } as Prisma.OrderWhereInput);
  }

  if (orderDateStr) {
    const start = new Date(`${orderDateStr}T00:00:00+09:00`);
    const end = new Date(`${orderDateStr}T23:59:59+09:00`);
    filters.push({
      approvedAt: { gte: start, lte: end },
    } as Prisma.OrderWhereInput);
  }

  // Prisma에서 생성된 enum 값으로 매핑
  const map: Record<string, PrismaOrderStatus> = {
    대기: GeneratedOrderStatus.PENDING,
    승인: GeneratedOrderStatus.APPROVED,
    거절: GeneratedOrderStatus.REJECTED,
    취소: GeneratedOrderStatus.CANCELED,
  };

  const statusVal: PrismaOrderStatus =
    status === "전체"
      ? GeneratedOrderStatus.APPROVED
      : map[status] ?? GeneratedOrderStatus.APPROVED;

  filters.push({ status: statusVal } as Prisma.OrderWhereInput);

  const orders = await prisma.order.findMany({
    where: { AND: filters },
    orderBy: { approvedAt: "desc" },
    include: {
      items: { select: { productNameSnapshot: true }, take: 1 },
      documents: { select: { fileUrl: true }, take: 1 },
    },
  });

  const rows = orders.map((o) => ({
    id: o.id,
    approvedAt: o.approvedAt?.toISOString() ?? o.createdAt.toISOString(),
    product: o.items[0]?.productNameSnapshot ?? "(상품 없음)",
    total: o.totalCents,
    documentUrl: o.documents[0]?.fileUrl ?? "#",
  }));

  const res = NextResponse.json(rows, { status: 200 });
  res.headers.set("Cache-Control", "no-store");
  return res;
}
