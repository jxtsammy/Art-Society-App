-- AlterTable
ALTER TABLE "User" ADD COLUMN     "idCardUrl" TEXT,
ADD COLUMN     "verificationStatus" TEXT NOT NULL DEFAULT 'pending';
