// src/app/api/products/[slug]/complete/route.ts
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type CookiePayload = {
  orderId?: string;
  contractNumber?: string;
  product?: string;
  amount?: number;
  completedAt?: string;
};

type HasApprovedAt = { approvedAt?: Date | null };

function hasApprovedAt(v: unknown): v is HasApprovedAt {
  return typeof v === "object" && v !== null && "approvedAt" in v;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const raw = req.cookies.get(`last_complete_${slug}`)?.value ?? "";
  let fromCookie: CookiePayload | null = null;
  try {
    fromCookie = raw ? (JSON.parse(raw) as CookiePayload) : null;
  } catch {
    fromCookie = null;
  }

  let completedAtIso: string | undefined;
  let contractNo: string | undefined;
  let productName: string | undefined;
  let amount: number | undefined;

  if (fromCookie?.orderId) {
    const o = await prisma.order.findFirst({
      where: { id: fromCookie.orderId },
      include: { items: { include: { product: true } } },
    });

    if (o) {
      const approvedAt = hasApprovedAt(o) ? o.approvedAt ?? null : null;
      const ts = o.completedAt ?? approvedAt ?? o.contractDate ?? o.createdAt;
      completedAtIso = ts ? ts.toISOString() : undefined;

      contractNo = o.contractNo ?? fromCookie.contractNumber;

      const firstItem = o.items?.[0];
      productName =
        firstItem?.productNameSnapshot ??
        firstItem?.product?.name ??
        fromCookie.product;

      const unitPrice =
        typeof firstItem?.unitPriceCents === "number"
          ? firstItem.unitPriceCents
          : undefined;
      amount =
        unitPrice ??
        (typeof o.totalCents === "number" ? o.totalCents : fromCookie.amount);
    }
  }

  contractNo = contractNo ?? fromCookie?.contractNumber;
  productName = productName ?? fromCookie?.product;
  amount = amount ?? fromCookie?.amount;
  completedAtIso = completedAtIso ?? fromCookie?.completedAt;

  return NextResponse.json({
    ok: true,
    contractNo: contractNo ?? null,
    product: productName ?? null,
    amount: amount ?? null,
    completedAt: completedAtIso ?? null,
  });
}
