import { error, json } from "@/lib/http";
import { inServiceArea } from "@/lib/geo/places";

export async function GET(req: Request) {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  const url = new URL(req.url);
  const id = url.searchParams.get("id") ?? "";
  if (!key || !/^g:[A-Za-z0-9_-]{10,300}$/.test(id)) return error("not_found", 404);
  const locale = url.searchParams.get("locale") === "es" ? "es" : "en";
  const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id.slice(2))}?languageCode=${locale}`, {
    headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "id,displayName,formattedAddress,location,types" },
    signal: AbortSignal.timeout(4000),
  }).catch(() => null);
  if (!res?.ok) return error("upstream", 502);
  const p = (await res.json()) as { displayName?: { text: string }; formattedAddress?: string; location?: { latitude: number; longitude: number }; types?: string[] };
  if (!p.location) return error("not_found", 404);
  const loc = { lat: p.location.latitude, lng: p.location.longitude };
  if (!inServiceArea(loc)) return error("outside_area", 422);
  return json({ id, label: p.displayName?.text ? `${p.displayName.text}${p.formattedAddress ? `, ${p.formattedAddress}` : ""}`.slice(0, 200) : p.formattedAddress ?? "", ...loc, type: p.types?.includes("lodging") ? "hotel" : "address" });
}
