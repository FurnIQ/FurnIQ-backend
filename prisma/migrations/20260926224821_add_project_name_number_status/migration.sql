-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "projectName" TEXT,
ADD COLUMN     "projectNumber" INTEGER NOT NULL DEFAULT 0,
ALTER COLUMN "status" SET DEFAULT 'in_progress';
