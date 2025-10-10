//src/app/api/(site)/profile/route.ts

export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

type MeResponse = {
  ok: boolean;
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  error?: string;
};

export async function GET() {
  const u = await getSessionUser();
  if (!u) {
    // 기존 동작 유지: 세션 없을 때도 200
    return NextResponse.json<MeResponse>(
      { ok: false, error: "NO_SESSION" },
      { status: 200 }
    );
  }

  // phone은 JWT에 없으므로 DB에서 가져옴
  const user = await prisma.user.findUnique({
    where: { id: u.id },
    select: { phone: true },
  });

  return NextResponse.json<MeResponse>({
    ok: true,
    user: {
      id: u.id,
      name: u.name ?? "작성자",
      email: u.email ?? "",
      phone: user?.phone ?? "",
    },
  });
}
