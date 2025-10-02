// src/app/api/(site)/products/[slug]/payment/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";

type Ctx = { params: { slug: string } }; // ← Promise 아님

function parseKRW(v: FormDataEntryValue | null): number {
  const s = String(v ?? "0").replace(/[^\d]/g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

function toDateOrNull(s: string) {
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

export async function POST(request: NextRequest, { params }: Ctx) {
  const { slug } = params;

  const userId = await requireUserId(request);
  const fd = await request.formData();

  // 폼 값
  const name = String(fd.get("name") ?? "");
  const email = String(fd.get("email") ?? "");
  const phone = String(fd.get("phone") ?? "");
  const dobStr = String(fd.get("birth") ?? fd.get("dob") ?? ""); // 클라이언트 키 호환
  const postcode = String(fd.get("postcode") ?? "");
  const address = String(fd.get("address") ?? "");
  const addressDetail = String(fd.get("addressDetail") ?? "");
  const signatureSvg = String(fd.get("signatureSvg") ?? "");

  // 금액
  const amount = parseKRW(fd.get("amount"));
  if (!amount)
    return NextResponse.json(
      { ok: false, code: "INVALID_AMOUNT" },
      { status: 400 }
    );

  // 상품 확인
  // slug가 유니크가 아니어도 동작
  const product = await prisma.product.findFirst({
    where: { slug },
    select: { id: true, name: true },
  });

  if (!product)
    return NextResponse.json(
      { ok: false, code: "PRODUCT_NOT_FOUND" },
      { status: 404 }
    );

  // 사용자 프로필 업데이트
  await prisma.user.update({
    where: { id: userId },
    data: {
      name: name || undefined,
      email: email || undefined,
      phone: phone || undefined,
      dob: toDateOrNull(dobStr) ?? undefined,
      postcode: postcode || undefined,
      address: address || undefined,
      addressDetail: addressDetail || undefined,
    },
  });

  // 계약 메타
  const now = new Date();
  const contractNumber = `CONTRACT_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;

  // 주문 저장 (스키마에 맞춰 필수 필드 모두 지정)
  await prisma.order.create({
    data: {
      userId,
      productId: product.id,
      status: "APPROVED",
      quantity: 1,
      unitPriceCents: amount,
      totalCents: amount,
      paidAt: now,
      paymentDueAt: now, // 필요시 now 대신 due 계산
      idempotencyKey: undefined,

      contractNo: contractNumber,
      contractDate: now,
      completedAt: now,

      nameSnapshot: name || "미기입",
      birthSnapshot: toDateOrNull(dobStr) ?? now, // 비었으면 now로 대체
      emailSnapshot: email || "unknown@example.com",
      phoneSnapshot: phone || "00000000000",
      addressSnapshot:
        [postcode, address, addressDetail].filter(Boolean).join(" ") ||
        "미기입",

      signatureSvg: signatureSvg || null,
      signatureHash: null,
    },
  });

  // 완료 페이지로
  const res = NextResponse.redirect(
    new URL(`/products/${slug}/complete`, request.url),
    303
  );
  res.cookies.set({
    name: `last_complete_${slug}`,
    value: JSON.stringify({
      amount,
      product: product.name,
      contractNumber,
      completedAt: now.toISOString(),
    }),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: `/products/${slug}/complete`,
    maxAge: 60 * 5,
  });
  return res;
}
