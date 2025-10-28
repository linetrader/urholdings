// src/app/api/(site)/order/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
export const dynamic = "force-dynamic";
export const revalidate = 0;

// 로컬 유니온(Prisma 타입 의존 X)
type OrderStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELED";
const ORDER_STATUSES = ["PENDING", "APPROVED", "REJECTED", "CANCELED"] as const;

function toKRW(val: number | bigint | string | { toString(): string }) {
  let n: number;
  if (typeof val === "number") n = val;
  else if (typeof val === "bigint") n = Number(val);
  else if (typeof val === "string") n = Number(val);
  else n = Number(val?.toString?.() ?? 0);
  return n.toLocaleString("ko-KR");
}
function statusLabel(s: OrderStatus) {
  switch (s) {
    case "PENDING":
      return "대기";
    case "APPROVED":
      return "승인";
    case "CANCELED":
      return "취소";
    default:
      return "반려";
  }
}

export async function GET(req: NextRequest) {
  // next/headers cookies()는 버전에 따라 Promise — 반드시 await
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  if (!userId)
    return NextResponse.json({ items: [], total: 0, page: 1, pageSize: 10 });

  const sp = (req.nextUrl ?? new URL(req.url)).searchParams;
  const statusParam = sp.get("status") as OrderStatus | null;
  const status: OrderStatus | undefined = ORDER_STATUSES.includes(
    (statusParam ?? "") as OrderStatus
  )
    ? (statusParam as OrderStatus)
    : undefined;

  const start = sp.get("start"); // YYYY-MM-DD
  const end = sp.get("end"); // YYYY-MM-DD
  const page = Math.max(1, Number(sp.get("page") ?? "1") || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, Number(sp.get("pageSize") ?? "10") || 10)
  );

  const createdAt: { gte?: Date; lte?: Date } = {};
  if (start) createdAt.gte = new Date(`${start}T00:00:00.000Z`);
  if (end) createdAt.lte = new Date(`${end}T23:59:59.999Z`);

  // 🔧 Prisma 타입 충돌 회피: where는 안전한 필드만 사용
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = { userId };
  if (start || end) where.createdAt = createdAt;
  if (status) where.status = status;

  const [rawRows, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        items: {
          select: {
            productId: true,
            quantity: true,
            unitPriceCents: true,
            // productNameSnapshot: true, // 스키마에 있으면 주석 해제
          },
        },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.order.count({ where }),
  ]);

  // 🔧 'items' 미존재 타입 오류 회피용 안전 단언(필요 스칼라만 정의)
  type Row = {
    id: string;
    status: OrderStatus;
    totalCents: number | bigint | string;
    paidAt: Date | null;
    paymentDueAt: Date | null;
    createdAt: Date;
    contractNo?: string | null;
    items: Array<{
      productId: string;
      quantity: number;
      unitPriceCents: number | bigint | string;
      productNameSnapshot?: string | null;
    }>;
  };
  const rows = rawRows as unknown as Row[];

  const now = new Date();
  const items = rows.map((o) => {
    const firstName =
      o.items[0]?.productNameSnapshot ??
      (o.items[0] ? `상품 ${o.items[0].productId}` : "");
    const more = o.items.length > 1 ? ` 외 ${o.items.length - 1}건` : "";
    const remark =
      o.status === "PENDING"
        ? o.paymentDueAt && o.paymentDueAt < now
          ? "결제기한 경과"
          : "입금 대기"
        : o.status === "CANCELED"
        ? "48시간 미입금 자동취소"
        : "-";

    return {
      id: o.id,
      productTitle: (firstName + more).trim(),
      total: `₩${toKRW(o.totalCents)}`,
      status: statusLabel(o.status),
      dueAt: o.paymentDueAt,
      paidAt: o.paidAt,
      remark,
      contractNo: o.contractNo ?? null,
      createdAt: o.createdAt,
    };
  });

  return NextResponse.json({ items, total, page, pageSize });
}
