-- AlterTable
ALTER TABLE "psychologists" ADD COLUMN     "refreshToken" TEXT;

-- CreateTable
CREATE TABLE "psychologistConfirmationCodes" (
    "id" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "confirmationCode" TEXT NOT NULL,
    "objectiveType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "psychologistConfirmationCodes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "psychologistConfirmationCodes_phone_confirmationCode_key" ON "psychologistConfirmationCodes"("phone", "confirmationCode");
