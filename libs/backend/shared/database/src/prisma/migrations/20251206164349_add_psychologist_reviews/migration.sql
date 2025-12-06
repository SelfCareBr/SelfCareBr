-- CreateTable
CREATE TABLE "psychologist_reviews" (
    "id" TEXT NOT NULL,
    "psychologistId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "psychologist_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "psychologist_reviews_psychologistId_userId_key" ON "psychologist_reviews"("psychologistId", "userId");

-- AddForeignKey
ALTER TABLE "psychologist_reviews" ADD CONSTRAINT "psychologist_reviews_psychologistId_fkey" FOREIGN KEY ("psychologistId") REFERENCES "psychologists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "psychologist_reviews" ADD CONSTRAINT "psychologist_reviews_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
