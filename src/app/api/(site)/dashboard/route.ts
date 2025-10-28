// src/app/api/(site)/dashboard/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

type Item = {
  id: string;
  title: string;
  status: "ACTIVE" | "COMING_SOON";
  cover: string;
  desc: string;
  aprBps: number;
  investAmount: number;
  dailyAvgProfit: number;
  totalProfit: number;
  dayChangePct: number;
  progressPct: number;
  raised: number;
  target: number;
};

const PRICE_DIVISOR = 1 as const; // unitPriceCents가 원이면 1

const daysBetween = (a: Date, b: Date) => {
  const d0 = new Date(
    Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate())
  );
  const d1 = new Date(
    Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate())
  );
  return Math.max(0, Math.round((d1.getTime() - d0.getTime()) / 86_400_000));
};

export async function GET(req: Request) {
  const uid = await requireUserId(req);

  // 1) 승인된 내 주문아이템만 직접 필터
  const itemsRaw = await prisma.orderItem.findMany({
    where: {
      order: {
        userId: uid,
        OR: [{ status: "APPROVED" }, { approvedAt: { not: null } }],
      },
    },
    select: {
      productId: true,
      quantity: true,
      unitPriceCents: true,
      createdAt: true,
      order: { select: { approvedAt: true } }, // 승인시각 사용
    },
  });

  const productIds = Array.from(new Set(itemsRaw.map((i) => i.productId)));
  if (productIds.length === 0) return NextResponse.json({ items: [] });

  // 2) 상품 + 공개정보
  const [products, pubs] = await Promise.all([
    prisma.product.findMany({
      where: { id: { in: productIds } },
      orderBy: { displayOrder: "asc" },
      select: { id: true, name: true, description: true },
    }),
    prisma.productPublic.findMany({
      where: { productId: { in: productIds } },
      select: {
        productId: true,
        thumbnailUrl: true,
        aprBps: true,
        saleStartAt: true,
        saleEndAt: true,
        shortDesc: true,
        raisedAmount: true,
        targetAmount: true,
      },
    }),
  ]);
  const pubByPid = new Map<string, (typeof pubs)[number]>(
    pubs.map((p) => [p.productId, p])
  );
  const now = new Date();

  // 3) 카드 데이터 구성
  const items: Item[] = products.map((p) => {
    const pub = pubByPid.get(p.id);
    const aprBps = pub?.aprBps ?? 0;

    const mine = itemsRaw.filter((i) => i.productId === p.id);

    const investAmount = mine.reduce(
      (s, x) => s + Math.floor((x.quantity * x.unitPriceCents) / PRICE_DIVISOR),
      0
    );

    const totalProfit = mine.reduce((s, x) => {
      const since = x.order.approvedAt ?? x.createdAt;
      const d = daysBetween(since, now);
      const principal = Math.floor(
        (x.quantity * x.unitPriceCents) / PRICE_DIVISOR
      );
      return s + Math.floor((principal * aprBps * d) / (10000 * 365));
    }, 0);

    const dailyAvgProfit = mine.reduce((s, x) => {
      const principal = Math.floor(
        (x.quantity * x.unitPriceCents) / PRICE_DIVISOR
      );
      return s + Math.floor((principal * aprBps) / (10000 * 365));
    }, 0);

    let status: "ACTIVE" | "COMING_SOON" = "ACTIVE";
    if (pub?.saleStartAt && pub.saleStartAt > now) status = "COMING_SOON";
    if (pub?.saleEndAt && pub.saleEndAt < now) status = "COMING_SOON";

    const raised = pub?.raisedAmount ?? 0;
    const target = pub?.targetAmount ?? 0;
    const progressPct =
      target > 0 ? Math.min(100, Math.floor((raised * 100) / target)) : 0;

    return {
      id: p.id,
      title: p.name,
      status,
      cover: pub?.thumbnailUrl ?? "/images/placeholder.png",
      desc: pub?.shortDesc ?? p.description,
      aprBps,
      investAmount,
      dailyAvgProfit,
      totalProfit,
      dayChangePct: 0,
      progressPct,
      raised,
      target,
    };
  });

  return NextResponse.json({ items });
}
