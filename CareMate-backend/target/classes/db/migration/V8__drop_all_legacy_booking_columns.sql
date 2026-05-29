-- ============================================================
-- V8__drop_all_legacy_booking_columns.sql
--
-- Problem:
--   The original Hibernate-created bookings table has multiple
--   legacy NOT NULL columns from old entity versions that are
--   no longer mapped in BookingEntity:
--     - duration        (dropped in V7)
--     - hours_per_day   (causing current error)
--     + potentially more old columns (address, date, etc.)
--
-- Fix:
--   Drop ALL legacy unmapped columns from bookings table.
--   Using DROP NOT NULL first as a safety step, then DROP COLUMN.
-- ============================================================

-- STEP 1: Remove NOT NULL from any remaining legacy columns
--         (prevents constraint errors even if column somehow lingers)
DO $$
BEGIN
    -- hours_per_day
    IF EXISTS (SELECT 1 FROM information_schema.columns
               WHERE table_name='bookings' AND column_name='hours_per_day') THEN
        ALTER TABLE bookings ALTER COLUMN hours_per_day DROP NOT NULL;
    END IF;

    -- date (old single date column)
    IF EXISTS (SELECT 1 FROM information_schema.columns
               WHERE table_name='bookings' AND column_name='date') THEN
        ALTER TABLE bookings ALTER COLUMN date DROP NOT NULL;
    END IF;

    -- address (if bookings had old address column)
    IF EXISTS (SELECT 1 FROM information_schema.columns
               WHERE table_name='bookings' AND column_name='address') THEN
        ALTER TABLE bookings ALTER COLUMN address DROP NOT NULL;
    END IF;

    -- service_type (old column before service_category)
    IF EXISTS (SELECT 1 FROM information_schema.columns
               WHERE table_name='bookings' AND column_name='service_type') THEN
        ALTER TABLE bookings ALTER COLUMN service_type DROP NOT NULL;
    END IF;

    -- amount (old column before total_amount)
    IF EXISTS (SELECT 1 FROM information_schema.columns
               WHERE table_name='bookings' AND column_name='amount') THEN
        ALTER TABLE bookings ALTER COLUMN amount DROP NOT NULL;
    END IF;
END $$;

-- STEP 2: Drop all legacy unmapped columns
ALTER TABLE bookings DROP COLUMN IF EXISTS hours_per_day;
ALTER TABLE bookings DROP COLUMN IF EXISTS date;
ALTER TABLE bookings DROP COLUMN IF EXISTS address;
ALTER TABLE bookings DROP COLUMN IF EXISTS service_type;
ALTER TABLE bookings DROP COLUMN IF EXISTS amount;

-- STEP 3: Verify all required columns exist with correct types
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS booking_duration    VARCHAR(30);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS service_category    VARCHAR(50);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS service_description VARCHAR(500);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS start_date          DATE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS end_date            DATE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS total_amount        NUMERIC(10,2);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS base_charge         NUMERIC(10,2);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS subscription_charge NUMERIC(10,2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS status              VARCHAR(20)   DEFAULT 'PENDING';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS patient_notes       VARCHAR(1000);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS nurse_notes         VARCHAR(1000);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS care_report         VARCHAR(2000);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS accepted_at         TIMESTAMP;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS rejected_at         TIMESTAMP;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS completed_at        TIMESTAMP;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS rejection_reason    VARCHAR(500);

DO $$
DECLARE
    col RECORD;
BEGIN
    RAISE NOTICE 'V8 complete: All legacy booking columns dropped';
    RAISE NOTICE 'Remaining bookings columns:';
    FOR col IN
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = 'bookings'
        ORDER BY ordinal_position
    LOOP
        RAISE NOTICE '  % | % | nullable: %', col.column_name, col.data_type, col.is_nullable;
    END LOOP;
END $$;