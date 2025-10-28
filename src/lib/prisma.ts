// file: src/lib/prisma.ts
import { PrismaClient, Prisma } from "@/generated/prisma";

// 런타임 실제 URL 로그(비번 마스킹)
(() => {
  const url = process.env.DATABASE_URL ?? "";
  const masked = url.replace(/:(.+)@/, ":********@");
  console.log("DATABASE_URL(runtime) =", masked || "(empty)");
})();

// HMR 안전 전역 저장소
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

// 명시적 datasource로 env 충돌 회피
const DATABASE_URL =
  process.env.DATABASE_URL ??
  "postgresql://postgres:ur01178661@127.0.0.1:5432/urholdings";

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: { db: { url: DATABASE_URL } },
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export type { Prisma };
