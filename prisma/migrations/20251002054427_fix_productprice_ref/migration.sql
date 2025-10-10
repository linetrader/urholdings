/*
  Warnings:

  - You are about to drop the `ProductPrice` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."ProductPrice" DROP CONSTRAINT "ProductPrice_productId_fkey";

-- AlterTable
ALTER TABLE "public"."Order" ADD COLUMN     "approvedAt" TIMESTAMP(3),
ADD COLUMN     "approvedBy" TEXT,
ADD COLUMN     "paidBy" TEXT,
ADD COLUMN     "rejectReason" TEXT,
ALTER COLUMN "paymentDueAt" SET DEFAULT (now() + interval '48 hours');

-- DropTable
DROP TABLE "public"."ProductPrice";

-- CreateIndex
CREATE INDEX "Order_approvedAt_idx" ON "public"."Order"("approvedAt");
