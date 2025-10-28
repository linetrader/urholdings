-- CreateEnum
CREATE TYPE "public"."PositionStatus" AS ENUM ('ACTIVE', 'CONTRACT_EXPIRED', 'STOPPED', 'CLOSED');

-- CreateEnum
CREATE TYPE "public"."WithdrawStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELED', 'COMPLETED');

-- CreateEnum
CREATE TYPE "public"."BankAccountPurpose" AS ENUM ('USER_PAYOUT', 'COMPANY_INTAKE', 'ESCROW', 'VIRTUAL');

-- CreateEnum
CREATE TYPE "public"."VerificationStatus" AS ENUM ('UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED');

-- CreateEnum
CREATE TYPE "public"."HistoryKind" AS ENUM ('DEPOSIT', 'WITHDRAW', 'PURCHASE');

-- CreateEnum
CREATE TYPE "public"."HistoryStatus" AS ENUM ('PENDING', 'COMPLETED', 'REJECTED');

-- CreateEnum
CREATE TYPE "public"."InquiryType" AS ENUM ('GENERAL', 'BILLING', 'TECH', 'WITHDRAW', 'DEPOSIT', 'PRODUCT', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."InquiryStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "public"."AttachmentStatus" AS ENUM ('ACTIVE', 'SOFT_DELETED');

-- CreateEnum
CREATE TYPE "public"."ScanStatus" AS ENUM ('PENDING', 'PASSED', 'FAILED');

-- CreateEnum
CREATE TYPE "public"."MarketingChannel" AS ENUM ('EMAIL', 'SMS', 'PUSH', 'TELEMARKETING', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."OrderStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELED');

-- CreateTable
CREATE TABLE "public"."BankAccount" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID,
    "ownerType" TEXT NOT NULL DEFAULT 'USER',
    "purpose" "public"."BankAccountPurpose" NOT NULL DEFAULT 'USER_PAYOUT',
    "bankName" TEXT NOT NULL,
    "bankCode" TEXT,
    "accountNumber" TEXT NOT NULL,
    "holderName" TEXT NOT NULL,
    "maskedNumber" TEXT,
    "last4" TEXT,
    "country" TEXT NOT NULL DEFAULT 'KR',
    "currency" TEXT NOT NULL DEFAULT 'KRW',
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "deletedAt" TIMESTAMP(3),
    "verificationStatus" "public"."VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
    "verifiedAt" TIMESTAMP(3),
    "verifiedBy" TEXT,
    "verificationRef" TEXT,
    "metadata" JSONB,

    CONSTRAINT "BankAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."History" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,
    "productId" UUID,
    "kind" "public"."HistoryKind" NOT NULL,
    "status" "public"."HistoryStatus" NOT NULL DEFAULT 'PENDING',
    "amount" DECIMAL(20,2) NOT NULL,
    "quantity" DECIMAL(38,18),
    "currency" TEXT,
    "assetSymbol" TEXT,
    "externalRef" TEXT,
    "memo" TEXT,
    "rejectReason" TEXT,
    "requestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMP(3),

    CONSTRAINT "History_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Inquiry" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID,
    "type" "public"."InquiryType" NOT NULL,
    "status" "public"."InquiryStatus" NOT NULL DEFAULT 'OPEN',
    "authorName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "assigneeId" UUID,

    CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."InquiryAttachment" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "inquiryId" UUID NOT NULL,
    "fileName" TEXT NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "fileSize" INTEGER,
    "mimeType" TEXT,
    "checksumSHA256" TEXT,
    "status" "public"."AttachmentStatus" NOT NULL DEFAULT 'ACTIVE',
    "isInline" BOOLEAN NOT NULL DEFAULT false,
    "scanStatus" "public"."ScanStatus" NOT NULL DEFAULT 'PENDING',
    "scannedAt" TIMESTAMP(3),
    "uploaderUserId" UUID,

    CONSTRAINT "InquiryAttachment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."MarketingConsent" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,
    "policyVersion" TEXT NOT NULL,
    "channel" "public"."MarketingChannel",
    "consented" BOOLEAN NOT NULL,
    "consentedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "locale" TEXT,

    CONSTRAINT "MarketingConsent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Order" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,
    "status" "public"."OrderStatus" NOT NULL DEFAULT 'PENDING',
    "totalCents" INTEGER NOT NULL,
    "paidAt" TIMESTAMP(3),
    "paymentDueAt" TIMESTAMP(3) NOT NULL DEFAULT (now() + '48:00:00'::interval),
    "idempotencyKey" TEXT,
    "contractNo" TEXT NOT NULL,
    "contractDate" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),
    "nameSnapshot" TEXT NOT NULL,
    "birthSnapshot" TIMESTAMP(3) NOT NULL,
    "emailSnapshot" TEXT NOT NULL,
    "phoneSnapshot" TEXT NOT NULL,
    "addressSnapshot" TEXT NOT NULL,
    "signatureSvg" TEXT,
    "signatureHash" TEXT,
    "approvedAt" TIMESTAMP(3),
    "approvedBy" TEXT,
    "paidBy" TEXT,
    "rejectReason" TEXT,
    "cancelAt" TIMESTAMP(3),
    "cancelBy" TEXT,
    "cancelYn" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."OrderItem" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "orderId" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "productNameSnapshot" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPriceCents" INTEGER NOT NULL,

    CONSTRAINT "OrderItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."OrderDocument" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "orderId" UUID NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "storageKey" TEXT,
    "mimeType" TEXT NOT NULL DEFAULT 'application/pdf',
    "fileSize" INTEGER,
    "sha256" TEXT,
    "versionLabel" TEXT,
    "signedAt" TIMESTAMP(3),

    CONSTRAINT "OrderDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Product" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(64) NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "canWithdraw" BOOLEAN NOT NULL DEFAULT true,
    "unit" VARCHAR(8) NOT NULL DEFAULT 'KRW',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "stoppedAt" TIMESTAMP(3),

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProductMetricDaily" (
    "id" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "totalBalance" DECIMAL(20,2) NOT NULL,
    "roi" DECIMAL(9,6) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProductMetricDaily_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProductPublic" (
    "productId" UUID NOT NULL,
    "shortDesc" VARCHAR(255) NOT NULL,
    "longDesc" TEXT NOT NULL,
    "aprBps" INTEGER NOT NULL,
    "minAmount" INTEGER NOT NULL,
    "saleStartAt" TIMESTAMP(3) NOT NULL,
    "saleEndAt" TIMESTAMP(3) NOT NULL,
    "thumbnailUrl" TEXT NOT NULL,
    "targetAmount" INTEGER NOT NULL DEFAULT 0,
    "raisedAmount" INTEGER NOT NULL DEFAULT 0,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProductPublic_pkey" PRIMARY KEY ("productId")
);

