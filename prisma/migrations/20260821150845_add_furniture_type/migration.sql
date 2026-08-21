-- CreateTable
CREATE TABLE "FurnitureType" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "validMaterials" TEXT[],
    "minWidth" DOUBLE PRECISION,
    "maxWidth" DOUBLE PRECISION,
    "minHeight" DOUBLE PRECISION,
    "maxHeight" DOUBLE PRECISION,
    "minDepth" DOUBLE PRECISION,
    "maxDepth" DOUBLE PRECISION,

    CONSTRAINT "FurnitureType_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FurnitureType_name_key" ON "FurnitureType"("name");
