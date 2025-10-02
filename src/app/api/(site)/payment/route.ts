//src/app/api/(site)/payment/route.ts

// file: src/app/api/(site)/payment/route.ts
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";
import { z } from "zod";

/** 결제/계약 페이지 프리필 정보 */
export async function GET(req: Request) {
  const userId = await requireUserId(req);
  const u = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      dob: true,
      address: true,
    },
  });
  if (!u)
    return Response.json(
      { ok: false, code: "USER_NOT_FOUND" },
      { status: 404 }
    );

  const addr = (u.address ?? "").trim();
  const ready = !!u.dob && !!addr && addr !== "정보없음";

  return Response.json({
    ok: true,
    user: {
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      dob: u.dob ? u.dob.toISOString().slice(0, 10) : null,
      address: addr || "정보없음",
    },
    gate: {
      ready,
      missing: {
        dob: !u.dob,
        address: !(addr && addr !== "정보없음"),
      },
    },
  });
}

/** 계약 저장 */
const Body = z.object({
  contractDate: z.string().datetime().optional(),
  productId: z.string().uuid().optional(), // Product가 UUID
  productName: z.string().min(1),
  amountKRW: z.union([z.string(), z.number()]).transform((v) => String(v)),
  signatureSvg: z.string().min(10).optional(),
});

export async function POST(req: Request) {
  const userId = await requireUserId(req);

  const parsed = Body.safeParse(await req.json());
  if (!parsed.success) {
    return Response.json(
      { ok: false, code: "INVALID_BODY", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const u = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, email: true, phone: true, dob: true, address: true },
  });
  if (!u)
    return Response.json(
      { ok: false, code: "USER_NOT_FOUND" },
      { status: 404 }
    );

  const addr = (u.address ?? "").trim();
  if (!u.dob)
    return Response.json({ ok: false, code: "DOB_REQUIRED" }, { status: 400 });
  if (!addr || addr === "정보없음")
    return Response.json(
      { ok: false, code: "ADDRESS_REQUIRED_FOR_CONTRACT" },
      { status: 400 }
    );

  const { productId, productName, amountKRW, signatureSvg, contractDate } =
    parsed.data;

  // 필요시 상품 존재 검증
  if (productId) {
    const p = await prisma.product.findUnique({ where: { id: productId } });
    if (!p)
      return Response.json(
        { ok: false, code: "PRODUCT_NOT_FOUND" },
        { status: 400 }
      );
  }

  const c = await prisma.investmentContract.create({
    data: {
      userId,
      productId,
      productName,
      amountKRW, // Decimal(20,0) 문자열
      contractDate: contractDate ? new Date(contractDate) : new Date(),
      nameSnapshot: u.name,
      birthSnapshot: u.dob!,
      emailSnapshot: u.email,
      phoneSnapshot: u.phone,
      addressSnapshot: addr,
      signatureSvg,
    },
    select: {
      id: true,
      contractDate: true,
      productName: true,
      amountKRW: true,
    },
  });

  return Response.json({ ok: true, contract: c }, { status: 201 });
}
