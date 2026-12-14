import { SRC } from "../sources";
import type { BlogPost } from "../types";
import { routeRows } from "../helpers";

const near = ["palma", "palmanova", "magaluf", "santa-ponsa", "andratx", "port-andratx", "soller"];

export const closestResorts: BlogPost = {
  id: "closest-resorts-to-palma-airport",
  cluster: "destinations",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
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
      excerpt: "The resorts within 30 minutes of PMI, from Can Pastilla and Playa de Palma to Palmanova and Magaluf, with distances and times.",
      answer:
        "The closest resorts to Palma Airport are **Can Pastilla** (about 5 minutes) and **S'Arenal / Playa de Palma** (about 10–15 minutes), on the bay right next to the airport. **Palma city centre** is about 20 minutes away, and the south-west resorts of **[Palmanova](@destination:palmanova)** and **[Magaluf](@destination:magaluf)** about 22–25 minutes. The northern and eastern resorts, such as Alcúdia or Cala d'Or, take around 50–60 minutes.",
      seo: { primaryKeyword: "resorts near palma airport", secondaryKeywords: ["closest resort to palma airport", "nearest beach to palma airport", "resorts close to palma airport", "hotels near palma airport beach"], volume: 200, kd: 0, clusterVolume: 1560, excelId: 8, source: "excel" },
      sections: [
        {
          id: "within-15",
          heading: "Under 15 minutes: Can Pastilla and Playa de Palma",
          blocks: [
            { type: "p", text: "**Can Pastilla** and **S'Arenal**, at either end of the long Playa de Palma beach, are the nearest resorts to the airport, about 3–7 km away by road. They suit short breaks and late arrivals. Being so close to the runways, some parts of these areas hear aircraft noise." },
            { type: "p", text: "EMT bus A2 links the airport with S'Arenal; see our [Palma Airport bus guide](@blog:palma-airport-bus)." },
          ],
        },
        {
          id: "within-30",
          heading: "Under 30 minutes: Palma and the south-west",
          blocks: [
            { type: "table", caption: "Distance and transfer time from Palma Airport", head: ["Destination", "Distance", "Time"], rows: routeRows(near, "en"), note: "Approximate road distances and times without heavy traffic." },
            { type: "ul", items: [
              "**[Palma](@destination:palma):** city break, restaurants, the cathedral and the old town.",
              "**[Palmanova](@destination:palmanova):** calm sandy beaches, popular with families.",
              "**[Magaluf](@destination:magaluf):** big hotels, nightlife and water parks nearby.",
              "**[Santa Ponsa](@destination:santa-ponsa):** a wide sheltered bay and golf courses nearby.",
              "**[Port d'Andratx](@destination:port-andratx):** quieter, upmarket harbour, about 35 minutes away.",
            ] },
            { type: "cta", title: "Short transfer, fixed price", text: "Book your transfer to any of these resorts with the driver waiting in arrivals.", button: "Get my transfer price", href: "@book?from=pmi" },
          ],
        },
        {
          id: "further",
          heading: "Worth the extra time: the north and the east",
          blocks: [
            { type: "p", text: "If you want long, shallow beaches, the bay of [Alcúdia](@destination:alcudia) and [Playa de Muro](@destination:playa-de-muro) are about 50 minutes away. For coves on the east coast, [Cala d'Or](@destination:cala-dor) and [Calas de Mallorca](@destination:calas-de-mallorca) take 50–55 minutes. For the mountains, [Sóller](@destination:soller) is about 35 minutes through the tunnel." },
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
              "Staying at a villa near Palma? See our [hotel and villa transfers](@service:hotelVilla).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "What is the closest beach to Palma Airport?", a: "Playa de Palma, between Can Pastilla and S'Arenal, starts just a few minutes from the airport." },
        { q: "Is there aircraft noise near Palma Airport?", a: "Parts of Can Pastilla and Playa de Palma are very close to the runways, so you may hear aircraft. If that matters to you, check reviews of the specific hotel." },
        { q: "Which resorts are within 30 minutes of Palma Airport?", a: "Can Pastilla, Playa de Palma, Palma city centre, Palmanova, Magaluf and Santa Ponsa." },
      ],
    },
    es: {
      slug: "zonas-cerca-aeropuerto-palma",
      title: "Zonas y playas más cerca del aeropuerto de Palma (con tiempos)",
      description: "¿Qué zonas de Mallorca están más cerca del aeropuerto de Palma? Can Pastilla, Playa de Palma, Palma, Palmanova, Magaluf y más, con distancias y tiempos.",
      h1: "Zonas más cercanas al aeropuerto de Palma (con tiempos de traslado)",
      excerpt: "Las zonas a menos de 30 minutos del aeropuerto, de Can Pastilla y la Playa de Palma a Palmanova y Magaluf, con distancias y tiempos.",
      answer:
        "Las zonas más cercanas al aeropuerto de Palma son **Can Pastilla** (unos 5 minutos) y **S'Arenal / Playa de Palma** (10–15 minutos), en la bahía junto al aeropuerto. El **centro de Palma** está a unos 20 minutos y **[Palmanova](@destination:palmanova)** y **[Magaluf](@destination:magaluf)**, a 22–25 minutos. El norte y el este, como Alcúdia o Cala d'Or, quedan a unos 50–60 minutos.",
      seo: { primaryKeyword: "playas cerca del aeropuerto de palma", secondaryKeywords: ["zonas cerca aeropuerto palma", "hotel cerca aeropuerto palma playa", "playa más cercana aeropuerto palma"], volume: null, kd: null, clusterVolume: null, excelId: null, source: "proposed", note: "Traducción del EN8; apoya ES7 (hoteles cerca del aeropuerto)." },
      sections: [
        {
          id: "menos-15",
          heading: "A menos de 15 minutos: Can Pastilla y Playa de Palma",
          blocks: [
            { type: "p", text: "**Can Pastilla** y **S'Arenal**, en los extremos de la Playa de Palma, son las zonas más cercanas, a unos 3–7 km por carretera. Encajan para escapadas cortas y llegadas tarde. Al estar tan cerca de las pistas, en algunas partes se oye el tráfico aéreo." },
            { type: "p", text: "El bus A2 de la EMT une el aeropuerto con S'Arenal: más en el [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
          ],
        },
        {
          id: "menos-30",
          heading: "A menos de 30 minutos: Palma y el suroeste",
          blocks: [
            { type: "table", caption: "Distancia y tiempo desde el aeropuerto de Palma", head: ["Destino", "Distancia", "Tiempo"], rows: routeRows(near, "es"), note: "Distancias y tiempos aproximados por carretera sin tráfico denso." },
            { type: "ul", items: [
              "**[Palma](@destination:palma):** escapada urbana, restaurantes, catedral y casco antiguo.",
              "**[Palmanova](@destination:palmanova):** playas tranquilas de arena, muy familiares.",
              "**[Magaluf](@destination:magaluf):** grandes hoteles, ocio nocturno y parques acuáticos cerca.",
              "**[Santa Ponsa](@destination:santa-ponsa):** bahía amplia y resguardada, con campos de golf cerca.",
              "**[Port d'Andratx](@destination:port-andratx):** puerto tranquilo y exclusivo, a unos 35 minutos.",
            ] },
            { type: "cta", title: "Trayecto corto, precio cerrado", text: "Reserva tu traslado a cualquiera de estas zonas con el conductor esperando en llegadas.", button: "Consultar precio", href: "@book?from=pmi" },
          ],
        },
        {
          id: "mas-lejos",
          heading: "Merece la pena el trayecto: norte y este",
          blocks: [
            { type: "p", text: "Si buscas playas largas y poco profundas, la bahía de [Alcúdia](@destination:alcudia) y [Playa de Muro](@destination:playa-de-muro) están a unos 50 minutos. Para calas en la costa este, [Cala d'Or](@destination:cala-dor) y [Calas de Mallorca](@destination:calas-de-mallorca) están a 50–55 minutos. Para la montaña, [Sóller](@destination:soller) queda a unos 35 minutos por el túnel." },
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
              "¿Te alojas en una villa cerca de Palma? Mira los [traslados a hoteles y villas](@service:hotelVilla).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "¿Cuál es la playa más cercana al aeropuerto de Palma?", a: "La Playa de Palma, entre Can Pastilla y S'Arenal, empieza a pocos minutos del aeropuerto." },
        { q: "¿Se oyen los aviones cerca del aeropuerto de Palma?", a: "Algunas partes de Can Pastilla y la Playa de Palma están muy cerca de las pistas, así que puede oírse el tráfico aéreo. Si te importa, revisa opiniones del hotel concreto." },
        { q: "¿Qué zonas están a menos de 30 minutos del aeropuerto?", a: "Can Pastilla, Playa de Palma, el centro de Palma, Palmanova, Magaluf y Santa Ponsa." },
      ],
    },
  },
};
