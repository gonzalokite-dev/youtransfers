import "server-only";
import type { TariffConfig } from "@/lib/config/tariffs";
import type { Queryable } from "@/lib/db/client";

export interface Window {
  start: Date;
  end: Date;
}

/**
 * Time a vehicle is busy for one leg: dead-head from base to pickup + prep buffer before the pickup,
 * then the journey, dead-head back to base and a post buffer.
 */
export function occupationWindow(t: TariffConfig, pickupAt: Date, journeyMinutes: number, toPickupMinutes: number, backToBaseMinutes: number): Window {
  const start = new Date(pickupAt.getTime() - (toPickupMinutes + t.prepBufferMinutes) * 60000);
  const end = new Date(pickupAt.getTime() + (journeyMinutes + backToBaseMinutes + t.postBufferMinutes) * 60000);
  return { start, end };
}

export const rangeLiteral = (w: Window) => `[${w.start.toISOString()},${w.end.toISOString()})`;

/** Releases holds whose time is up, and expires their unpaid bookings. */
export async function releaseExpiredHolds(q: Queryable): Promise<void> {
  const released = await q.query<{ booking_id: string | null }>(
    `UPDATE vehicle_allocations SET released_at = now(), reason = 'hold_expired'
     WHERE kind = 'hold' AND released_at IS NULL AND expires_at < now()
     RETURNING booking_id`,
  );
  const ids = [...new Set(released.map((r) => r.booking_id).filter(Boolean))] as string[];
  if (ids.length) {
    await q.query(`UPDATE bookings SET status = 'expired', updated_at = now() WHERE id = ANY($1::uuid[]) AND status = 'pending_payment'`, [ids]);
  }
}

/** Active vehicles of a category free for the whole window (expired holds count as free). */
export async function freeVehicles(q: Queryable, categoryCode: string, w: Window): Promise<string[]> {
  const rows = await q.query<{ id: string }>(
    `SELECT v.id FROM vehicles v
     WHERE v.category_code = $1 AND v.active
       AND NOT EXISTS (
         SELECT 1 FROM vehicle_allocations a
         WHERE a.vehicle_id = v.id AND a.released_at IS NULL
           AND NOT (a.kind = 'hold' AND a.expires_at < now())
           AND a.during && $2::tstzrange)
     ORDER BY v.code`,
    [categoryCode, rangeLiteral(w)],
  );
  return rows.map((r) => r.id);
}

export class NoAvailabilityError extends Error {
  constructor() {
    super("no_availability");
  }
}

/**
 * Allocates `count` vehicles for every window (one per leg) inside the caller's transaction.
 * The exclusion constraint makes concurrent double-allocation impossible: a race surfaces as
 * SQLSTATE 23P01 and is reported as no availability.
 */
export async function allocate(
  q: Queryable,
  args: { categoryCode: string; count: number; legs: Array<{ legId: string; window: Window }>; bookingId: string; kind: "hold" | "assignment"; expiresAt?: Date },
): Promise<void> {
  await releaseExpiredHolds(q);
  for (const leg of args.legs) {
    const free = await freeVehicles(q, args.categoryCode, leg.window);
    if (free.length < args.count) throw new NoAvailabilityError();
    for (const vehicleId of free.slice(0, args.count)) {
      try {
        await q.query(
          `INSERT INTO vehicle_allocations (vehicle_id, kind, booking_id, leg_id, during, expires_at) VALUES ($1,$2,$3,$4,$5::tstzrange,$6)`,
          [vehicleId, args.kind, args.bookingId, leg.legId, rangeLiteral(leg.window), args.expiresAt ?? null],
        );
      } catch (e) {
        if (isExclusionViolation(e)) throw new NoAvailabilityError();
        throw e;
      }
    }
  }
}

export function isExclusionViolation(e: unknown): boolean {
  const err = e as { code?: string; message?: string };
  return err?.code === "23P01" || /conflicting key value violates exclusion constraint/i.test(err?.message ?? "");
}
