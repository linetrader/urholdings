// src/app/api/(site)/products/[slug]/payment/route.ts
export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";
import { OrderStatus } from "@/generated/prisma";
import type { Prisma } from "@/generated/prisma";

function parseKRW(v: FormDataEntryValue | null) {
  const s = String(v ?? "0").replace(/[^\d]/g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}
const toDateOrNull = (s: string) => {
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
};
type Ctx = { params: Promise<{ slug: string }> };
export async function POST(request: NextRequest, { params }: Ctx) {
  const { slug } = await params;

  const userId = await requireUserId(request);
  const fd = await request.formData();

  // 폼 값
  const name = String(fd.get("name") ?? "");
  const email = String(fd.get("email") ?? "");
  const phone = String(fd.get("phone") ?? "");
  const dobStr = String(fd.get("birth") ?? fd.get("dob") ?? "");
  const postcode = String(fd.get("postcode") ?? "");
  const address = String(fd.get("address") ?? "");
  const addressDetail = String(fd.get("addressDetail") ?? "");
  const signatureSvg = String(fd.get("signatureSvg") ?? "");

  // 금액
  const amount =
    parseKRW(fd.get("amount")) ||
    parseKRW(fd.get("total")) ||
    parseKRW(fd.get("price")) ||
    parseKRW(fd.get("totalCents"));
  if (!amount) {
    return NextResponse.json(
      { ok: false, code: "INVALID_AMOUNT" },
      { status: 400 }
    );
  }

  // 상품 표시명 및 설명(없으면 기본값 채움)
  const productNameFromForm = String(
    fd.get("productName") ?? fd.get("productLabel") ?? fd.get("product") ?? ""
  ).trim();
  const productDescFromForm = String(
    fd.get("productDescription") ?? fd.get("description") ?? ""
  ).trim();

  // 상품 없으면 생성(upsert). description은 필수이므로 기본값 보장
  const product = await prisma.product.upsert({
    where: { slug },
    update: {},
    create: {
      slug,
      name: productNameFromForm || slug,
      description: productDescFromForm || productNameFromForm || slug,
      // ※ 스키마에 다른 필수 필드가 있다면 여기에서 기본값 추가
    } satisfies Prisma.ProductCreateInput,
    select: { id: true, name: true },
  });

  // 최종 표시명
  const productDisplay = productNameFromForm || product.name;

  // 프로필 업데이트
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
  const due = new Date(now.getTime() + 48 * 60 * 60 * 1000);
  const contractNumber = `CONTRACT_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;

  // 주문 + 항목
  const orderId = await prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        userId,
        status: OrderStatus.PENDING,
        totalCents: amount, // 원 단위 합계. 스키마가 cents면 그대로 사용
        paidAt: null,
        paymentDueAt: due,
        contractNo: contractNumber,
        contractDate: now,
        completedAt: null,
        nameSnapshot: name || "미기입",
        birthSnapshot: toDateOrNull(dobStr) ?? now,
        emailSnapshot: email || "unknown@example.com",
        phoneSnapshot: phone || "00000000000",
        addressSnapshot:
          [postcode, address, addressDetail].filter(Boolean).join(" ") ||
          "미기입",
        signatureSvg: signatureSvg || null,
        signatureHash: null,
      },
      select: { id: true },
    });

    await tx.orderItem.create({
      data: {
        orderId: order.id,
        productId: product.id,
        productNameSnapshot: productDisplay,
        quantity: 1,
        unitPriceCents: amount,
      },
    });

    return order.id;
  });

  // 완료로 리다이렉트(+ 쿠키)
  const res = NextResponse.redirect(
    new URL(`/products/${slug}/complete`, request.url),
    303
  );
  res.cookies.set({
    name: `last_complete_${slug}`,
    value: JSON.stringify({
      orderId,
      contractNumber,
      product: productDisplay,
      amount,
    }),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 10,
  });
  return res;
}