-- CreateTable
CREATE TABLE "public"."ProductYieldTier" (
    "id" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "minDays" INTEGER NOT NULL,
    "aprBps" INTEGER NOT NULL,
    "priority" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ProductYieldTier_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SupportInquiry" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,
    "type" "public"."InquiryType" NOT NULL,
    "status" "public"."InquiryStatus" NOT NULL DEFAULT 'OPEN',
    "phone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "writer" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,

    CONSTRAINT "SupportInquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SupportFile" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "inquiryId" UUID NOT NULL,
    "path" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "mime" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "scanStatus" "public"."ScanStatus" NOT NULL DEFAULT 'PENDING',
    "scannedAt" TIMESTAMP(3),
    "checksumSHA256" TEXT,

    CONSTRAINT "SupportFile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."User" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "email" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'user',
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "marketingOptIn" BOOLEAN NOT NULL DEFAULT false,
    "emailVerifiedAt" TIMESTAMP(3),
    "phoneVerifiedAt" TIMESTAMP(3),
    "dob" DATE,
    "address" TEXT,
    "addressDetail" TEXT,
    "postcode" TEXT,
    "referralCode" TEXT NOT NULL,
    "referrerId" UUID,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."UserPosition" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "quantity" DECIMAL(38,18) NOT NULL,
    "amount" DECIMAL(20,2) NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "status" "public"."PositionStatus" NOT NULL DEFAULT 'ACTIVE',
    "haltedAt" TIMESTAMP(3),
    "closedAt" TIMESTAMP(3),
    "accruedKrw" INTEGER NOT NULL DEFAULT 0,
    "availableKrw" INTEGER NOT NULL DEFAULT 0,
    "lastAccruedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserPosition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."WithdrawDailyStat" (
    "id" TEXT NOT NULL,
    "userId" UUID NOT NULL,
    "yyyymmdd" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WithdrawDailyStat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."WithdrawRequest" (
    "id" TEXT NOT NULL,
    "userId" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "positionId" UUID,
    "unit" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "fee" INTEGER NOT NULL,
    "receive" INTEGER NOT NULL,
    "bank" TEXT NOT NULL,
    "account" TEXT NOT NULL,
    "holder" TEXT NOT NULL,
    "status" "public"."WithdrawStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "approvedAt" TIMESTAMP(3),
    "rejectedAt" TIMESTAMP(3),
    "canceledAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "beforeAvailableKrw" INTEGER,

    CONSTRAINT "WithdrawRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "BankAccount_userId_isDefault_idx" ON "public"."BankAccount"("userId", "isDefault");

-- CreateIndex
CREATE INDEX "BankAccount_purpose_isActive_idx" ON "public"."BankAccount"("purpose", "isActive");

-- CreateIndex
CREATE INDEX "BankAccount_bankCode_accountNumber_idx" ON "public"."BankAccount"("bankCode", "accountNumber");

-- CreateIndex
CREATE UNIQUE INDEX "BankAccount_userId_accountNumber_key" ON "public"."BankAccount"("userId", "accountNumber");

-- CreateIndex
CREATE INDEX "History_userId_createdAt_idx" ON "public"."History"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "History_productId_createdAt_idx" ON "public"."History"("productId", "createdAt");

-- CreateIndex
CREATE INDEX "History_status_createdAt_idx" ON "public"."History"("status", "createdAt");

-- CreateIndex
CREATE INDEX "History_userId_status_kind_createdAt_idx" ON "public"."History"("userId", "status", "kind", "createdAt");

-- CreateIndex
CREATE INDEX "History_externalRef_idx" ON "public"."History"("externalRef");

-- CreateIndex
CREATE INDEX "Inquiry_userId_createdAt_idx" ON "public"."Inquiry"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "Inquiry_status_createdAt_idx" ON "public"."Inquiry"("status", "createdAt");

-- CreateIndex
CREATE INDEX "InquiryAttachment_inquiryId_idx" ON "public"."InquiryAttachment"("inquiryId");

-- CreateIndex
CREATE INDEX "InquiryAttachment_status_createdAt_idx" ON "public"."InquiryAttachment"("status", "createdAt");

-- CreateIndex
CREATE INDEX "InquiryAttachment_scanStatus_createdAt_idx" ON "public"."InquiryAttachment"("scanStatus", "createdAt");

-- CreateIndex
CREATE INDEX "MarketingConsent_userId_policyVersion_idx" ON "public"."MarketingConsent"("userId", "policyVersion");

-- CreateIndex
CREATE INDEX "MarketingConsent_createdAt_idx" ON "public"."MarketingConsent"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "MarketingConsent_userId_policyVersion_channel_key" ON "public"."MarketingConsent"("userId", "policyVersion", "channel");

-- CreateIndex
CREATE UNIQUE INDEX "Order_idempotencyKey_key" ON "public"."Order"("idempotencyKey");

-- CreateIndex
CREATE UNIQUE INDEX "Order_contractNo_key" ON "public"."Order"("contractNo");

-- CreateIndex
CREATE INDEX "Order_status_paymentDueAt_idx" ON "public"."Order"("status", "paymentDueAt");

-- CreateIndex
CREATE INDEX "Order_userId_createdAt_idx" ON "public"."Order"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "Order_approvedAt_idx" ON "public"."Order"("approvedAt");

-- CreateIndex
CREATE INDEX "Order_contractDate_idx" ON "public"."Order"("contractDate");

-- CreateIndex
CREATE INDEX "Order_contractNo_idx" ON "public"."Order"("contractNo");

-- CreateIndex
CREATE INDEX "OrderItem_orderId_idx" ON "public"."OrderItem"("orderId");

-- CreateIndex
CREATE INDEX "OrderItem_productId_idx" ON "public"."OrderItem"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "OrderItem_orderId_productId_key" ON "public"."OrderItem"("orderId", "productId");

-- CreateIndex
CREATE INDEX "OrderDocument_orderId_createdAt_idx" ON "public"."OrderDocument"("orderId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Product_slug_key" ON "public"."Product"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Product_name_key" ON "public"."Product"("name");

-- CreateIndex
CREATE INDEX "Product_isActive_displayOrder_idx" ON "public"."Product"("isActive", "displayOrder");

-- CreateIndex
CREATE INDEX "Product_createdAt_idx" ON "public"."Product"("createdAt");

-- CreateIndex
CREATE INDEX "Product_stoppedAt_idx" ON "public"."Product"("stoppedAt");

-- CreateIndex
CREATE INDEX "ProductMetricDaily_date_idx" ON "public"."ProductMetricDaily"("date");

-- CreateIndex
CREATE INDEX "ProductMetricDaily_productId_date_idx" ON "public"."ProductMetricDaily"("productId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "ProductMetricDaily_productId_date_key" ON "public"."ProductMetricDaily"("productId", "date");

-- CreateIndex
CREATE INDEX "ProductPublic_saleStartAt_saleEndAt_idx" ON "public"."ProductPublic"("saleStartAt", "saleEndAt");

-- CreateIndex
CREATE INDEX "ProductPublic_displayOrder_idx" ON "public"."ProductPublic"("displayOrder");

-- CreateIndex
CREATE INDEX "ProductYieldTier_productId_minDays_priority_idx" ON "public"."ProductYieldTier"("productId", "minDays", "priority");

-- CreateIndex
CREATE UNIQUE INDEX "ProductYieldTier_productId_minDays_key" ON "public"."ProductYieldTier"("productId", "minDays");

-- CreateIndex
CREATE INDEX "SupportInquiry_userId_createdAt_idx" ON "public"."SupportInquiry"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "SupportInquiry_status_createdAt_idx" ON "public"."SupportInquiry"("status", "createdAt");

-- CreateIndex
CREATE INDEX "SupportInquiry_type_createdAt_idx" ON "public"."SupportInquiry"("type", "createdAt");

-- CreateIndex
CREATE INDEX "SupportFile_inquiryId_idx" ON "public"."SupportFile"("inquiryId");

-- CreateIndex
CREATE INDEX "SupportFile_scanStatus_createdAt_idx" ON "public"."SupportFile"("scanStatus", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_key" ON "public"."User"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "User_referralCode_key" ON "public"."User"("referralCode");

-- CreateIndex
CREATE INDEX "User_createdAt_idx" ON "public"."User"("createdAt");

-- CreateIndex
CREATE INDEX "User_phone_idx" ON "public"."User"("phone");

-- CreateIndex
CREATE INDEX "User_dob_idx" ON "public"."User"("dob");

-- CreateIndex
CREATE INDEX "UserPosition_userId_idx" ON "public"."UserPosition"("userId");

-- CreateIndex
CREATE INDEX "UserPosition_productId_idx" ON "public"."UserPosition"("productId");

-- CreateIndex
CREATE INDEX "UserPosition_status_idx" ON "public"."UserPosition"("status");

-- CreateIndex
CREATE INDEX "UserPosition_endDate_idx" ON "public"."UserPosition"("endDate");

-- CreateIndex
CREATE UNIQUE INDEX "UserPosition_userId_productId_key" ON "public"."UserPosition"("userId", "productId");

-- CreateIndex
CREATE INDEX "WithdrawDailyStat_userId_idx" ON "public"."WithdrawDailyStat"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "WithdrawDailyStat_userId_yyyymmdd_key" ON "public"."WithdrawDailyStat"("userId", "yyyymmdd");

-- CreateIndex
CREATE INDEX "WithdrawRequest_userId_createdAt_idx" ON "public"."WithdrawRequest"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "WithdrawRequest_userId_status_idx" ON "public"."WithdrawRequest"("userId", "status");

-- CreateIndex
CREATE INDEX "WithdrawRequest_productId_status_idx" ON "public"."WithdrawRequest"("productId", "status");

-- CreateIndex
CREATE INDEX "WithdrawRequest_approvedAt_idx" ON "public"."WithdrawRequest"("approvedAt");

-- CreateIndex
CREATE INDEX "WithdrawRequest_completedAt_idx" ON "public"."WithdrawRequest"("completedAt");

-- AddForeignKey
ALTER TABLE "public"."BankAccount" ADD CONSTRAINT "BankAccount_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."History" ADD CONSTRAINT "History_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."History" ADD CONSTRAINT "History_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Inquiry" ADD CONSTRAINT "Inquiry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."InquiryAttachment" ADD CONSTRAINT "InquiryAttachment_inquiryId_fkey" FOREIGN KEY ("inquiryId") REFERENCES "public"."Inquiry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."InquiryAttachment" ADD CONSTRAINT "InquiryAttachment_uploaderUserId_fkey" FOREIGN KEY ("uploaderUserId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MarketingConsent" ADD CONSTRAINT "MarketingConsent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Order" ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."OrderItem" ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "public"."Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."OrderItem" ADD CONSTRAINT "OrderItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."OrderDocument" ADD CONSTRAINT "OrderDocument_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "public"."Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductMetricDaily" ADD CONSTRAINT "ProductMetricDaily_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductPublic" ADD CONSTRAINT "ProductPublic_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductYieldTier" ADD CONSTRAINT "ProductYieldTier_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SupportInquiry" ADD CONSTRAINT "SupportInquiry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SupportFile" ADD CONSTRAINT "SupportFile_inquiryId_fkey" FOREIGN KEY ("inquiryId") REFERENCES "public"."SupportInquiry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_referrerId_fkey" FOREIGN KEY ("referrerId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."UserPosition" ADD CONSTRAINT "UserPosition_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."UserPosition" ADD CONSTRAINT "UserPosition_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WithdrawDailyStat" ADD CONSTRAINT "WithdrawDailyStat_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WithdrawRequest" ADD CONSTRAINT "WithdrawRequest_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."WithdrawRequest" ADD CONSTRAINT "WithdrawRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
