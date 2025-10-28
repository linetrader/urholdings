// src/app/api/admin/withdrawals/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type AdminStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "CANCELED"
  | "COMPLETED"
  | "ALL";
type Action = "approve" | "reject" | "cancel" | "complete";

// 안전 숫자
const i = (v: unknown) => Math.max(0, Math.trunc(Number(v ?? 0)));
const toDate = (s: string | null) =>
  s ? (isNaN(new Date(s).getTime()) ? undefined : new Date(s)) : undefined;

type WRFindManyArgs = NonNullable<
  Parameters<typeof prisma.withdrawRequest.findMany>[0]
>;
type WRWhere = NonNullable<WRFindManyArgs["where"]>;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const status = (url.searchParams.get("status") ?? "PENDING") as AdminStatus;
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
  const size = Math.min(
    100,
    Math.max(1, Number(url.searchParams.get("size") ?? 20))
  );
  const from = toDate(url.searchParams.get("from"));
  const to = toDate(url.searchParams.get("to"));
  const q = (url.searchParams.get("q") ?? "").trim();

  const where: WRWhere = {};
  if (status !== "ALL") where.status = status;
  if (from || to) {
    const createdFilter: { gte?: Date; lte?: Date } = {};
    if (from) createdFilter.gte = from;
    if (to) createdFilter.lte = to;
    where.createdAt = createdFilter;
  }
  if (q) {
    where.OR = [
      { user: { name: { contains: q } } },
      { user: { email: { contains: q } } },
      { product: { name: { contains: q } } },
    ];
  }

  const [total, itemsRaw] = await prisma.$transaction([
    prisma.withdrawRequest.count({ where }),
    prisma.withdrawRequest.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * size,
      take: size,
      select: {
        id: true,
        createdAt: true,
        approvedAt: true,
        rejectedAt: true,
        canceledAt: true,
        completedAt: true,
        // 스냅샷은 Decimal
        beforeAmount: true,
        afterAmount: true,
        amount: true,
        fee: true,
        receive: true,
        status: true,
        user: { select: { id: true, name: true, email: true } },
        product: { select: { id: true, name: true } },
        userId: true,
        productId: true,
        positionId: true,
      },
    }),
  ]);

  const items = itemsRaw.map((w) => {
    const amt = i(w.amount);
    const fee = i(w.fee);
    const totalDeduct = amt + fee;

    const beforeSnap = w.beforeAmount ? Number(w.beforeAmount) : null;
    const afterSnap = w.afterAmount ? Number(w.afterAmount) : null;

    // 표시용 afterBalance: 승인/완료면 스냅샷 우선, 없으면 계산
    const afterBalance =
      w.status === "APPROVED" || w.status === "COMPLETED"
        ? afterSnap ??
          (beforeSnap !== null ? Math.max(0, beforeSnap - totalDeduct) : null)
        : null;

    return {
      ...w,
      datetime: w.createdAt.toISOString(),
      totalDeduct,
      afterBalance,
      productName: w.product?.name ?? "",
    };
  });

  return NextResponse.json(
    { ok: true, page, size, total, items },
    { headers: { "Cache-Control": "no-store" } }
  );
}

type ApproveResult = {
  before: number;
  requested: number;
  fee: number;
  after: number;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      id?: string;
      action?: Action;
      reason?: string;
    };
    const id = body.id ?? "";
    const action = (body.action ?? "approve") as Action;
    if (!id)
      return NextResponse.json(
        { ok: false, error: "MISSING_ID" },
        { status: 400 }
      );

    // 승인
    if (action === "approve") {
      const result = await prisma.$transaction(
        async (tx): Promise<ApproveResult> => {
          const w = await tx.withdrawRequest.findUnique({
            where: { id },
            select: {
              id: true,
              status: true,
              userId: true,
              productId: true,
              positionId: true,
              amount: true,
              fee: true,
              beforeAmount: true,
            },
          });
          if (!w || w.status !== "PENDING") throw new Error("INVALID_STATUS");
          if (!w.positionId) throw new Error("MISSING_POSITION");

          const requested = i(w.amount);
          const fee = i(w.fee);
          const totalDeduct = requested + fee;
          if (totalDeduct <= 0) throw new Error("INVALID_AMOUNT");

          // 포지션은 id로 직접 갱신
          const pos = await tx.userPosition.findUnique({
            where: { id: w.positionId },
            select: { availableKrw: true },
          });
          const before = i(pos?.availableKrw);
          if (before < totalDeduct) throw new Error("INSUFFICIENT_BALANCE");
          const after = before - totalDeduct;

          await tx.userPosition.update({
            where: { id: w.positionId },
            data: { availableKrw: after },
          });

          await tx.withdrawRequest.update({
            where: { id: w.id },
            data: {
              status: "APPROVED",
              receive: requested,
              approvedAt: new Date(),
              // 스냅샷 없는 기존 건 보정
              beforeAmount: w.beforeAmount ?? before,
              afterAmount: after,
              updatedAt: new Date(),
            },
          });

          await tx.history.create({
            data: {
              userId: w.userId,
              productId: w.productId,
              positionId: w.positionId, // ✅ 이제 정식 저장
              kind: "WITHDRAW",
              status: "COMPLETED",
              amount: String(-totalDeduct), // Decimal은 문자열 권장
              quantity: null,
              currency: "KRW",
              memo: `수익금 출금 승인 (입금: ${requested.toLocaleString(
                "ko-KR"
              )}, 수수료: ${fee.toLocaleString("ko-KR")})`,
              processedAt: new Date(),
              externalRef: w.id,
            },
          });

          return { before, requested, fee, after };
        }
      );

      return NextResponse.json({ ok: true, action: "approve", ...result });
    }

    // 거절/취소
    if (action === "reject" || action === "cancel") {
      const nextStatus = action === "reject" ? "REJECTED" : "CANCELED";
      await prisma.withdrawRequest.update({
        where: { id },
        data: {
          status: nextStatus,
          rejectedAt: action === "reject" ? new Date() : undefined,
          canceledAt: action === "cancel" ? new Date() : undefined,
          updatedAt: new Date(),
        },
      });
      return NextResponse.json({ ok: true, action });
    }

    // 지급 완료 처리
    if (action === "complete") {
      const w = await prisma.withdrawRequest.findUnique({
        where: { id },
        select: { status: true },
      });
      if (!w || w.status !== "APPROVED") throw new Error("INVALID_STATUS");
      await prisma.withdrawRequest.update({
        where: { id },
        data: {
          status: "COMPLETED",
          completedAt: new Date(),
          updatedAt: new Date(),
        },
      });
      return NextResponse.json({ ok: true, action: "complete" });
    }

    return NextResponse.json(
      { ok: false, error: "INVALID_ACTION" },
      { status: 400 }
    );
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "SERVER_ERROR";
    const code =
      msg === "INVALID_STATUS"
        ? 409
        : msg === "INSUFFICIENT_BALANCE" ||
          msg === "INVALID_AMOUNT" ||
          msg === "MISSING_POSITION"
        ? 400
        : 500;
    return NextResponse.json({ ok: false, error: msg }, { status: code });
  }
}
