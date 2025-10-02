// file: src/lib/prisma.ts
// 생성 경로가 schema.prisma의 generator.output와 일치해야 합니다.
import { PrismaClient, Prisma } from "@/generated/prisma";

declare global {
  // hot-reload 시 단일 인스턴스 유지
  var prisma: PrismaClient | undefined;
}

export const prisma: PrismaClient =
  global.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;

// 필요 시 타입만 재노출
export type { Prisma };
