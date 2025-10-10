-- AlterTable
ALTER TABLE "public"."Order" ADD COLUMN     "cancelAt" TIMESTAMP(3),
ADD COLUMN     "cancelBy" TEXT,
ADD COLUMN     "cancelYn" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "paymentDueAt" SET DEFAULT (now() + interval '48 hours');
