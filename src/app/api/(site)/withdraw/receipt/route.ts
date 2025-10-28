// src/app/api/(site)/withdraw/receipt/route.ts
export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

type Unit = "KRW" | "DOGE" | "VAST";
type WithdrawStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "CANCELED"
  | "COMPLETED";

type ReceiptOk = {
  ok: true;
  id: string;
  createdAt: string;
  productName: string;
  unit: Unit;
  amount: number;
  fee: number;
  receive: number;
  status: WithdrawStatus;
  positionId: string;
};
type ReceiptErr = { ok: false; error: "NOT_FOUND" };

export async function GET(req: Request) {
  const userId = await requireUserId(req).catch(() => null);
  const rid = new URL(req.url).searchParams.get("rid") ?? "";

  if (!userId || !rid) {
    const res: ReceiptErr = { ok: false, error: "NOT_FOUND" };
    return NextResponse.json(res, { status: 200 });
  }

  const wr = await prisma.withdrawRequest.findFirst({
    where: { id: rid, userId },
    include: { product: { select: { name: true, unit: true } } },
  });

  if (!wr) {
    const res: ReceiptErr = { ok: false, error: "NOT_FOUND" };
    return NextResponse.json(res, { status: 200 });
  }

  const res: ReceiptOk = {
    ok: true,
    id: wr.id,
    createdAt: wr.createdAt.toISOString(),
    productName: wr.product?.name ?? "(상품)",
    unit: (wr.product?.unit as Unit) ?? "KRW",
    amount: wr.amount ?? 0,
    fee: wr.fee ?? 0,
    receive: wr.receive ?? 0,
    status: (wr.status as WithdrawStatus) ?? "PENDING",
    positionId: wr.positionId, // 핵심
  };

  return NextResponse.json(res, { status: 200 });
}
