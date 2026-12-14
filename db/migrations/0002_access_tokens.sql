-- Several valid access links per booking (confirmation page, confirmation email, "manage" emails).
-- Only SHA-256 hashes are stored.
CREATE TABLE booking_access_tokens (
  token_hash      text PRIMARY KEY,
  booking_id      uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  purpose         text NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  expires_at      timestamptz
);
CREATE INDEX booking_access_tokens_booking_idx ON booking_access_tokens (booking_id);
