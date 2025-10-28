-- AlterTable
ALTER TABLE "History" ADD COLUMN     "positionId" UUID;

-- CreateIndex
CREATE INDEX "History_positionId_createdAt_idx" ON "History"("positionId", "createdAt");

-- AddForeignKey
ALTER TABLE "History" ADD CONSTRAINT "History_positionId_fkey" FOREIGN KEY ("positionId") REFERENCES "UserPosition"("id") ON DELETE SET NULL ON UPDATE CASCADE;
