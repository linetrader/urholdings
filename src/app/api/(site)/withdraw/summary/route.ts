// src/app/api/(site)/withdraw/summary/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

const RULE = { feeRate: 0.03 as const, dailyLimit: 3 as const };
type Unit = "KRW" | "DOGE" | "VAST";

type PayoutAccountRow = {
  id: string;
  bank: string;
  account: string;
  holder: string;
  isDefault: boolean;
};
type PayoutAccountSelect = {
  id: true;
  bank: true;
  account: true;
  holder: true;
  isDefault: true;
};

async function getPayoutAccountsSafe(
  userId: string
): Promise<PayoutAccountRow[]> {
  type FindManySig = (args: {
    where: { userId: string };
    select: PayoutAccountSelect;
    orderBy: Array<
      { isDefault: "asc" | "desc" } | { createdAt: "asc" | "desc" }
    >;
  }) => Promise<PayoutAccountRow[]>;
  const pa = (
    prisma as unknown as { payoutAccount?: { findMany: FindManySig } }
  ).payoutAccount;
  if (!pa?.findMany) return [];
  return pa.findMany({
    where: { userId },
    select: {
      id: true,
      bank: true,
      account: true,
      holder: true,
      isDefault: true,
    },
    orderBy: [{ isDefault: "desc" }, { createdAt: "asc" }],
  });
}

export async function GET() {
  const userId = await requireUserId().catch(() => null);
  if (!userId) return NextResponse.json({ ok: false }, { status: 401 });

  // 오늘 0시(KST) → UTC
  const now = new Date();
  const kst0 = new Date(now.getTime() + 9 * 3600 * 1000);
  kst0.setUTCHours(0, 0, 0, 0);
  const todayStartUTC = new Date(kst0.getTime() - 9 * 3600 * 1000);

  const [usedToday, anyWithdrawCount, positions, payoutAccounts] =
    await Promise.all([
      prisma.withdrawRequest.count({
        where: { userId, createdAt: { gte: todayStartUTC } },
      }),
      // ✅ 상태 무관 과거 출금요청이 1건이라도 있으면 첫출금 무료 아님
      prisma.withdrawRequest.count({ where: { userId } }),
      prisma.userPosition.findMany({
        where: { userId },
        select: {
          id: true,
          productId: true,
          availableKrw: true, // 출금 가능 이자
          accruedKrw: true, // 누적 이자(있으면 사용)
          startDate: true,
          product: { select: { name: true, unit: true, canWithdraw: true } },
        },
        orderBy: { createdAt: "asc" },
      }),
      getPayoutAccountsSafe(userId),
    ]);

  const products = positions.map((p) => {
    const unit = (p.product?.unit ?? "KRW") as Unit;
    const withdrawable = p.availableKrw ?? 0;
    const interest =
      typeof p.accruedKrw === "number" ? p.accruedKrw : withdrawable;
    const principal = 0; // 원금 별도 관리 안함
    const total = principal + interest;

    return {
      rowId: p.id,
      positionId: p.id,
      productId: p.productId,
      withdrawable,
      name: p.product?.name ?? "(상품)",
      unit,
      principal,
      aprBps: 0,
      approvalDate: p.startDate.toISOString(),
      interest, // ✅ 서버가 명시
      total, // ✅ 서버가 명시
      canWithdraw: !!p.product?.canWithdraw,
      purchases: 1, // ✅ 포지션당 1건
    };
  });

  return NextResponse.json({
    ok: true,
    rule: { feeRate: RULE.feeRate, dailyLimit: RULE.dailyLimit },
    usedToday,
    freeFeeRemain: anyWithdrawCount > 0 ? 0 : 1, // ✅ 배너 표시 기준
    products,
    payoutAccounts,
  });
}
