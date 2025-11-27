-- CreateTable
CREATE TABLE "psychologists" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "crp" TEXT NOT NULL,
    "avatar" TEXT,
    "bio" TEXT,
    "specialties" TEXT[],
    "pricePerSession" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "psychologists_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "psychologists_email_key" ON "psychologists"("email");

-- CreateIndex
CREATE UNIQUE INDEX "psychologists_phone_key" ON "psychologists"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "psychologists_crp_key" ON "psychologists"("crp");
