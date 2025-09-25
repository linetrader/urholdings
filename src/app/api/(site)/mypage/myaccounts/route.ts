//src/app/api/(site)/mypage/myaccounts/route.ts

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

/** ─ 인증 사용자 ID 헤더에서 꺼내기 (미들웨어가 넣어줌) ─ */
function getUserIdFrom(req: Request): string | null {
  const id = req.headers.get("x-user-id");
  return typeof id === "string" && id.length > 0 ? id : null;
}

/** ─ 계좌번호는 DB에는 숫자만 저장 (하이픈/공백 제거) ─ */
const normalizeAccount = (v: string): string => v.replace(/\D/g, "");

/** ─ Prisma Known Error 타입가드 (any 금지) ─ */
function isPrismaKnownError(e: unknown): e is PrismaClientKnownRequestError {
  return e instanceof PrismaClientKnownRequestError;
}
function isDuplicateKeyError(e: unknown): e is PrismaClientKnownRequestError {
  return isPrismaKnownError(e) && e.code === "P2002";
}

/** ─ 입력 스키마 ─ */
const CreateSchema = z.object({
  bankName: z.string().min(1, "은행을 선택하세요."),
  accountNumber: z.string().min(5, "계좌번호를 입력하세요."),
  holderName: z.string().min(1, "예금주명을 입력하세요."),
  isDefault: z.boolean().optional(), // 생략 시: 첫 계좌면 true
});

/* =========================================================================
 * GET /api/myaccounts  →  내 계좌 목록
 * ========================================================================= */
export async function GET(req: Request) {
  const userId = getUserIdFrom(req);
  if (!userId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  const items = await prisma.bankAccount.findMany({
    where: { userId },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
    select: {
      id: true,
      bankName: true,
      accountNumber: true, // 클라에서 마스킹해서 보여주자
      holderName: true,
      isDefault: true,
      verifiedAt: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ ok: true, items }, { status: 200 });
}

/* =========================================================================
 * POST /api/myaccounts  →  계좌 등록
 *  - 같은 (userId, accountNumber) 는 unique (스키마에서 @@unique([userId, accountNumber]))
 *  - 첫 계좌는 자동 기본계좌
 *  - isDefault=true로 오면 기존 기본계좌 해제 후 새 계좌를 기본으로
 * ========================================================================= */
export async function POST(req: Request) {
  const userId = getUserIdFrom(req);
  if (!userId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  let bodyUnknown: unknown;
  try {
    bodyUnknown = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const parsed = CreateSchema.safeParse(bodyUnknown);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { bankName, accountNumber, holderName, isDefault } = parsed.data;
  const acc = normalizeAccount(accountNumber);

  try {
    const created = await prisma.$transaction(async (tx) => {
      // 현재 내 계좌 수
      const count = await tx.bankAccount.count({ where: { userId } });
      const makeDefault = isDefault ?? count === 0;

      // 기본계좌 바꾸기면 기존 기본 해제
      if (makeDefault) {
        await tx.bankAccount.updateMany({
          where: { userId, isDefault: true },
          data: { isDefault: false },
        });
      }

      return tx.bankAccount.create({
        data: {
          userId,
          bankName,
          accountNumber: acc,
          holderName,
          isDefault: makeDefault,
        },
        select: {
          id: true,
          bankName: true,
          accountNumber: true,
          holderName: true,
          isDefault: true,
          verifiedAt: true,
          createdAt: true,
        },
      });
    });

    return NextResponse.json({ ok: true, item: created }, { status: 201 });
  } catch (err: unknown) {
    if (isDuplicateKeyError(err)) {
      return NextResponse.json(
        { ok: false, error: "DUPLICATE_ACCOUNT" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { ok: false, error: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
