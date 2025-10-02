// src/lib/auth.ts
import { cookies, headers } from "next/headers";
import { jwtVerify, type JWTVerifyOptions } from "jose";

const COOKIE = process.env.JWT_COOKIE_NAME || "ur_holdings";
const SECRET_STR = process.env.JWT_SECRET || "";
const SECRET = new TextEncoder().encode(SECRET_STR);
const OPTS: JWTVerifyOptions = {
  algorithms: ["HS256"],
  audience: "app",
  ...(process.env.JWT_ISSUER ? { issuer: process.env.JWT_ISSUER } : {}),
};

export type SessionUser = { id: string; email?: string; name?: string };

const isUuid = (v?: string) =>
  !!v &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    v
  );

const safeDecode = (v?: string | null) => {
  if (!v) return undefined;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
};

export async function getSessionUser(
  req?: Request
): Promise<SessionUser | null> {
  // 1) 미들웨어 주입 헤더 우선
  const h = req ? req.headers : await headers(); // ← 환경에 따라 Promise 타입
  const idH = h.get("x-user-id") ?? undefined;
  const nameH = safeDecode(h.get("x-user-name"));
  const emailH = safeDecode(h.get("x-user-email"));
  if (idH) return { id: idH, email: emailH, name: nameH };

  // 2) 쿠키 JWT 검증
  const jar = await cookies(); // ← 환경에 따라 Promise 타입
  const token = jar.get(COOKIE)?.value;
  if (!token || SECRET_STR.length < 16) return null;

  try {
    const { payload } = await jwtVerify(token, SECRET, OPTS);
    const id =
      (typeof payload.userId === "string" && payload.userId) ||
      (typeof payload.sub === "string" && payload.sub) ||
      "";
    if (!isUuid(id)) return null;

    return {
      id,
      email: typeof payload.email === "string" ? payload.email : emailH,
      name: typeof payload.name === "string" ? payload.name : nameH,
    };
  } catch {
    return null;
  }
}

export async function requireUserId(req?: Request): Promise<string> {
  const u = await getSessionUser(req);
  if (!u?.id) throw new Response("UNAUTHORIZED", { status: 401 });
  return u.id;
}
