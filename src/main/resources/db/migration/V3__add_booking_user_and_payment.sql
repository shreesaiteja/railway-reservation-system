-- Add user association and payment columns to booking (safe: IF NOT EXISTS)
ALTER TABLE booking
  ADD COLUMN IF NOT EXISTS user_id BIGINT NULL,
  ADD COLUMN IF NOT EXISTS payment_method VARCHAR(100) NULL,
  ADD COLUMN IF NOT EXISTS payment_status VARCHAR(50) NULL,
  ADD COLUMN IF NOT EXISTS transaction_id VARCHAR(255) NULL;

-- (optional) index for faster lookups by user
CREATE INDEX IF NOT EXISTS idx_booking_user_id ON booking (user_id);
