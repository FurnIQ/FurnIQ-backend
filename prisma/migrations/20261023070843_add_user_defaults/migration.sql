-- AlterTable
ALTER TABLE "User" ADD COLUMN     "deliveryOutsidePrice" DOUBLE PRECISION,
ADD COLUMN     "deliveryWithinPrice" DOUBLE PRECISION,
ADD COLUMN     "labourRate" DOUBLE PRECISION,
ADD COLUMN     "overheadPercent" DOUBLE PRECISION,
ADD COLUMN     "profitMarginPercent" DOUBLE PRECISION;
