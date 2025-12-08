-- CreateTable
CREATE TABLE "psychologistAvailabilities" (
    "psychologistId" TEXT NOT NULL,
    "weekDay" TEXT NOT NULL,
    "timeSlots" TEXT[],

    CONSTRAINT "psychologistAvailabilities_pkey" PRIMARY KEY ("psychologistId","weekDay")
);

-- AddForeignKey
ALTER TABLE "psychologistAvailabilities" ADD CONSTRAINT "psychologistAvailabilities_psychologistId_fkey" FOREIGN KEY ("psychologistId") REFERENCES "psychologists"("id") ON DELETE CASCADE ON UPDATE CASCADE;
