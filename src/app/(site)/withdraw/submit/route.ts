// src/app/withdraw/submit/route.ts
export const runtime = "nodejs";

import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";
import { Prisma } from "@prisma/client";

const RULE = { feeRate: 0.03 as const, dailyLimit: 3 as const };

type Body = {
  positionId: string; // ✅ 필수: 출금 대상 포지션
  productId?: string; // 선택: 무결성 체크용
  amount: number; // 요청 금액(= 실수령액)
  bank: string;
  account: string;
  holder: string;
};

function yyyymmddKST(d = new Date()) {
  const k = new Date(d.getTime() + 9 * 3600 * 1000);
  const y = k.getUTCFullYear();
  const m = String(k.getUTCMonth() + 1).padStart(2, "0");
  const day = String(k.getUTCDate()).padStart(2, "0");
  return `${y}${m}${day}`;
}

export async function POST(req: NextRequest) {
  const userId = await requireUserId(req).catch(() => null);
  if (!userId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  const b: unknown = await req.json().catch(() => null);
  if (typeof b !== "object" || b === null) {
    return NextResponse.json(
      { ok: false, error: "INVALID_JSON" },
      { status: 400 }
    );
  }
  const { positionId, productId, amount, bank, account, holder } = b as Body;

  // 입력 검증
  const fields: string[] = [];
  if (!positionId) fields.push("positionId");
  if (!(typeof amount === "number" && amount > 0)) fields.push("amount");
  if (!bank) fields.push("bank");
  if (!account) fields.push("account");
  if (!holder) fields.push("holder");
  if (fields.length) {
    return NextResponse.json(
      { ok: false, error: "VALIDATION", fields },
      { status: 400 }
    );
  }

  // 일일 횟수 제한
  const today = yyyymmddKST();
  const usedToday =
    (
      await prisma.withdrawDailyStat.findUnique({
        where: { id: `${userId}:${today}` },
        select: { count: true },
      })
    )?.count ?? 0;
  if (usedToday >= RULE.dailyLimit) {
    return NextResponse.json(
      { ok: false, error: "DAILY_LIMIT_REACHED" },
      { status: 429 }
    );
  }

  // 포지션 + 상품 메타
  const pos = await prisma.userPosition.findFirst({
    where: { id: positionId, userId },
    select: {
      id: true,
      userId: true,
      productId: true,
      availableKrw: true,
      product: {
        select: { id: true, name: true, unit: true, canWithdraw: true },
      },
    },
  });
  if (!pos) {
    return NextResponse.json(
      { ok: false, error: "POSITION_NOT_FOUND" },
      { status: 404 }
    );
  }
  if (productId && productId !== pos.productId) {
    return NextResponse.json(
      { ok: false, error: "PRODUCT_MISMATCH" },
      { status: 400 }
    );
  }
  if (!pos.product?.canWithdraw) {
    return NextResponse.json(
      { ok: false, error: "PRODUCT_NOT_WITHDRAWABLE" },
      { status: 400 }
    );
  }

  // 단위는 서버가 상품에서 추론
  const unit = pos.product.unit as "KRW" | "DOGE" | "VAST";

  // 첫 출금 여부에 따른 수수료율
  const hasAnyWithdraw =
    (await prisma.withdrawRequest.count({ where: { userId } })) > 0;
  const feeRate = hasAnyWithdraw ? RULE.feeRate : 0;

  // 수수료/차감액 재계산
  const fee = Math.floor(amount * feeRate);
  const receive = amount;
  const totalDeduct = amount + fee;

  // 가용 이자 한도 체크
  const available = pos.availableKrw ?? 0;
  if (totalDeduct > available) {
    return NextResponse.json(
      {
        ok: false,
        error: "OVER_WITHDRAWABLE_LIMIT",
        max: Math.floor(available / (1 + feeRate)),
      },
      { status: 400 }
    );
  }

  // 저장 트랜잭션
  const wr = await prisma.$transaction(async (tx) => {
    const beforeAmt = new Prisma.Decimal(available);
    const afterAmt = new Prisma.Decimal(available - totalDeduct);

    const created = await tx.withdrawRequest.create({
      data: {
        userId,
        productId: pos.productId,
        positionId: pos.id,
        unit, // ← 서버 확정
        amount, // 요청 = 실지급
        fee, // 수수료
        receive, // 실수령
        bank,
        account,
        holder,
        status: "PENDING",
        // ✅ 기존 스키마 스냅샷 활용
        beforeAmount: beforeAmt,
        afterAmount: afterAmt,
      },
      select: { id: true, createdAt: true },
    });

    await tx.withdrawDailyStat.upsert({
      where: { id: `${userId}:${today}` },
      update: { count: { increment: 1 } },
      create: { id: `${userId}:${today}`, userId, yyyymmdd: today, count: 1 },
    });

    return created;
  });

  // 영수증 쿠키(표시용) — URI 인코딩 유지
  const ticket = {
    requestId: wr.id,
    requestedAt: wr.createdAt.toISOString(),
    fund: pos.product?.name ?? "(상품)",
    unit,
    amount,
    bank,
    account,
    holder,
    fee,
    receive,
    ts: Date.now(),
  };

  const res = NextResponse.json({
    ok: true,
    id: wr.id,
    requestedAt: wr.createdAt.toISOString(),
  });

  res.cookies.set(
    "withdrawTicket",
    encodeURIComponent(JSON.stringify(ticket)),
    {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 10,
      secure: process.env.NODE_ENV === "production",
    }
  );

  return res;
}
