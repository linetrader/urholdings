// src/app/api/auth/register/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { customAlphabet } from "nanoid";

const phoneNormalize = (s: string) => s.replace(/\D/g, "");
const nano = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 8);

const isValidYMD = (s: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return (
    dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d
  );
};

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  passwordConfirm: z.string().min(8),
  name: z.string().min(1),
  phone: z.string().min(9).max(20),
  terms: z.boolean().refine(Boolean, "이용약관 동의 필요"),
  privacy: z.boolean().refine(Boolean, "개인정보처리방침 동의 필요"),
  marketing: z.boolean().optional().default(false),
  dob: z.string().refine(isValidYMD, "YYYY-MM-DD 형식 필요"),
  address: z.string().max(200).optional().nullable(),
  addressDetail: z.string().max(200).optional().nullable(),
  postcode: z
    .string()
    .regex(/^\d{5}$/)
    .optional()
    .nullable(),
  referralCode: z
    .string()
    .regex(/^[A-Z0-9]{4,12}$/i, "영문/숫자 4~12자")
    .optional()
    .or(z.literal(""))
    .nullable(),
});
type RegisterInput = z.infer<typeof RegisterSchema>;

export async function POST(req: Request) {
  try {
    const parsed = RegisterSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const body = parsed.data as RegisterInput;
    if (body.password !== body.passwordConfirm) {
      return NextResponse.json(
        { ok: false, error: "PASSWORD_MISMATCH" },
        { status: 400 }
      );
    }

    const email = body.email.toLowerCase().trim();
    const phone = phoneNormalize(body.phone);
    const dobDate = new Date(`${body.dob}T00:00:00`); // @db.Date에 날짜만 저장
    const address = body.address?.trim() || null;
    const addressDetail = body.addressDetail?.trim() || null;
    const postcode = body.postcode?.trim() || null;

    // 중복 확인
    const exists = await prisma.user.findFirst({
      where: { OR: [{ email }, { phone }] },
      select: { email: true, phone: true },
    });
    if (exists) {
      return NextResponse.json(
        {
          ok: false,
          error: "DUPLICATE",
          field: exists.email === email ? "email" : "phone",
        },
        { status: 409 }
      );
    }

    // 추천인 확인
    let referrerId: string | null = null;
    const rawRef = (body.referralCode ?? "").trim();
    if (rawRef) {
      const ref = rawRef.toUpperCase();
      const refUser = await prisma.user.findUnique({
        where: { referralCode: ref },
        select: { id: true },
      });
      if (!refUser) {
        return NextResponse.json(
          { ok: false, error: "INVALID_REFERRAL", field: "referralCode" },
          { status: 400 }
        );
      }
      referrerId = refUser.id;
    }

    // const passwordHash = await bcrypt.hash(body.password, 12);
    const passwordHash = body.password;

    // 추천코드 충돌 재시도(최대 5회)
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const user = await prisma.user.create({
          data: {
            email,
            name: body.name.trim(),
            phone,
            passwordHash,
            marketingOptIn: !!body.marketing,
            dob: dobDate,
            address,
            addressDetail,
            postcode,
            referrerId,
            referralCode: nano(),
          },
          select: {
            id: true,
            email: true,
            name: true,
            referralCode: true,
            createdAt: true,
          },
        });
        return NextResponse.json({ ok: true, user }, { status: 201 });
      } catch (e) {
        if (e instanceof PrismaClientKnownRequestError && e.code === "P2002") {
          const target =
            (e.meta?.target as string[] | undefined)?.join(",") ?? "";
          if (target.includes("referralCode")) continue; // 코드 충돌이면 재시도
        }
        throw e; // 다른 에러는 밖에서 처리
      }
    }
    return NextResponse.json(
      { ok: false, error: "REFERRAL_GENERATION_FAILED" },
      { status: 500 }
    );
  } catch (e) {
    if (e instanceof PrismaClientKnownRequestError && e.code === "P2002") {
      return NextResponse.json(
        {
          ok: false,
          error: "DUPLICATE",
          field: (e.meta?.target as string[] | undefined)?.[0] ?? "unknown",
        },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { ok: false, error: "INTERNAL_ERROR" },
      { status: 500 }
    );
  }
}
