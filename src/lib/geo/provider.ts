import "server-only";
import { haversineKm } from "./places";

/** Maps/routing provider abstraction. Google Maps Platform when configured; estimate otherwise. */
export function mapsProviderConfigured(): boolean {
  return Boolean(process.env.GOOGLE_MAPS_API_KEY);
}

export interface RouteEstimate {
  km: number;
  minutes: number;
  source: "google" | "estimate";
}

/**
 * Road distance/duration. Without a provider, uses great-circle distance × 1.3 road factor and an
 * average of 65 km/h + 5 min — clearly flagged as "estimate" and only used for demo pricing.
 */
export async function routeBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }, departure?: Date): Promise<RouteEstimate> {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "routes.distanceMeters,routes.duration" },
        body: JSON.stringify({
          origin: { location: { latLng: { latitude: a.lat, longitude: a.lng } } },
          destination: { location: { latLng: { latitude: b.lat, longitude: b.lng } } },
          travelMode: "DRIVE",
          routingPreference: departure && departure > new Date() ? "TRAFFIC_AWARE" : "TRAFFIC_UNAWARE",
          departureTime: departure && departure > new Date() ? departure.toISOString() : undefined,
        }),
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = (await res.json()) as { routes?: Array<{ distanceMeters: number; duration: string }> };
        const r = data.routes?.[0];
        if (r) return { km: r.distanceMeters / 1000, minutes: Math.ceil(Number.parseInt(r.duration, 10) / 60), source: "google" };
      }
    } catch {
      /* fall through to estimate */
    }
  }
  const km = haversineKm(a, b) * 1.3;
  return { km: Math.round(km * 10) / 10, minutes: Math.ceil((km / 65) * 60 + 5), source: "estimate" };
}
