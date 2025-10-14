// src/app/api/(site)/mypage/myorders/[orderId]/signature/route.ts
export const runtime = "nodejs";

import path from "path";
import fs from "fs/promises";
import crypto from "crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

type Body = { dataUrl?: string; svg?: string };

/**
 * GET -> 서명 반환
 * - 데이터가 data:image... 이면 해당 이미지 바이트로 반환
 * - svg 문자열이면 text/svg+xml로 반환
 * - DB에 없으면 404
 */
export async function GET(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  const userId = await requireUserId(req);
  const orderId = params.orderId;

  const order = await prisma.order.findFirst({
    where: { id: orderId, userId },
    select: { signatureSvg: true },
  });
  if (!order) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const s = order.signatureSvg;
  if (!s) return NextResponse.json({ error: "NO_SIGNATURE" }, { status: 404 });

  if (s.startsWith("data:image/")) {
    const m = s.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.*)$/s);
    if (!m)
      return NextResponse.json({ error: "INVALID_DATAURL" }, { status: 400 });
    const mime = m[1];
    const base64 = m[2];
    const buf = Buffer.from(base64, "base64");
    return new Response(buf, {
      headers: { "Content-Type": mime },
    });
  }

  if (s.trim().startsWith("<svg")) {
    return new Response(s, {
      headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
    });
  }

  // fallback: plain text
  return NextResponse.json({ signature: s });
}

/**
 * POST -> 서명 저장
 * - body.dataUrl (data:image/...) 또는 body.svg (svg text) 허용
 * - 소유자 검증, 크기 제한, 포맷 검증
 */
export async function POST(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  const userId = await requireUserId(req);
  const orderId = params.orderId;
  const body: Body = await req.json().catch(() => ({}));

  const data = (body.dataUrl ?? body.svg ?? "").trim();
  if (!data) return NextResponse.json({ error: "NO_DATA" }, { status: 400 });

  // 허용 포맷 검사
  const isDataImage = data.startsWith("data:image/");
  const isSvg = data.startsWith("<svg") || data.startsWith("<?xml");
  if (!isDataImage && !isSvg) {
    return NextResponse.json({ error: "INVALID_FORMAT" }, { status: 400 });
  }

  // 크기 제한 (base64 포함 길이). 필요시 조정.
  if (data.length > 300_000) {
    return NextResponse.json({ error: "TOO_LARGE" }, { status: 413 });
  }

  // 권한 확인: 주문 소유자 여부
  const order = await prisma.order.findFirst({
    where: { id: orderId, userId },
    select: { id: true },
  });
  if (!order)
    return NextResponse.json(
      { error: "NOT_FOUND_OR_FORBIDDEN" },
      { status: 404 }
    );

  const hash = crypto.createHash("sha256").update(data).digest("hex");

  await prisma.order.update({
    where: { id: orderId },
    data: { signatureSvg: data, signatureHash: hash },
  });

  return NextResponse.json({ ok: true });
}
