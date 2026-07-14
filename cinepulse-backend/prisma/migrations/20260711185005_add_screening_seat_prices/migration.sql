-- AlterTable
ALTER TABLE "Ticket" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "holdExpiresAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "ScreeningSeat" (
    "id" SERIAL NOT NULL,
    "screeningId" INTEGER NOT NULL,
    "seatId" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,

    CONSTRAINT "ScreeningSeat_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ScreeningSeat_screeningId_seatId_key" ON "ScreeningSeat"("screeningId", "seatId");

-- CreateIndex
CREATE INDEX "Ticket_status_holdExpiresAt_idx" ON "Ticket"("status", "holdExpiresAt");

-- AddForeignKey
ALTER TABLE "ScreeningSeat" ADD CONSTRAINT "ScreeningSeat_screeningId_fkey" FOREIGN KEY ("screeningId") REFERENCES "Screening"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScreeningSeat" ADD CONSTRAINT "ScreeningSeat_seatId_fkey" FOREIGN KEY ("seatId") REFERENCES "Seat"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
