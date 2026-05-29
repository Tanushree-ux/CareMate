-- ============================================================
-- V3__full_schema_sync.sql
-- Full schema sync for fresh database
-- Creates all missing tables and columns
-- ============================================================

-- favorite_nurses table (the primary missing table)
CREATE TABLE IF NOT EXISTS favorite_nurses (
    id          BIGSERIAL PRIMARY KEY,
    patient_id  BIGINT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    nurse_id    BIGINT NOT NULL REFERENCES nurses(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT NOW(),
    UNIQUE(patient_id, nurse_id)
);

-- subscriptions table
CREATE TABLE IF NOT EXISTS subscriptions (
    id              BIGSERIAL PRIMARY KEY,
    patient_id      BIGINT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    plan            VARCHAR(20) NOT NULL,
    amount          NUMERIC(10,2),
    start_date      DATE,
    end_date        DATE,
    is_active       BOOLEAN DEFAULT TRUE,
    auto_renew      BOOLEAN DEFAULT FALSE,
    cancelled_at    TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- payments table
CREATE TABLE IF NOT EXISTS payments (
    id              BIGSERIAL PRIMARY KEY,
    booking_id      BIGINT REFERENCES bookings(id) ON DELETE SET NULL,
    patient_id      BIGINT REFERENCES patients(id) ON DELETE SET NULL,
    amount          NUMERIC(10,2),
    payment_method  VARCHAR(50),
    transaction_id  VARCHAR(100),
    status          VARCHAR(20) DEFAULT 'PENDING',
    paid_at         TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- nurse_license_verification_logs table
CREATE TABLE IF NOT EXISTS nurse_license_verification_logs (
    id               BIGSERIAL PRIMARY KEY,
    nurse_id         BIGINT NOT NULL REFERENCES nurses(id) ON DELETE CASCADE,
    admin_id         BIGINT,
    previous_status  VARCHAR(30) NOT NULL,
    new_status       VARCHAR(30) NOT NULL,
    remarks          VARCHAR(1000),
    action_at        TIMESTAMP NOT NULL DEFAULT NOW()
);

-- nurse_service_categories table
CREATE TABLE IF NOT EXISTS nurse_service_categories (
    nurse_id         BIGINT NOT NULL REFERENCES nurses(id) ON DELETE CASCADE,
    service_category VARCHAR(50) NOT NULL,
    PRIMARY KEY (nurse_id, service_category)
);

-- nurse_booking_durations table
CREATE TABLE IF NOT EXISTS nurse_booking_durations (
    nurse_id         BIGINT NOT NULL REFERENCES nurses(id) ON DELETE CASCADE,
    booking_duration VARCHAR(30) NOT NULL,
    PRIMARY KEY (nurse_id, booking_duration)
);

-- ============================================================
-- Add missing columns to existing tables
-- ============================================================

-- nurses table missing columns
ALTER TABLE nurses
    ADD COLUMN IF NOT EXISTS password                      VARCHAR(255),
    ADD COLUMN IF NOT EXISTS age                           INTEGER,
    ADD COLUMN IF NOT EXISTS gender                        VARCHAR(20),
    ADD COLUMN IF NOT EXISTS nurse_type                    VARCHAR(50),
    ADD COLUMN IF NOT EXISTS nursing_registration_number   VARCHAR(50),
    ADD COLUMN IF NOT EXISTS state_nursing_council         VARCHAR(60),
    ADD COLUMN IF NOT EXISTS registration_year             INTEGER,
    ADD COLUMN IF NOT EXISTS name_as_per_certificate       VARCHAR(100),
    ADD COLUMN IF NOT EXISTS nursing_certificate_image     VARCHAR(500),
    ADD COLUMN IF NOT EXISTS selfie_with_certificate_image VARCHAR(500),
    ADD COLUMN IF NOT EXISTS verification_status           VARCHAR(30) DEFAULT 'PENDING_VERIFICATION',
    ADD COLUMN IF NOT EXISTS verification_rejection_reason VARCHAR(1000),
    ADD COLUMN IF NOT EXISTS verified_at                   TIMESTAMP,
    ADD COLUMN IF NOT EXISTS verified_by_admin_id          BIGINT,
    ADD COLUMN IF NOT EXISTS specializations               VARCHAR(1000),
    ADD COLUMN IF NOT EXISTS about_me                      VARCHAR(2000),
    ADD COLUMN IF NOT EXISTS profile_image2                VARCHAR(500);

-- patients table missing columns
ALTER TABLE patients
    ADD COLUMN IF NOT EXISTS password                VARCHAR(255),
    ADD COLUMN IF NOT EXISTS age                     INTEGER,
    ADD COLUMN IF NOT EXISTS hospital_report_image   VARCHAR(500),
    ADD COLUMN IF NOT EXISTS category                VARCHAR(50),
    ADD COLUMN IF NOT EXISTS medical_notes           VARCHAR(1000),
    ADD COLUMN IF NOT EXISTS address                 VARCHAR(500),
    ADD COLUMN IF NOT EXISTS city                    VARCHAR(100),
    ADD COLUMN IF NOT EXISTS state                   VARCHAR(100),
    ADD COLUMN IF NOT EXISTS pincode                 VARCHAR(6),
    ADD COLUMN IF NOT EXISTS family_mobile_no        VARCHAR(10),
    ADD COLUMN IF NOT EXISTS family_email            VARCHAR(255),
    ADD COLUMN IF NOT EXISTS family_contact_name     VARCHAR(100),
    ADD COLUMN IF NOT EXISTS active_subscription_id  BIGINT;

-- admins table missing columns
ALTER TABLE admins
    ADD COLUMN IF NOT EXISTS password    VARCHAR(255),
    ADD COLUMN IF NOT EXISTS is_active   BOOLEAN DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS role        VARCHAR(20) DEFAULT 'ADMIN',
    ADD COLUMN IF NOT EXISTS created_at  TIMESTAMP DEFAULT NOW(),
    ADD COLUMN IF NOT EXISTS updated_at  TIMESTAMP DEFAULT NOW();

-- bookings table missing columns
ALTER TABLE bookings
    ADD COLUMN IF NOT EXISTS service_category    VARCHAR(50),
    ADD COLUMN IF NOT EXISTS booking_duration    VARCHAR(30),
    ADD COLUMN IF NOT EXISTS service_description VARCHAR(500),
    ADD COLUMN IF NOT EXISTS patient_notes       VARCHAR(1000),
    ADD COLUMN IF NOT EXISTS nurse_notes         VARCHAR(1000),
    ADD COLUMN IF NOT EXISTS care_report         VARCHAR(2000),
    ADD COLUMN IF NOT EXISTS accepted_at         TIMESTAMP,
    ADD COLUMN IF NOT EXISTS rejected_at         TIMESTAMP,
    ADD COLUMN IF NOT EXISTS completed_at        TIMESTAMP,
    ADD COLUMN IF NOT EXISTS rejection_reason    VARCHAR(500),
    ADD COLUMN IF NOT EXISTS subscription_discount NUMERIC(10,2) DEFAULT 0,
    ADD COLUMN IF NOT EXISTS base_charge         NUMERIC(10,2);

-- Remove old age constraint on patients
ALTER TABLE patients DROP CONSTRAINT IF EXISTS patients_age_check;
ALTER TABLE patients DROP CONSTRAINT IF EXISTS chk_patient_age;

-- ============================================================
-- All performance indexes
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_nurses_verification_status   ON nurses(verification_status);
CREATE INDEX IF NOT EXISTS idx_nurses_status                ON nurses(status);
CREATE INDEX IF NOT EXISTS idx_nurses_nurse_type            ON nurses(nurse_type);
CREATE INDEX IF NOT EXISTS idx_nurses_gender                ON nurses(gender);
CREATE INDEX IF NOT EXISTS idx_patients_email               ON patients(email);
CREATE INDEX IF NOT EXISTS idx_patients_mobile              ON patients(mobile_no);
CREATE INDEX IF NOT EXISTS idx_patients_category            ON patients(category);
CREATE INDEX IF NOT EXISTS idx_patients_is_active           ON patients(is_active);
CREATE INDEX IF NOT EXISTS idx_bookings_nurse_status        ON bookings(nurse_id, status);
CREATE INDEX IF NOT EXISTS idx_bookings_patient_status      ON bookings(patient_id, status);
CREATE INDEX IF NOT EXISTS idx_bookings_service_category    ON bookings(service_category);
CREATE INDEX IF NOT EXISTS idx_subscriptions_patient_active ON subscriptions(patient_id, is_active);
CREATE INDEX IF NOT EXISTS idx_subscriptions_end_date       ON subscriptions(end_date);
CREATE INDEX IF NOT EXISTS idx_favorite_nurses_patient      ON favorite_nurses(patient_id);
CREATE INDEX IF NOT EXISTS idx_favorite_nurses_nurse        ON favorite_nurses(nurse_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_role_read ON notifications(user_id, user_role, is_read);
CREATE INDEX IF NOT EXISTS idx_reviews_nurse_id             ON reviews(nurse_id);
CREATE INDEX IF NOT EXISTS idx_reviews_patient_id           ON reviews(patient_id);
CREATE INDEX IF NOT EXISTS idx_verification_logs_nurse_id   ON nurse_license_verification_logs(nurse_id);

DO $$
BEGIN
    RAISE NOTICE 'V3 complete: All missing tables created, all missing columns added, all indexes created';
END $$;