// middleware.ts (프로젝트 루트)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify, type JWTVerifyOptions, type JWTPayload } from "jose";

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";
const AUD = "app";
const ISS = process.env.JWT_ISSUER;

/** 정적 자원 우회 */
const isStatic = (p: string) =>
  p.startsWith("/_next") ||
  p.startsWith("/images") ||
  p.startsWith("/videos") ||
  p.startsWith("/fonts") ||
  p === "/favicon.ico" ||
  p === "/robots.txt" ||
  p === "/sitemap.xml";

/** 공개 경로 */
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
  /^\/newsfeeds(?:\/.*)?$/,
  // 공개 API
  /^\/api\/auth\/login$/,
  /^\/api\/auth\/logout$/,
  /^\/api\/auth\/register$/,
  /^\/api\/auth\/me$/,
  /^\/api\/auth\/check-email$/,
  // ✅ 개발 중 /admin 전면 공개
  /^\/admin(?:\/.*)?$/,
  /^\/api\/admin(?:\/.*)?$/,
];
const isPublic = (p: string) => PUBLIC.some((re) => re.test(p));

/** JWT 검증 옵션 */
const VERIFY_OPTS: JWTVerifyOptions = {
  algorithms: ["HS256"],
  audience: AUD,
  ...(ISS ? { issuer: ISS } : {}),
};

type Role = "admin" | "user" | (string & {});
type Auth = { userId: string; email?: string; name?: string; role?: Role };

function getSecret(): Uint8Array {
  const s = process.env.JWT_SECRET || "";
  if (s.length < 16) throw new Error("JWT_SECRET must be >= 16 chars");
  return new TextEncoder().encode(s);
}

function extractAuth(payload: JWTPayload): Auth | null {
  const uid =
    (typeof (payload as { userId?: unknown }).userId === "string" &&
      (payload as { userId: string }).userId) ||
    (typeof payload.sub === "string" ? payload.sub : "");
  if (!uid) return null;
  const email =
    typeof (payload as { email?: unknown }).email === "string"
      ? (payload as { email: string }).email
      : undefined;
  const name =
    typeof (payload as { name?: unknown }).name === "string"
      ? (payload as { name: string }).name
      : undefined;
  const role =
    typeof (payload as { role?: unknown }).role === "string"
      ? ((payload as { role: string }).role as Role)
      : undefined;
  return { userId: uid, email, name, role };
}

async function verifyToken(token: string): Promise<Auth | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), VERIFY_OPTS);
    return extractAuth(payload);
  } catch {
    return null;
  }
}

function put(h: Headers, k: string, v: unknown) {
  if (typeof v === "string" && v) h.set(k, encodeURIComponent(v));
}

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

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ① admin API 우회
  if (pathname.startsWith("/api/admin/")) {
    const adminId = req.headers.get("x-admin-id");
    if (adminId) return NextResponse.next();
    return NextResponse.json(
      { ok: false, code: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  if (isStatic(pathname)) return NextResponse.next();

  const token = req.cookies.get(COOKIE)?.value;

  // 공개 경로: 소프트 인증
  if (isPublic(pathname)) {
    if (!token) return NextResponse.next();
    const auth = await verifyToken(token);
    if (!auth) return NextResponse.next();
    const h = new Headers(req.headers);
    h.set("x-user-id", auth.userId);
    put(h, "x-user-email", auth.email);
    put(h, "x-user-name", auth.name);
    put(h, "x-user-role", auth.role);
    return NextResponse.next({ request: { headers: h } });
  }

  // 보호 경로
  if (!token) return redirectToLogin(req);
  const auth = await verifyToken(token);
  if (!auth) return redirectToLogin(req);

  const h = new Headers(req.headers);
  h.set("x-user-id", auth.userId);
  put(h, "x-user-email", auth.email);
  put(h, "x-user-name", auth.name);
  put(h, "x-user-role", auth.role);
  return NextResponse.next({ request: { headers: h } });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|images/.*|videos/.*|fonts/.*).*)",
  ],
};
