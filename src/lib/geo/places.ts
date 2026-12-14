/**
 * Built-in gazetteer for Mallorca. Used for autocomplete when no maps API key is configured and to
 * preselect routes on landing pages. Coordinates are approximate town/area centroids (WGS84).
 * When GOOGLE_MAPS_API_KEY is set, Places Autocomplete adds hotels, villas and street addresses.
 */
export type PlaceType = "airport" | "port" | "town" | "resort" | "city";

export interface Place {
  id: string;
  name: string;
  aliases: string[];
  type: PlaceType;
  lat: number;
  lng: number;
}

export const places: Place[] = [
  { id: "pmi", name: "Palma de Mallorca Airport (PMI)", aliases: ["aeropuerto de palma", "aeroport de palma", "palma airport", "son sant joan", "pmi", "airport", "aeropuerto"], type: "airport", lat: 39.5517, lng: 2.7388 },
  { id: "palma-port", name: "Port of Palma (cruise terminal)", aliases: ["puerto de palma", "palma cruise port", "estación marítima palma", "terminal cruceros"], type: "port", lat: 39.5545, lng: 2.6305 },
  { id: "alcudia-port-ferry", name: "Port d'Alcúdia ferry terminal", aliases: ["alcudia ferry", "estación marítima alcudia"], type: "port", lat: 39.8352, lng: 3.1405 },
  { id: "palma", name: "Palma (city centre)", aliases: ["palma de mallorca", "palma centro", "palma city"], type: "city", lat: 39.5696, lng: 2.6502 },
  { id: "alcudia", name: "Alcúdia", aliases: ["alcudia"], type: "town", lat: 39.8533, lng: 3.1214 },
  { id: "port-alcudia", name: "Port d'Alcúdia", aliases: ["puerto alcudia", "port alcudia", "puerto de alcudia"], type: "resort", lat: 39.8425, lng: 3.1343 },
  { id: "playa-de-muro", name: "Playa de Muro", aliases: ["platja de muro", "muro beach"], type: "resort", lat: 39.8045, lng: 3.1185 },
  { id: "can-picafort", name: "Can Picafort", aliases: ["ca'n picafort"], type: "resort", lat: 39.7661, lng: 3.1552 },
  { id: "magaluf", name: "Magaluf", aliases: [], type: "resort", lat: 39.5065, lng: 2.5353 },
  { id: "palmanova", name: "Palmanova", aliases: ["palma nova"], type: "resort", lat: 39.5235, lng: 2.5395 },
  { id: "santa-ponsa", name: "Santa Ponsa", aliases: ["santa ponça", "santa ponsa"], type: "resort", lat: 39.5103, lng: 2.4777 },
  { id: "peguera", name: "Peguera", aliases: ["paguera"], type: "resort", lat: 39.5381, lng: 2.4495 },
  { id: "camp-de-mar", name: "Camp de Mar", aliases: [], type: "resort", lat: 39.5363, lng: 2.4229 },
  { id: "andratx", name: "Andratx", aliases: [], type: "town", lat: 39.5755, lng: 2.4206 },
  { id: "port-andratx", name: "Port d'Andratx", aliases: ["puerto de andratx", "port andratx"], type: "resort", lat: 39.5436, lng: 2.3878 },
  { id: "portals-nous", name: "Portals Nous", aliases: ["puerto portals"], type: "resort", lat: 39.5312, lng: 2.5698 },
  { id: "illetes", name: "Illetes", aliases: ["illetas"], type: "resort", lat: 39.5416, lng: 2.5937 },
  { id: "can-pastilla", name: "Can Pastilla", aliases: [], type: "resort", lat: 39.5352, lng: 2.7167 },
  { id: "s-arenal", name: "S'Arenal", aliases: ["el arenal", "arenal", "playa de palma"], type: "resort", lat: 39.5047, lng: 2.7493 },
  { id: "calas-de-mallorca", name: "Calas de Mallorca", aliases: ["cales de mallorca"], type: "resort", lat: 39.4935, lng: 3.2705 },
  { id: "cala-dor", name: "Cala d'Or", aliases: ["cala dor"], type: "resort", lat: 39.3726, lng: 3.2309 },
  { id: "porto-colom", name: "Porto Colom", aliases: ["portocolom"], type: "resort", lat: 39.4196, lng: 3.2613 },
  { id: "porto-cristo", name: "Porto Cristo", aliases: [], type: "resort", lat: 39.5402, lng: 3.3333 },
  { id: "cala-millor", name: "Cala Millor", aliases: [], type: "resort", lat: 39.5966, lng: 3.3835 },
  { id: "cala-bona", name: "Cala Bona", aliases: [], type: "resort", lat: 39.6136, lng: 3.3936 },
  { id: "sa-coma", name: "Sa Coma", aliases: [], type: "resort", lat: 39.5806, lng: 3.3721 },
  { id: "cala-ratjada", name: "Cala Ratjada", aliases: ["cala rajada"], type: "resort", lat: 39.7124, lng: 3.4644 },
  { id: "pollensa", name: "Pollença", aliases: ["pollensa"], type: "town", lat: 39.8772, lng: 3.0163 },
  { id: "puerto-pollensa", name: "Port de Pollença", aliases: ["puerto pollensa", "port de pollensa"], type: "resort", lat: 39.9058, lng: 3.0836 },
  { id: "soller", name: "Sóller", aliases: ["soller"], type: "town", lat: 39.7667, lng: 2.7153 },
  { id: "port-de-soller", name: "Port de Sóller", aliases: ["puerto de soller", "port de soller"], type: "resort", lat: 39.7956, lng: 2.6949 },
  { id: "valldemossa", name: "Valldemossa", aliases: [], type: "town", lat: 39.7102, lng: 2.6223 },
  { id: "deia", name: "Deià", aliases: ["deya", "deia"], type: "town", lat: 39.7479, lng: 2.6487 },
  { id: "colonia-sant-jordi", name: "Colònia de Sant Jordi", aliases: ["colonia de sant jordi", "colonia sant jordi"], type: "resort", lat: 39.3197, lng: 2.9917 },
  { id: "santanyi", name: "Santanyí", aliases: ["santanyi"], type: "town", lat: 39.3546, lng: 3.1282 },
  { id: "manacor", name: "Manacor", aliases: [], type: "town", lat: 39.5696, lng: 3.2096 },
  { id: "inca", name: "Inca", aliases: [], type: "town", lat: 39.7211, lng: 2.9108 },
  { id: "arta", name: "Artà", aliases: ["arta"], type: "town", lat: 39.6936, lng: 3.3497 },
  { id: "llucmajor", name: "Llucmajor", aliases: [], type: "town", lat: 39.4903, lng: 2.8906 },
];

export const placeById = new Map(places.map((p) => [p.id, p]));

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").trim();

export function searchPlaces(query: string, limit = 8): Place[] {
  const q = norm(query);
  if (q.length < 2) return [];
  const scored = places
    .map((p) => {
      const names = [p.name, ...p.aliases].map(norm);
      let score = 0;
      for (const n of names) {
        if (n === q) score = Math.max(score, 100);
        else if (n.startsWith(q)) score = Math.max(score, 80);
        else if (n.split(/\s+/).some((w) => w.startsWith(q))) score = Math.max(score, 60);
        else if (n.includes(q)) score = Math.max(score, 40);
      }
      if (p.type === "airport") score += 5;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.p);
}

/** Great-circle distance in km. */
export function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Rough bounding box of Mallorca (service area check for ordinary bookings). */
export const MALLORCA_BOUNDS = { minLat: 39.25, maxLat: 39.97, minLng: 2.3, maxLng: 3.48 };
export function inServiceArea(p: { lat: number; lng: number }): boolean {
  const b = MALLORCA_BOUNDS;
  return p.lat >= b.minLat && p.lat <= b.maxLat && p.lng >= b.minLng && p.lng <= b.maxLng;
}
