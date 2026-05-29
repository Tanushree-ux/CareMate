-- ============================================================
-- V4__fix_payments_and_remaining_columns.sql
-- Fix: payments table missing columns from PaymentEntity
-- ============================================================

-- payments table - all possible columns PaymentEntity may have
ALTER TABLE payments
    ADD COLUMN IF NOT EXISTS failed_at          TIMESTAMP,
    ADD COLUMN IF NOT EXISTS failure_reason     VARCHAR(500),
    ADD COLUMN IF NOT EXISTS payment_gateway    VARCHAR(100),
    ADD COLUMN IF NOT EXISTS gateway_order_id   VARCHAR(100),
    ADD COLUMN IF NOT EXISTS gateway_payment_id VARCHAR(100),
    ADD COLUMN IF NOT EXISTS gateway_signature  VARCHAR(500),
    ADD COLUMN IF NOT EXISTS refund_amount      NUMERIC(10,2),
    ADD COLUMN IF NOT EXISTS refunded_at        TIMESTAMP,
    ADD COLUMN IF NOT EXISTS refund_reason      VARCHAR(500),
    ADD COLUMN IF NOT EXISTS currency           VARCHAR(10) DEFAULT 'INR',
    ADD COLUMN IF NOT EXISTS description        VARCHAR(500),
    ADD COLUMN IF NOT EXISTS updated_at         TIMESTAMP DEFAULT NOW();

DO $$
BEGIN
    RAISE NOTICE 'V4 complete: payments table fully synced';
END $$;