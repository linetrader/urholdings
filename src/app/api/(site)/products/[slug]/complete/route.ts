export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { slug } = await params;
  const userId = await requireUserId();

  // 1) 쿠키 우선
  const jar = await cookies();
  const raw = jar.get(`last_complete_${slug}`)?.value;
  if (raw) {
    try {
      const v = JSON.parse(raw);
      return NextResponse.json({
        ok: true,
        contractNo: v.contractNumber,
        product: v.product,
        amount: v.amount,
        completedAt: v.completedAt,
      });
    } catch {}
  }

  // 2) DB 폴백
  const product = await prisma.product.findUnique({
    where: { slug },
    select: { id: true, name: true },
  });
  if (!product)
    return NextResponse.json(
      { ok: false, code: "PRODUCT_NOT_FOUND" },
      { status: 404 }
    );

  const item = await prisma.orderItem.findFirst({
    where: { productId: product.id, order: { userId } },
    orderBy: { createdAt: "desc" },
    include: { order: true },
  });
  if (!item)
    return NextResponse.json(
      { ok: false, code: "ORDER_NOT_FOUND" },
      { status: 404 }
    );

  return NextResponse.json({
    ok: true,
    contractNo: item.order.contractNo,
    product: item.productNameSnapshot ?? product.name,
    amount: item.order.totalCents,
    completedAt:
      (item.order.completedAt ?? item.order.createdAt).toISOString() ?? null,
  });
}
