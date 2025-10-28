/*
  Warnings:

  - You are about to drop the column `beforeAvailableKrw` on the `WithdrawRequest` table. All the data in the column will be lost.
  - Made the column `positionId` on table `WithdrawRequest` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "WithdrawRequest" DROP COLUMN "beforeAvailableKrw",
ADD COLUMN     "afterAmount" DECIMAL(20,2),
ADD COLUMN     "beforeAmount" DECIMAL(20,2),
ALTER COLUMN "positionId" SET NOT NULL;

-- CreateIndex
CREATE INDEX "WithdrawRequest_positionId_status_idx" ON "WithdrawRequest"("positionId", "status");

-- AddForeignKey
ALTER TABLE "WithdrawRequest" ADD CONSTRAINT "WithdrawRequest_positionId_fkey" FOREIGN KEY ("positionId") REFERENCES "UserPosition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
