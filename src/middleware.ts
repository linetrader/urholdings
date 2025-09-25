// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify, type JWTVerifyOptions } from "jose";

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";

/** JWT 서명키 확보 */
function getSecret(): Uint8Array {
  const s = process.env.JWT_SECRET || "";
  if (s.length < 16) throw new Error("JWT_SECRET must be >= 16 chars");
  return new TextEncoder().encode(s);
}

/** 정적 자원은 미들웨어 우회 */
const isStatic = (p: string) =>
  p.startsWith("/_next") ||
  p.startsWith("/images") ||
  p.startsWith("/videos") ||
  p.startsWith("/fonts") ||
  p === "/favicon.ico" ||
  p === "/robots.txt" ||
  p === "/sitemap.xml";

/** 로그인 없이 접근 허용(“소프트 인증”) */
const PUBLIC: RegExp[] = [
  /^\/$/,
  /^\/company(?:\/.*)?$/,
  /^\/dashboard(?:\/.*)?$/,
  /^\/events(?:\/.*)?$/,
  /^\/faq(?:\/.*)?$/,
  /^\/marketing(?:\/.*)?$/,
  /^\/privacy(?:\/.*)?$/,
  /^\/products(?:\/.*)?$/,
  /^\/support(?:\/.*)?$/,
  /^\/terms(?:\/.*)?$/,
  /^\/auth\/login$/,
  /^\/auth\/register$/,
  // 공개 API
  /^\/api\/auth\/login$/,
  /^\/api\/auth\/logout$/,
  /^\/api\/auth\/register$/,
  /^\/api\/auth\/me$/,
  /^\/api\/auth\/check-email$/,
];
const isPublic = (p: string) => PUBLIC.some((re) => re.test(p));

/** JWT 검증 옵션(로그인 라우터와 동일하게) */
const VERIFY_OPTS: JWTVerifyOptions = {
  algorithms: ["HS256"],
  audience: "app",
  ...(process.env.JWT_ISSUER ? { issuer: process.env.JWT_ISSUER } : {}),
};

/** 토큰 검증 헬퍼: 실패 시 null */
async function verifyToken(token: string) {
  try {
    return await jwtVerify(token, getSecret(), VERIFY_OPTS);
  } catch {
    return null;
  }
}

/** 헤더 값 ASCII 강제(한글 등은 인코딩) */
function put(h: Headers, k: string, v: unknown) {
  if (typeof v === "string" && v) h.set(k, encodeURIComponent(v));
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1) 정적 자원은 항상 통과
  if (isStatic(pathname)) return NextResponse.next();

  // 2) 쿠키에서 토큰 읽기
  const token = req.cookies.get(COOKIE)?.value;

  // 3) 공개 경로: 토큰 있으면 헤더 주입만(소프트 인증) → 반드시 return!
  if (isPublic(pathname)) {
    if (!token) return NextResponse.next();

    const v = await verifyToken(token);
    if (!v) return NextResponse.next();

    const { payload } = v;
    const userId =
      (typeof payload.userId === "string" && payload.userId) ||
      (typeof payload.sub === "string" && payload.sub) ||
      "";
    if (!userId) return NextResponse.next();

    const h = new Headers(req.headers);
    h.set("x-user-id", userId);
    put(h, "x-user-email", payload.email); // ← 인코딩하여 ByteString 에러 회피
    put(h, "x-user-name", payload.name); // ← 인코딩하여 ByteString 에러 회피
    return NextResponse.next({ request: { headers: h } });
  }

  // 4) 보호 경로: 토큰 필수
  if (!token) return redirectToLogin(req);

  const v = await verifyToken(token);
  if (!v) return redirectToLogin(req);

  const { payload } = v;
  const userId =
    (typeof payload.userId === "string" && payload.userId) ||
    (typeof payload.sub === "string" && payload.sub) ||
    "";
  if (!userId) return redirectToLogin(req);

  // 보호 경로에도 동일하게 인코딩 적용
  const h = new Headers(req.headers);
  h.set("x-user-id", userId);
  put(h, "x-user-email", payload.email);
  put(h, "x-user-name", payload.name);
  return NextResponse.next({ request: { headers: h } });
}

/** 보호 경로 접근 실패 시 처리 */
function redirectToLogin(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      { ok: false, code: "UNAUTHORIZED" },
      { status: 401 }
    );
  }
  const url = new URL("/auth/login", req.url);
  url.searchParams.set("next", req.nextUrl.pathname + req.nextUrl.search);
  return NextResponse.redirect(url);
}

/** 정적 경로 제외 매칭 */
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|images/.*|videos/.*|fonts/.*).*)",
  ],
};
