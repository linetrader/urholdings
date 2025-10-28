//src/app/api/(site)/mypage/myorders/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";
import type { Prisma } from "@/lib/prisma";

const H48 = 48 * 60 * 60 * 1000; // 48시간(ms)

const isUuid = (v: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    v
  );

const parseStart = (s: string): Date | null => {
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
};
const parseEnd = (s: string): Date | null => {
  if (!s) return null;
  const fixed = s.includes("T") ? s : `${s}T23:59:59`;
  const d = new Date(fixed);
  return Number.isNaN(d.getTime()) ? null : d;
};

type KoStatus = "대기" | "승인" | "거절" | "취소";
type ApiStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELED";

export async function GET(req: Request) {
  const userId = await requireUserId(req);
  const url = new URL(req.url);

  // 1) 만료된 PENDING 주문 자동취소(지연 정리)
  const now = new Date();
  await prisma.order.updateMany({
    where: {
      userId,
      status: "PENDING",
      createdAt: { lt: new Date(now.getTime() - H48) },
    },
    data: { status: "CANCELED" },
  });

  // 단일 주문일(우선 적용)
  const orderDateStr = url.searchParams.get("orderDate") ?? "";

  const startStr = url.searchParams.get("start") ?? "";
  const endStr = url.searchParams.get("end") ?? "";
  const q = (url.searchParams.get("q") ?? "").trim();
  const statusKo = (url.searchParams.get("status") ?? "전체") as
    | KoStatus
    | "전체";

  const filters: Prisma.OrderWhereInput[] = [{ userId }];

  if (orderDateStr) {
    // KST 자정~익일 자정 직전
    const kstStart = new Date(`${orderDateStr}T00:00:00+09:00`);
    const kstEnd = new Date(`${orderDateStr}T00:00:00+09:00`);
    kstEnd.setDate(kstEnd.getDate() + 1);
    filters.push({ createdAt: { gte: kstStart, lt: kstEnd } });
  } else {
    const start = parseStart(startStr);
    if (start) filters.push({ createdAt: { gte: start } });
    const end = parseEnd(endStr);
    if (end) filters.push({ createdAt: { lte: end } });
  }

  if (statusKo !== "전체") {
    const map: Record<KoStatus, ApiStatus> = {
      대기: "PENDING",
      승인: "APPROVED",
      거절: "REJECTED",
      취소: "CANCELED",
    };
    filters.push({ status: map[statusKo] });
  }

  if (q) {
    const orConds: Prisma.OrderWhereInput[] = [
      { contractNo: { contains: q, mode: "insensitive" } },
      {
        items: {
          some: { productNameSnapshot: { contains: q, mode: "insensitive" } },
        },
      },
    ];
    if (isUuid(q)) orConds.push({ id: q });
    filters.push({ OR: orConds });
  }

  const orders = await prisma.order.findMany({
    where: { AND: filters },
    orderBy: { createdAt: "desc" },
    include: { items: { select: { productNameSnapshot: true }, take: 1 } },
  });

  const rows = orders.map((o) => {
    const due = new Date(o.createdAt.getTime() + H48); // 주문시각 +48h
    const statusText: KoStatus =
      o.status === "APPROVED"
        ? "승인"
        : o.status === "REJECTED"
        ? "거절"
        : o.status === "CANCELED"
        ? "취소"
        : "대기";

    // 마감 전 + 미승인(PENDING) → 취소 버튼 노출 가능
    const canCancel = o.status === "PENDING" && now < due;

    return {
      id: o.id,
      datetime: o.createdAt.toISOString(), // 기존 포맷 유지
      product: o.items[0]?.productNameSnapshot ?? "(상품 없음)",
      total: o.totalCents ?? 0,
      status: statusText,
      paymentDue: due.toISOString(), // 정확한 +48h
      // ✅ 승인=입금완료
      approvedAt: o.approvedAt ? o.approvedAt.toISOString() : null,
      // ✅ 구 UI 호환(입금완료 칸이 paidAt을 보던 경우)
      paidAt: o.approvedAt ? o.approvedAt.toISOString() : null,
      memo: null as string | null,
      canCancel, // 👈 프론트에서 버튼 표시 용도
    };
  });

  const res = NextResponse.json(rows, { status: 200 });
  res.headers.set("Cache-Control", "no-store");
  return res;
}
