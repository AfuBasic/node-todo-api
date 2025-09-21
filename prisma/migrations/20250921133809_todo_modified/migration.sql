/*
  Warnings:

  - You are about to drop the column `expirty` on the `Todo` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Todo" DROP COLUMN "expirty",
ADD COLUMN     "expiry" TIMESTAMP(3);
