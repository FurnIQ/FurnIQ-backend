-- AlterTable
ALTER TABLE "Design" ADD COLUMN     "city" TEXT,
ADD COLUMN     "hasSetHub" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "hub" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "city" TEXT,
ADD COLUMN     "hasSetHub" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "hub" TEXT;
