import { SRC } from "../sources";
import type { BlogPost } from "../types";
import { routeRows } from "../helpers";

const near = ["palma", "palmanova", "magaluf", "santa-ponsa", "andratx", "port-andratx", "soller"];

export const closestResorts: BlogPost = {
  id: "closest-resorts-to-palma-airport",
  cluster: "destinations",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
  services: ["airport", "hotelVilla"],
  routes: ["palma", "palmanova", "magaluf", "santa-ponsa", "port-andratx", "soller", "alcudia", "cala-dor"],
  related: ["where-to-stay-in-mallorca", "palma-airport-guide", "taxi-from-palma-airport"],
  booking: { from: "pmi" },
  sources: [SRC.aenaBus, SRC.wikiPmi],
  locales: {
    en: {
      slug: "closest-resorts-to-palma-airport",
      title: "Closest Resorts to Palma Airport, with Transfer Times",
      description: "Which Mallorca resorts are closest to Palma Airport? Can Pastilla, Playa de Palma, Palma, Palmanova, Magaluf and more, with distances and transfer times.",
      h1: "Closest resorts to Palma Airport (with transfer times)",
      excerpt: "Every resort within about 35 minutes of PMI, from Can Pastilla and Playa de Palma to Palmanova, Magaluf and Santa Ponsa, with what each is like.",
      answer:
        "The closest resorts to Palma Airport are **Can Pastilla** (about 5 minutes) and **S'Arenal / Playa de Palma** (about 10–15 minutes), on the bay right next to the airport. **Palma city centre** is about 20 minutes away. West of Palma, **[Palmanova](@destination:palmanova)** and **[Magaluf](@destination:magaluf)** take 22–25 minutes and **[Santa Ponsa](@destination:santa-ponsa)** about 28. If a short transfer matters most (young children, a short break, a late flight), these are your best options. The northern and eastern resorts, such as Alcúdia or Cala d'Or, take around 50–60 minutes.",
      seo: { primaryKeyword: "resorts near palma airport", secondaryKeywords: ["closest resort to palma airport", "closest resorts to palma airport", "nearest resort to palma airport", "resorts close to palma airport", "majorca resorts near airport", "beach resorts near palma airport", "best resorts near palma airport"], volume: 200, kd: 0, clusterVolume: 1560, excelId: 8, source: "excel" },
      sections: [
        {
          id: "overview",
          heading: "All the resorts within 35 minutes of the airport",
          blocks: [
            { type: "table", caption: "Distance and transfer time from Palma Airport", head: ["Destination", "Distance", "Time"], rows: [
              ["Can Pastilla", "About 3 km", "About 5 min"],
              ["S'Arenal / Playa de Palma", "About 7 km", "10–15 min"],
              ...routeRows(near, "en"),
            ], note: "Approximate road distances and times without heavy traffic." },
          ],
        },
        {
          id: "within-15",
          heading: "Under 15 minutes: Can Pastilla and Playa de Palma",
          blocks: [
            { type: "p", text: "**Can Pastilla** and **S'Arenal** sit at either end of Playa de Palma, a long sandy beach with a promenade that runs for several kilometres along the bay. You can be on the sand within a quarter of an hour of landing, which is ideal for a short break, a late arrival or a stopover." },
            { type: "ul", items: [
              "**Can Pastilla:** the nearest, quieter end, with a small marina and hotels along the promenade.",
              "**S'Arenal / Playa de Palma:** the livelier end, with lots of hotels, bars and restaurants, popular with groups of friends.",
            ] },
            { type: "p", text: "Being so close to the runways, some parts of these areas hear aircraft noise. EMT bus A2 links the airport with S'Arenal; see our [Palma Airport bus guide](@blog:palma-airport-bus)." },
          ],
        },
        {
          id: "palma",
          heading: "About 20 minutes: Palma city",
          blocks: [
            { type: "p", text: "[Palma](@destination:palma) is the choice for a city break: the cathedral, the old town, restaurants, shopping and the seafront. City beaches such as Ciutat Jardí and Portixol are close by. Read [Palma Airport to Palma city centre](@blog:palma-airport-to-palma-city-centre) for every way to get there." },
          ],
        },
        {
          id: "south-west",
          heading: "20–35 minutes: the south-west coast",
          blocks: [
            { type: "p", text: "West of Palma, the coast of Calvià and Andratx has the largest concentration of beach resorts close to the airport, all reached quickly along the Ma-1 motorway." },
            { type: "ul", items: [
              "**Illetes and Portals Nous:** small coves, upmarket hotels and the Puerto Portals marina, just beyond Palma.",
              "**[Palmanova](@destination:palmanova):** calm sandy beaches with gentle water, a favourite with families.",
              "**[Magaluf](@destination:magaluf):** big hotels, nightlife and water parks nearby; also family-friendly hotels along the beach.",
              "**[Santa Ponsa](@destination:santa-ponsa):** a wide sheltered bay with golf courses nearby, popular with families and couples.",
              "**Peguera:** relaxed resort with several beaches and a pedestrian main street.",
              "**[Port d'Andratx](@destination:port-andratx) and [Andratx](@destination:andratx):** a quieter, upmarket harbour and its inland town, about 35 minutes away.",
            ] },
            { type: "cta", title: "Short transfer, fixed price", text: "Book your transfer to any of these resorts with the driver waiting in arrivals.", button: "Get my transfer price", href: "@book?from=pmi" },
          ],
        },
        {
          id: "choose",
          heading: "Which nearby resort suits you?",
          blocks: [
            { type: "table", caption: "Resorts near the airport by type of trip", head: ["Trip", "Best nearby options", "From the airport"], rows: [
              ["Families with young children", "[Palmanova](@destination:palmanova), [Santa Ponsa](@destination:santa-ponsa)", "22–28 min"],
              ["Short break or stopover", "Can Pastilla, [Palma](@destination:palma)", "5–20 min"],
              ["Nightlife", "[Magaluf](@destination:magaluf), S'Arenal", "10–25 min"],
              ["Couples and quiet", "Illetes, [Port d'Andratx](@destination:port-andratx)", "15–35 min"],
              ["Mountains and walking", "[Sóller](@destination:soller)", "About 35 min"],
            ] },
          ],
        },
        {
          id: "further",
          heading: "Worth the extra time: the north and the east",
          blocks: [
            { type: "p", text: "If you want long, shallow beaches, the bay of [Alcúdia](@destination:alcudia) and [Playa de Muro](@destination:playa-de-muro) are about 50 minutes away. For coves on the east coast, [Cala d'Or](@destination:cala-dor) and [Calas de Mallorca](@destination:calas-de-mallorca) take 50–55 minutes. Those transfers are longer, but on a one- or two-week holiday the extra half hour is often worth it." },
            { type: "p", text: "We compare every area in [where to stay in Mallorca](@blog:where-to-stay-in-mallorca)." },
          ],
        },
        {
          id: "tips",
          heading: "Tips for a short airport transfer",
          blocks: [
            { type: "ul", items: [
              "On short routes, the airport taxi minimum fare (€16.95) often applies: see our [taxi fares from Palma Airport](@blog:taxi-from-palma-airport).",
              "With a group or lots of luggage, a single [private transfer](@service:airport) avoids splitting into several taxis.",
              "Staying at a villa near Palma or in the south-west? See our [hotel and villa transfers](@service:hotelVilla).",
              "Arriving late? A nearby resort means less time on the road with tired children. More tips in our [Palma Airport guide](@blog:palma-airport-guide).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "What is the closest beach to Palma Airport?", a: "Playa de Palma, between Can Pastilla and S'Arenal, starts just a few minutes from the airport." },
        { q: "Which resorts are within 30 minutes of Palma Airport?", a: "Can Pastilla, Playa de Palma, Palma city centre, Palmanova, Magaluf and Santa Ponsa." },
        { q: "What is the best family resort near Palma Airport?", a: "Palmanova and Santa Ponsa are popular with families: calm beaches and about 22–28 minutes from the airport." },
        { q: "Is there aircraft noise near Palma Airport?", a: "Parts of Can Pastilla and Playa de Palma are very close to the runways, so you may hear aircraft. If that matters to you, check reviews of the specific hotel." },
      ],
    },
    es: {
      slug: "zonas-cerca-aeropuerto-palma",
      title: "Zonas y playas más cerca del aeropuerto de Palma (con tiempos)",
      description: "¿Qué zonas de Mallorca están más cerca del aeropuerto de Palma? Can Pastilla, Playa de Palma, Palma, Palmanova, Magaluf y más, con distancias y tiempos.",
      h1: "Zonas más cercanas al aeropuerto de Palma (con tiempos de traslado)",
      excerpt: "Todas las zonas a menos de unos 35 minutos del aeropuerto, de Can Pastilla y la Playa de Palma a Palmanova, Magaluf y Santa Ponsa, con cómo es cada una.",
      answer:
        "Las zonas más cercanas al aeropuerto de Palma son **Can Pastilla** (unos 5 minutos) y **S'Arenal / Playa de Palma** (10–15 minutos), en la bahía junto al aeropuerto. El **centro de Palma** está a unos 20 minutos. Al oeste, **[Palmanova](@destination:palmanova)** y **[Magaluf](@destination:magaluf)** quedan a 22–25 minutos y **[Santa Ponsa](@destination:santa-ponsa)**, a unos 28. Si lo que más te importa es un traslado corto (niños pequeños, escapada, vuelo de noche), son tus mejores opciones. El norte y el este, como Alcúdia o Cala d'Or, quedan a unos 50–60 minutos.",
      seo: { primaryKeyword: "playas cerca del aeropuerto de palma", secondaryKeywords: ["zonas cerca aeropuerto palma", "hotel cerca aeropuerto palma playa", "playa más cercana aeropuerto palma"], volume: null, kd: null, clusterVolume: null, excelId: null, source: "proposed", note: "Traducción del EN8; apoya ES7 (hoteles cerca del aeropuerto)." },
      sections: [
        {
          id: "resumen",
          heading: "Todas las zonas a menos de 35 minutos del aeropuerto",
          blocks: [
            { type: "table", caption: "Distancia y tiempo desde el aeropuerto de Palma", head: ["Destino", "Distancia", "Tiempo"], rows: [
              ["Can Pastilla", "Unos 3 km", "Unos 5 min"],
              ["S'Arenal / Playa de Palma", "Unos 7 km", "10–15 min"],
              ...routeRows(near, "es"),
            ], note: "Distancias y tiempos aproximados por carretera sin tráfico denso." },
          ],
        },
        {
          id: "menos-15",
          heading: "A menos de 15 minutos: Can Pastilla y Playa de Palma",
          blocks: [
            { type: "p", text: "**Can Pastilla** y **S'Arenal** están en los extremos de la Playa de Palma, una playa larga de arena con un paseo de varios kilómetros a lo largo de la bahía. Puedes estar en la arena un cuarto de hora después de aterrizar, ideal para escapadas, llegadas tarde o escalas." },
            { type: "ul", items: [
              "**Can Pastilla:** el extremo más cercano y tranquilo, con un pequeño puerto deportivo y hoteles en primera línea.",
              "**S'Arenal / Playa de Palma:** el extremo más animado, con muchos hoteles, bares y restaurantes, popular entre grupos de amigos.",
            ] },
            { type: "p", text: "Al estar tan cerca de las pistas, en algunas partes se oye el tráfico aéreo. El bus A2 de la EMT une el aeropuerto con S'Arenal: más en el [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
          ],
        },
        {
          id: "palma",
          heading: "Unos 20 minutos: la ciudad de Palma",
          blocks: [
            { type: "p", text: "[Palma](@destination:palma) es la opción para una escapada urbana: catedral, casco antiguo, restaurantes, compras y paseo marítimo. Cerca están playas urbanas como Ciutat Jardí o Portixol. Todas las formas de llegar en [cómo ir del aeropuerto de Palma al centro](@blog:palma-airport-to-palma-city-centre)." },
          ],
        },
        {
          id: "suroeste",
          heading: "20–35 minutos: la costa suroeste",
          blocks: [
            { type: "p", text: "Al oeste de Palma, la costa de Calvià y Andratx concentra la mayor oferta de zonas de playa cerca del aeropuerto, todas bien comunicadas por la autopista Ma-1." },
            { type: "ul", items: [
              "**Illetes y Portals Nous:** calas pequeñas, hoteles de categoría y el puerto deportivo de Puerto Portals, nada más salir de Palma.",
              "**[Palmanova](@destination:palmanova):** playas tranquilas de arena y agua poco profunda, muy familiares.",
              "**[Magaluf](@destination:magaluf):** grandes hoteles, ocio nocturno y parques acuáticos cerca; también hoteles familiares frente a la playa.",
              "**[Santa Ponsa](@destination:santa-ponsa):** bahía amplia y resguardada, con campos de golf cerca, popular entre familias y parejas.",
              "**Peguera:** ambiente tranquilo, varias playas y una calle principal peatonal.",
              "**[Port d'Andratx](@destination:port-andratx) y [Andratx](@destination:andratx):** puerto tranquilo y exclusivo y su pueblo de interior, a unos 35 minutos.",
            ] },
            { type: "cta", title: "Trayecto corto, precio cerrado", text: "Reserva tu traslado a cualquiera de estas zonas con el conductor esperando en llegadas.", button: "Consultar precio", href: "@book?from=pmi" },
          ],
        },
        {
          id: "elegir",
          heading: "¿Qué zona cercana te conviene?",
          blocks: [
            { type: "table", caption: "Zonas cerca del aeropuerto según tu viaje", head: ["Viaje", "Mejores opciones cercanas", "Desde el aeropuerto"], rows: [
              ["Familias con niños pequeños", "[Palmanova](@destination:palmanova), [Santa Ponsa](@destination:santa-ponsa)", "22–28 min"],
              ["Escapada o escala", "Can Pastilla, [Palma](@destination:palma)", "5–20 min"],
              ["Ocio nocturno", "[Magaluf](@destination:magaluf), S'Arenal", "10–25 min"],
              ["Parejas y tranquilidad", "Illetes, [Port d'Andratx](@destination:port-andratx)", "15–35 min"],
              ["Montaña y senderismo", "[Sóller](@destination:soller)", "Unos 35 min"],
            ] },
          ],
        },
        {
          id: "mas-lejos",
          heading: "Merece la pena el trayecto: norte y este",
          blocks: [
            { type: "p", text: "Si buscas playas largas y poco profundas, la bahía de [Alcúdia](@destination:alcudia) y [Playa de Muro](@destination:playa-de-muro) están a unos 50 minutos. Para calas en la costa este, [Cala d'Or](@destination:cala-dor) y [Calas de Mallorca](@destination:calas-de-mallorca) están a 50–55 minutos. Son traslados más largos, pero en unas vacaciones de una o dos semanas esa media hora extra suele compensar." },
            { type: "p", text: "Comparamos todas las zonas en [dónde alojarse en Mallorca](@blog:where-to-stay-in-mallorca)." },
          ],
        },
        {
          id: "consejos",
          heading: "Consejos para un traslado corto",
          blocks: [
            { type: "ul", items: [
              "En trayectos cortos suele aplicarse la carrera mínima del taxi desde el aeropuerto (16,95 €): mira [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport).",
              "Con un grupo o mucho equipaje, un solo [traslado privado](@service:airport) evita repartirse en varios taxis.",
              "¿Te alojas en una villa cerca de Palma o en el suroeste? Mira los [traslados a hoteles y villas](@service:hotelVilla).",
              "¿Llegas tarde? Una zona cercana significa menos carretera con niños cansados. Más consejos en la [guía del aeropuerto de Palma](@blog:palma-airport-guide).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "¿Cuál es la playa más cercana al aeropuerto de Palma?", a: "La Playa de Palma, entre Can Pastilla y S'Arenal, empieza a pocos minutos del aeropuerto." },
        { q: "¿Qué zonas están a menos de 30 minutos del aeropuerto?", a: "Can Pastilla, Playa de Palma, el centro de Palma, Palmanova, Magaluf y Santa Ponsa." },
        { q: "¿Cuál es la mejor zona para familias cerca del aeropuerto?", a: "Palmanova y Santa Ponsa son muy elegidas por familias: playas tranquilas y a unos 22–28 minutos del aeropuerto." },
        { q: "¿Se oyen los aviones cerca del aeropuerto de Palma?", a: "Algunas partes de Can Pastilla y la Playa de Palma están muy cerca de las pistas, así que puede oírse el tráfico aéreo. Si te importa, revisa opiniones del hotel concreto." },
      ],
    },
  },
};
