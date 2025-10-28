-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "closeAt" TIMESTAMP(3),
ADD COLUMN     "openAt" TIMESTAMP(3),
ADD COLUMN     "termDays" INTEGER;

-- CreateIndex
CREATE INDEX "Product_openAt_idx" ON "Product"("openAt");

-- CreateIndex
CREATE INDEX "Product_closeAt_idx" ON "Product"("closeAt");
