-- AlterTable
ALTER TABLE "public"."Order" ALTER COLUMN "paymentDueAt" SET DEFAULT (now() + interval '48 hours');
