-- CreateTable
CREATE TABLE "EditHistory" (
    "id" TEXT NOT NULL,
    "designId" TEXT NOT NULL,
    "previousComponentJson" JSONB NOT NULL,
    "previousImageUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EditHistory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "EditHistory" ADD CONSTRAINT "EditHistory_designId_fkey" FOREIGN KEY ("designId") REFERENCES "Design"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
