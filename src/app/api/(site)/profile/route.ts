export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const u = await getAuthUser();
  if (!u)
    return NextResponse.json(
      { ok: false, error: "NO_SESSION" },
      { status: 200 }
    );

  return NextResponse.json({
    ok: true,
    user: {
      id: u.id,
      name: u.name ?? "작성자",
      email: u.email ?? "",
      phone: u.phone ?? "",
    },
  });
}
