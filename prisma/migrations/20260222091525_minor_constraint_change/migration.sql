/*
  Warnings:

  - The values [DROPPED] on the enum `WatchlistStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "WatchlistStatus_new" AS ENUM ('PLANNED', 'WATCHING', 'COMPLETED');
ALTER TABLE "public"."WatchlistItem" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "WatchlistItem" ALTER COLUMN "status" TYPE "WatchlistStatus_new" USING ("status"::text::"WatchlistStatus_new");
ALTER TYPE "WatchlistStatus" RENAME TO "WatchlistStatus_old";
ALTER TYPE "WatchlistStatus_new" RENAME TO "WatchlistStatus";
DROP TYPE "public"."WatchlistStatus_old";
ALTER TABLE "WatchlistItem" ALTER COLUMN "status" SET DEFAULT 'PLANNED';
COMMIT;
