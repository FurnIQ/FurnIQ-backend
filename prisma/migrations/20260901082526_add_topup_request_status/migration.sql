-- AlterTable
ALTER TABLE "CreditTransaction" ADD COLUMN     "note" TEXT,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'completed';
