-- youtransfers — initial schema. Money in minor units (cents, EUR). Instants in timestamptz (UTC);
-- wall-clock times are entered and displayed in Europe/Madrid.
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE vehicle_categories (
  code            text PRIMARY KEY,
  status          text NOT NULL CHECK (status IN ('confirmed','pending','demo')),
  name_en         text NOT NULL,
  name_es         text NOT NULL,
  seats           int  NOT NULL CHECK (seats > 0),
  large_luggage   int  NOT NULL CHECK (large_luggage >= 0),
  hand_luggage    int  NOT NULL CHECK (hand_luggage >= 0),
  active          boolean NOT NULL DEFAULT true,
  sort_order      int NOT NULL DEFAULT 0
);

CREATE TABLE vehicles (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code            text NOT NULL UNIQUE,
  category_code   text NOT NULL REFERENCES vehicle_categories(code),
  label           text NOT NULL,
  plate           text,
  status          text NOT NULL CHECK (status IN ('confirmed','pending','demo')),
  active          boolean NOT NULL DEFAULT true,
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE drivers (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name            text NOT NULL,
  phone           text,
  languages       text[] NOT NULL DEFAULT '{}',
  active          boolean NOT NULL DEFAULT true,
  created_at      timestamptz NOT NULL DEFAULT now()
);

-- Quote snapshots: the price shown to the customer, frozen until expires_at.
CREATE TABLE quotes (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request         jsonb NOT NULL,
  options         jsonb NOT NULL,
  tariff_version  text NOT NULL,
  is_demo         boolean NOT NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  expires_at      timestamptz NOT NULL
);

CREATE TABLE bookings (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference           text NOT NULL UNIQUE,
  status              text NOT NULL CHECK (status IN (
                        'pending_payment','confirmed','pending_confirmation','payment_received_unconfirmed',
                        'request_received','cancelled','expired','completed','no_show','refunded')),
  locale              text NOT NULL,
  quote_id            uuid REFERENCES quotes(id),
  category_code       text NOT NULL REFERENCES vehicle_categories(code),
  vehicles_needed     int NOT NULL CHECK (vehicles_needed > 0),
  trip_type           text NOT NULL CHECK (trip_type IN ('oneway','return')),
  adults              int NOT NULL, children int NOT NULL DEFAULT 0, infants int NOT NULL DEFAULT 0,
  luggage             int NOT NULL DEFAULT 0, hand_luggage int NOT NULL DEFAULT 0, special_luggage int NOT NULL DEFAULT 0,
  extras              jsonb NOT NULL DEFAULT '[]',
  price_breakdown     jsonb NOT NULL,
  total_minor         int NOT NULL CHECK (total_minor >= 0),
  currency            text NOT NULL DEFAULT 'EUR',
  customer_name       text NOT NULL,
  customer_email      text NOT NULL,
  customer_phone      text NOT NULL,
  customer_country    text,
  notes               text,
  marketing_consent   boolean NOT NULL DEFAULT false,
  terms_accepted_at   timestamptz NOT NULL,
  manage_token_hash   text NOT NULL,
  idempotency_key     text NOT NULL UNIQUE,
  payment_provider    text NOT NULL,
  payment_session_id  text,
  paid_at             timestamptz,
  is_demo             boolean NOT NULL,
  source              text NOT NULL DEFAULT 'web',
  created_at          timestamptz NOT NULL DEFAULT now(),
  updated_at          timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX bookings_email_idx ON bookings (lower(customer_email));
CREATE INDEX bookings_status_idx ON bookings (status);

CREATE TABLE booking_legs (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id      uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  direction       text NOT NULL CHECK (direction IN ('outbound','return')),
  pickup_label    text NOT NULL, pickup_lat double precision NOT NULL, pickup_lng double precision NOT NULL,
  dropoff_label   text NOT NULL, dropoff_lat double precision NOT NULL, dropoff_lng double precision NOT NULL,
  pickup_at       timestamptz NOT NULL,
  est_minutes     int NOT NULL,
  est_km          numeric(7,1) NOT NULL,
  flight_number   text,
  pickup_details  text,
  UNIQUE (booking_id, direction)
);
CREATE INDEX booking_legs_pickup_idx ON booking_legs (pickup_at);

-- Anti-overbooking: one row per vehicle occupation. Active rows (released_at IS NULL) of the same
-- vehicle can never overlap — enforced by Postgres, not by application code.
CREATE TABLE vehicle_allocations (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id      uuid NOT NULL REFERENCES vehicles(id),
  kind            text NOT NULL CHECK (kind IN ('hold','assignment','block')),
  booking_id      uuid REFERENCES bookings(id) ON DELETE CASCADE,
  leg_id          uuid REFERENCES booking_legs(id) ON DELETE CASCADE,
  during          tstzrange NOT NULL,
  expires_at      timestamptz,
  released_at     timestamptz,
  reason          text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  CHECK (kind <> 'hold' OR expires_at IS NOT NULL),
  CONSTRAINT vehicle_no_overlap EXCLUDE USING gist (vehicle_id WITH =, during WITH &&) WHERE (released_at IS NULL)
);
CREATE INDEX vehicle_allocations_booking_idx ON vehicle_allocations (booking_id);

CREATE TABLE driver_allocations (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_id       uuid NOT NULL REFERENCES drivers(id),
  leg_id          uuid REFERENCES booking_legs(id) ON DELETE CASCADE,
  during          tstzrange NOT NULL,
  released_at     timestamptz,
  CONSTRAINT driver_no_overlap EXCLUDE USING gist (driver_id WITH =, during WITH &&) WHERE (released_at IS NULL)
);

-- Signed webhook events, stored once (idempotency by provider event id).
CREATE TABLE payment_events (
  id              text PRIMARY KEY,
  provider        text NOT NULL,
  type            text NOT NULL,
  booking_id      uuid REFERENCES bookings(id),
  payload         jsonb NOT NULL,
  received_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE booking_events (
  id              bigserial PRIMARY KEY,
  booking_id      uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  type            text NOT NULL,
  data            jsonb NOT NULL DEFAULT '{}',
  actor           text NOT NULL DEFAULT 'system',
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE leads (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_type       text NOT NULL,
  locale          text NOT NULL,
  name            text NOT NULL,
  email           text NOT NULL,
  phone           text,
  company         text,
  dates           text,
  people          int,
  details         text NOT NULL,
  status          text NOT NULL DEFAULT 'new',
  created_at      timestamptz NOT NULL DEFAULT now()
);

-- Outbound email queue. In development/test emails are never sent: they stay here (and are logged).
CREATE TABLE email_outbox (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  to_address      text NOT NULL,
  template        text NOT NULL,
  locale          text NOT NULL,
  subject         text NOT NULL,
  html            text NOT NULL,
  text_body       text NOT NULL,
  booking_id      uuid REFERENCES bookings(id) ON DELETE SET NULL,
  status          text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','sent','failed','suppressed')),
  attempts        int NOT NULL DEFAULT 0,
  last_error      text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  sent_at         timestamptz
);

CREATE TABLE rate_limits (
  key             text PRIMARY KEY,
  count           int NOT NULL,
  window_start    timestamptz NOT NULL
);
