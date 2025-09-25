// src/app/api/auth/register/route.ts
import { NextResponse } from "next/server";
//import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { customAlphabet } from "nanoid";

const phoneNormalize = (s: string) => s.replace(/\D/g, "");
const nano = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 8);

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  passwordConfirm: z.string().min(8),
  name: z.string().min(1),
  phone: z.string().min(9).max(20),
  terms: z.boolean().refine((v) => v === true, "이용약관 동의 필요"),
  privacy: z.boolean().refine((v) => v === true, "개인정보처리방침 동의 필요"),
  marketing: z.boolean().optional().default(false),
});
type RegisterInput = z.infer<typeof RegisterSchema>;

export async function POST(req: Request) {
  try {
    const json = (await req.json()) as unknown;
    const parsed = RegisterSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const body = parsed.data as RegisterInput;
    console.log(body);

    if (body.password !== body.passwordConfirm) {
      return NextResponse.json(
        { ok: false, error: "PASSWORD_MISMATCH" },
        { status: 400 }
      );
    }

    const email = body.email.toLowerCase().trim();
    const phone = phoneNormalize(body.phone);

    // 사전 중복 체크
    const exists = await prisma.user.findFirst({
      where: { OR: [{ email }, { phone }] },
      select: { id: true, email: true, phone: true },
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

    //const passwordHash = await bcrypt.hash(body.password, 10);
    const passwordHash = body.password;

    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email,
          name: body.name.trim(),
          phone,
          passwordHash,
          referralCode: nano(),
          marketingOptIn: !!body.marketing,
        },
        select: {
          id: true,
          email: true,
          name: true,
          referralCode: true,
          createdAt: true,
        },
      });

      return user;
    });

    return NextResponse.json({ ok: true, user: result }, { status: 201 });
  } catch (e: unknown) {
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
