import { error, json } from "@/lib/http";
import { MALLORCA_BOUNDS } from "@/lib/geo/places";

/** Address/hotel autocomplete proxy (Google Places API New). The API key never reaches the browser. */
export async function GET(req: Request) {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return json({ results: [] });
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").slice(0, 100);
  const locale = url.searchParams.get("locale") === "es" ? "es" : "en";
  if (q.length < 3) return json({ results: [] });
  const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key },
    body: JSON.stringify({
      input: q, languageCode: locale, includedRegionCodes: ["es"],
      locationRestriction: { rectangle: { low: { latitude: MALLORCA_BOUNDS.minLat, longitude: MALLORCA_BOUNDS.minLng }, high: { latitude: MALLORCA_BOUNDS.maxLat, longitude: MALLORCA_BOUNDS.maxLng } } },
    }),
    signal: AbortSignal.timeout(4000),
  }).catch(() => null);
  if (!res?.ok) return error("upstream", 502);
  const data = (await res.json()) as { suggestions?: Array<{ placePrediction?: { placeId: string; structuredFormat?: { mainText?: { text: string }; secondaryText?: { text: string } } } }> };
  return json({
    results: (data.suggestions ?? []).flatMap((s) => (s.placePrediction ? [{ id: `g:${s.placePrediction.placeId}`, label: s.placePrediction.structuredFormat?.mainText?.text ?? "", secondary: s.placePrediction.structuredFormat?.secondaryText?.text }] : [])),
  });
}
