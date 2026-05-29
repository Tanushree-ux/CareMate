-- ============================================================
-- V7__drop_legacy_booking_duration_column.sql
--
-- Problem:
--   The original Hibernate-created bookings table had a column
--   named "duration" (VARCHAR, NOT NULL). The entity was later
--   refactored to use "booking_duration" instead.
--   This causes: "null value in column duration violates not-null
--   constraint" on every booking INSERT because the old column
--   is never populated by the app anymore.
--
-- Fix:
--   1. Drop the NOT NULL constraint from old "duration" column
--   2. Drop the old "duration" column entirely (it is unmapped)
--   3. Ensure "booking_duration" column exists and is correct
-- ============================================================

-- STEP 1: Drop NOT NULL constraint first (so no insert failures
-- even briefly if app restarts mid-migration)
ALTER TABLE bookings
    ALTER COLUMN duration DROP NOT NULL;

-- STEP 2: Drop the legacy unmapped column entirely
ALTER TABLE bookings
    DROP COLUMN IF EXISTS duration;

-- STEP 3: Ensure booking_duration column exists and is nullable
-- (Hibernate will validate entity field mapping against this)
ALTER TABLE bookings
    ADD COLUMN IF NOT EXISTS booking_duration VARCHAR(30);

DO $$
BEGIN
    RAISE NOTICE 'V7 complete: legacy "duration" column dropped, "booking_duration" confirmed present';
END $$;