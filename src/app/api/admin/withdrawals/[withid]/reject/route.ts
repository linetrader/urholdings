// src/app/api/admin/withdrawals/[withid]/reject/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
// import { requireAdmin } from "@/lib/auth-admin";

export async function POST(
  req: Request,
  { params }: { params: { withid: string } }
) {
  try {
    // await requireAdmin(req);
    const id = params.withid;

    const w = await prisma.withdrawRequest.findUnique({
      where: { id },
      select: { status: true },
    });
    if (!w || w.status !== "PENDING") {
      return NextResponse.json(
        { ok: false, error: "INVALID_STATUS" },
        { status: 409 }
      );
    }

    await prisma.withdrawRequest.update({
      where: { id },
      data: {
        status: "REJECTED",
        rejectedAt: new Date(), // 스키마에 있으면 기록
        approvedAt: null,
        canceledAt: null,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
