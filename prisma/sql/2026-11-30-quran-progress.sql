-- Quran progress tracker: one row per surah per user.
-- Run this once in the Neon SQL Editor before deploying the /quran feature.

DO $$ BEGIN
  CREATE TYPE "QuranStatus" AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS "QuranProgress" (
    "id"        TEXT NOT NULL,
    "userId"    TEXT NOT NULL,
    "surah"     INTEGER NOT NULL,
    "status"    "QuranStatus" NOT NULL DEFAULT 'NOT_STARTED',
    "lastAyah"  INTEGER,
    "memorized" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "QuranProgress_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "QuranProgress_surah_range" CHECK ("surah" BETWEEN 1 AND 114),
    CONSTRAINT "QuranProgress_last_ayah_range" CHECK ("lastAyah" IS NULL OR "lastAyah" BETWEEN 0 AND 286)
);

CREATE UNIQUE INDEX IF NOT EXISTS "QuranProgress_userId_surah_key"
    ON "QuranProgress"("userId", "surah");

CREATE INDEX IF NOT EXISTS "QuranProgress_userId_status_idx"
    ON "QuranProgress"("userId", "status");

DO $$ BEGIN
  ALTER TABLE "QuranProgress"
    ADD CONSTRAINT "QuranProgress_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
