import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic"; // GET 캐시 방지

export async function GET(req: Request) {
  try {
    // ✅ 미들웨어가 넣어준 사용자 ID (문자열)만 신뢰
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json(
        { ok: false, error: "UNAUTHORIZED" },
        { status: 401 }
      );
    }

    // ✅ Prisma 스키마가 String @id 이므로 숫자로 변환하지 말고 그대로 사용
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        email: true,
        phone: true,
        referralCode: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { ok: false, error: "NOT_FOUND" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      user: {
        name: user.name ?? "",
        email: user.email ?? "",
        phone: user.phone ?? "",
        referralCode: user.referralCode ?? "",
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { ok: false, error: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
