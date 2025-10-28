// src/app/api/(site)/withdraw/submit/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

const RULE = { feeRate: 0.03 as const, dailyLimit: 3 as const };

type Body = {
  positionId: string;
  productId?: string;
  amount: number;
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

export async function POST(req: Request) {
  const userId = await requireUserId(req).catch(() => null);
  if (!userId)
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );

  const b: unknown = await req.json().catch(() => null);
  if (typeof b !== "object" || b === null) {
    return NextResponse.json(
      { ok: false, error: "INVALID_JSON" },
      { status: 400 }
    );
  }
  const { positionId, productId, amount, bank, account, holder } = b as Body;

  const fields: string[] = [];
  if (!positionId) fields.push("positionId");
  if (!(typeof amount === "number" && amount > 0)) fields.push("amount");
  if (!bank) fields.push("bank");
  if (!account) fields.push("account");
  if (!holder) fields.push("holder");
  if (fields.length)
    return NextResponse.json(
      { ok: false, error: "VALIDATION", fields },
      { status: 400 }
    );

  const pos = await prisma.userPosition.findFirst({
    where: { id: positionId, userId },
    select: {
      id: true,
      productId: true,
      availableKrw: true,
      product: { select: { name: true, unit: true, canWithdraw: true } },
    },
  });
  if (!pos)
    return NextResponse.json(
      { ok: false, error: "POSITION_NOT_FOUND" },
      { status: 404 }
    );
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

  const approvedCount = await prisma.withdrawRequest.count({
    where: { userId, status: { in: ["APPROVED", "COMPLETED"] } },
  });
  const feeRate = approvedCount > 0 ? RULE.feeRate : 0;

  const fee = Math.floor(amount * feeRate);
  const receive = amount;
  const totalDeduct = amount + fee;

  const available = pos.availableKrw ?? 0;
  if (totalDeduct > available) {
    return NextResponse.json(
      {
        ok: false,
        error: "INSUFFICIENT_AVAILABLE",
        max: Math.floor(available / (1 + feeRate)),
      },
      { status: 400 }
    );
  }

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

  const wr = await prisma
    .$transaction(async (tx) => {
      const latest = await tx.userPosition.findUnique({
        where: { id: pos.id },
        select: { availableKrw: true },
      });
      if (!latest || (latest.availableKrw ?? 0) < totalDeduct) {
        throw new Error("INSUFFICIENT_AVAILABLE");
      }

      const created = await tx.withdrawRequest.create({
        data: {
          userId,
          productId: pos.productId,
          positionId: pos.id,
          unit: pos.product!.unit as "KRW" | "DOGE" | "VAST",
          amount,
          fee,
          receive,
          bank,
          account,
          holder,
          status: "PENDING",
        },
        select: { id: true, createdAt: true },
      });

      await tx.withdrawDailyStat.upsert({
        where: { id: `${userId}:${today}` },
        update: { count: { increment: 1 } },
        create: { id: `${userId}:${today}`, userId, yyyymmdd: today, count: 1 },
      });

      return created;
    })
    .catch((e) => {
      if (e instanceof Error && e.message === "INSUFFICIENT_AVAILABLE")
        return null;
      throw e;
    });

  if (!wr)
    return NextResponse.json(
      { ok: false, error: "INSUFFICIENT_AVAILABLE" },
      { status: 400 }
    );

  const ticket = {
    requestId: wr.id,
    requestedAt: wr.createdAt.toISOString(),
    fund: pos.product?.name ?? "(상품)",
    unit: pos.product!.unit as "KRW" | "DOGE" | "VAST",
    amount,
    bank,
    account,
    holder,
    fee,
    receive,
    ts: Date.now(),
    positionId: pos.id,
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
      maxAge: 60 * 5,
      secure: process.env.NODE_ENV === "production",
    }
  );
  return res;
}
