-- ============================================================
-- V2__nurse_license_verification.sql
-- Migration: Nurse professional license verification system
-- Replaces Aadhaar-based verification with nursing council
-- registration number verification
-- Author: CareMate Dev Team
-- Date: 2026-03-03
-- ============================================================


-- ============================================================
-- STEP 1: Add new columns to nurses table
-- All use IF NOT EXISTS to be safe if partial migration occurred
-- ============================================================

ALTER TABLE nurses
    ADD COLUMN IF NOT EXISTS age INTEGER,
    ADD COLUMN IF NOT EXISTS gender VARCHAR(20),
    ADD COLUMN IF NOT EXISTS nurse_type VARCHAR(50),
    ADD COLUMN IF NOT EXISTS nursing_registration_number VARCHAR(50),
    ADD COLUMN IF NOT EXISTS state_nursing_council VARCHAR(60),
    ADD COLUMN IF NOT EXISTS registration_year INTEGER,
    ADD COLUMN IF NOT EXISTS name_as_per_certificate VARCHAR(100),
    ADD COLUMN IF NOT EXISTS nursing_certificate_image VARCHAR(500),
    ADD COLUMN IF NOT EXISTS selfie_with_certificate_image VARCHAR(500),
    ADD COLUMN IF NOT EXISTS verification_status VARCHAR(30) DEFAULT 'PENDING_VERIFICATION',
    ADD COLUMN IF NOT EXISTS verification_rejection_reason VARCHAR(1000),
    ADD COLUMN IF NOT EXISTS verified_at TIMESTAMP,
    ADD COLUMN IF NOT EXISTS verified_by_admin_id BIGINT;


-- ============================================================
-- STEP 2: Make profile_image2 nullable
-- (was NOT NULL before, now optional)
-- ============================================================

ALTER TABLE nurses
    ALTER COLUMN profile_image2 DROP NOT NULL;


-- ============================================================
-- STEP 3: Add UNIQUE constraint on nursing_registration_number
-- Only add if column was just created above
-- ============================================================

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'nurses_nursing_registration_number_key'
    ) THEN
        ALTER TABLE nurses
            ADD CONSTRAINT nurses_nursing_registration_number_key
            UNIQUE (nursing_registration_number);
    END IF;
END $$;


-- ============================================================
-- STEP 4: Set default verification_status for existing nurses
-- Existing nurses who registered before this migration
-- are set to PENDING_VERIFICATION so admin can verify them
-- ============================================================

UPDATE nurses
SET verification_status = 'PENDING_VERIFICATION'
WHERE verification_status IS NULL;

-- Make verification_status NOT NULL after setting defaults
ALTER TABLE nurses
    ALTER COLUMN verification_status SET NOT NULL,
    ALTER COLUMN verification_status SET DEFAULT 'PENDING_VERIFICATION';


-- ============================================================
-- STEP 5: Create nurse_service_categories join table
-- Maps nurses to the service categories they offer
-- e.g., ELDERLY_CARE, POST_HOSPITAL_CARE, etc.
-- ============================================================

CREATE TABLE IF NOT EXISTS nurse_service_categories (
    nurse_id   BIGINT      NOT NULL REFERENCES nurses(id) ON DELETE CASCADE,
    service_category VARCHAR(50) NOT NULL,
    PRIMARY KEY (nurse_id, service_category)
);


-- ============================================================
-- STEP 6: Create nurse_booking_durations join table
-- Maps nurses to booking durations they accept
-- e.g., HOURLY, EIGHT_HOURS, TWELVE_HOURS, TWENTY_FOUR_HOURS
-- ============================================================

CREATE TABLE IF NOT EXISTS nurse_booking_durations (
    nurse_id         BIGINT      NOT NULL REFERENCES nurses(id) ON DELETE CASCADE,
    booking_duration VARCHAR(30) NOT NULL,
    PRIMARY KEY (nurse_id, booking_duration)
);


-- ============================================================
-- STEP 7: Create nurse_license_verification_logs table
-- Audit trail of every verification status change
-- ============================================================

CREATE TABLE IF NOT EXISTS nurse_license_verification_logs (
    id               BIGSERIAL    PRIMARY KEY,
    nurse_id         BIGINT       NOT NULL REFERENCES nurses(id) ON DELETE CASCADE,
    admin_id         BIGINT,
    previous_status  VARCHAR(30)  NOT NULL,
    new_status       VARCHAR(30)  NOT NULL,
    remarks          VARCHAR(1000),
    action_at        TIMESTAMP    NOT NULL DEFAULT NOW()
);


-- ============================================================
-- STEP 8: Update bookings table
-- Add service_category, booking_duration, service_description
-- (patient now selects what type of care they need)
-- ============================================================

ALTER TABLE bookings
    ADD COLUMN IF NOT EXISTS service_category    VARCHAR(50),
    ADD COLUMN IF NOT EXISTS booking_duration    VARCHAR(30),
    ADD COLUMN IF NOT EXISTS service_description VARCHAR(500);

-- Rename subscriptionCharge column to subscription_discount for clarity
-- Only rename if old column exists and new one doesn't
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'bookings' AND column_name = 'subscription_charge'
    ) AND NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'bookings' AND column_name = 'subscription_discount'
    ) THEN
        ALTER TABLE bookings
            RENAME COLUMN subscription_charge TO subscription_discount;
    END IF;
END $$;


-- ============================================================
-- STEP 9: Create performance indexes
-- ============================================================

-- Nurse verification and search indexes
CREATE INDEX IF NOT EXISTS idx_nurses_verification_status
    ON nurses(verification_status);

CREATE INDEX IF NOT EXISTS idx_nurses_status
    ON nurses(status);

CREATE INDEX IF NOT EXISTS idx_nurses_nurse_type
    ON nurses(nurse_type);

CREATE INDEX IF NOT EXISTS idx_nurses_gender
    ON nurses(gender);

-- Booking indexes
CREATE INDEX IF NOT EXISTS idx_bookings_service_category
    ON bookings(service_category);

CREATE INDEX IF NOT EXISTS idx_bookings_patient_id
    ON bookings(patient_id);

CREATE INDEX IF NOT EXISTS idx_bookings_nurse_id
    ON bookings(nurse_id);

CREATE INDEX IF NOT EXISTS idx_bookings_status
    ON bookings(status);

-- Compound index for nurse booking queries
CREATE INDEX IF NOT EXISTS idx_bookings_nurse_status
    ON bookings(nurse_id, status);

-- Compound index for patient booking queries
CREATE INDEX IF NOT EXISTS idx_bookings_patient_status
    ON bookings(patient_id, status);

-- Verification logs index
CREATE INDEX IF NOT EXISTS idx_verification_logs_nurse_id
    ON nurse_license_verification_logs(nurse_id);

CREATE INDEX IF NOT EXISTS idx_verification_logs_action_at
    ON nurse_license_verification_logs(action_at DESC);


-- ============================================================
-- STEP 10: Log this migration in application audit
-- ============================================================

DO $$
BEGIN
    RAISE NOTICE 'V2 Migration complete: Nurse license verification system added';
    RAISE NOTICE 'New tables: nurse_service_categories, nurse_booking_durations, nurse_license_verification_logs';
    RAISE NOTICE 'Modified tables: nurses (12 new columns), bookings (3 new columns)';
END $$;