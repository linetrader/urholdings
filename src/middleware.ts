// src/middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(_req: NextRequest) {
  return NextResponse.next(); // 무조건 통과
}

// 매처도 비워서 사실상 미동작
export const config = { matcher: [] };
