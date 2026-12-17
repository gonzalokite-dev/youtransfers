import type { Locale } from "@/lib/i18n/locales";
import type { ContentSection, Faq, PageCopy, SeoMapping } from "./types";

/**
 * Editorial guides. Each guide exists in ONE locale (they target different queries per market;
 * they are not translations, so they carry no hreflang pair). Figures are only published with an
 * official source and review date. Drafts render 404 and stay out of sitemaps (see CONTENT_PLAN.md).
 */
export interface Guide {
  id: string;
  locale: Locale;
  slug: { en: string; es: string };
  status: "published" | "draft";
  reviewedAt: string;
  seo: SeoMapping;
  copy: PageCopy;
  sections: ContentSection[];
  faqs: Faq[];
  sources: Array<{ label: string; url: string; accessed: string }>;
  related: string[]; // route keys
}

const TAXI_SOURCE = {
  label: "Ajuntament de Palma — Tarifas servicio de taxi Mallorca (2025), Decreto 20/2025, de 23 de mayo",
  url: "https://www.mobipalma.mobi/es/mobilitat/transport/taxi/usuaris-taxi/tarifes-taxi/",
  accessed: "2026-12-13",
};
const AENA_BUS = { label: "Aena — Palma de Mallorca Airport: getting there by bus", url: "https://www.aena.es/en/palma-de-mallorca/getting-there/bus.html", accessed: "2026-12-13" };

/** Guides are single-locale; the other locale slug mirrors it so the registry stays uniform but never resolves. */
const one = (locale: Locale, slug: string) => (locale === "en" ? { en: slug, es: `__en-only__/${slug}` } : { en: `__es-only__/${slug}`, es: slug });

export const guides: Guide[] = [
  {
    id: "taxi-vs-private-transfer-en",
    locale: "en",
    slug: one("en", "guides/palma-airport-taxi-vs-private-transfer"),
    status: "published",
    reviewedAt: "2026-12-13",
    seo: {
      cluster: "Palma Airport EN",
      clusterVolume: null,
      market: "UK",
      primaryKeyword: "palma airport taxi vs private transfer",
      secondaryKeywords: ["taxi from palma airport", "palma airport taxi price"],
      intent: "Comercial",
      priority: "Media",
      source: "proposed",
      justification: "Artículo de apoyo al cluster Palma Airport EN (keywords de taxi) sin canibalizar la landing: intención comparativa.",
    },
    copy: {
      title: "Palma Airport Taxi vs Private Transfer: Prices and Differences",
      description: "How taxis from Palma Airport are priced under the official 2025 tariff, and when a pre-booked private transfer makes more sense.",
      h1: "Palma Airport taxi vs private transfer",
      answer:
        "Taxis from Palma Airport charge the regulated metered fare: in the official 2025 tariff, the minimum fare from the airport is €16.95 including the first 7 km. A private transfer is booked in advance at a fixed price per vehicle, chosen for your group and luggage.",
    },
    sections: [
      {
        heading: "How taxi fares from Palma Airport work",
        paragraphs: [
          "Taxis in Mallorca use regulated tariffs approved by the regional government. The figures below come from the official tariff published by Palma City Council for 2025 (Decree 20/2025). We found no 2026 tariff published at the time of review.",
        ],
        bullets: [
          "Minimum fare from the airport: €16.95, including flag fall, airport supplement and 7 km",
          "Flag fall: €2.50 on weekdays, €2.85 at night and on public holidays",
          "Price per km: €1.20 on weekdays, €1.35 at night and on public holidays",
          "Airport or port supplement: €4.65, applied once per journey",
          "Extra passengers: €3.00 for 5–6 passengers and €6.00 for 7–8 passengers",
          "Luggage is listed among mandatory free services",
        ],
      },
      {
        heading: "When a private transfer makes more sense",
        paragraphs: [
          "A taxi is convenient if you travel light and the queue at the rank is short. A pre-booked private transfer is usually the better choice when you are a family with child seats, a group that would need several taxis, or travellers with a lot of luggage: the vehicle is sized in advance and the price is known before you fly.",
        ],
      },
    ],
    faqs: [
      { q: "Is the taxi price fixed from Palma Airport?", a: "No. Taxis use the regulated meter, so the final price depends on distance, time and tariff period. Only the minimum fare from the airport is fixed." },
      { q: "Is a private transfer price per person?", a: "With youtransfers the price is per vehicle and fixed when you book." },
    ],
    sources: [TAXI_SOURCE],
    related: ["service:airport", "service:private", "destination:alcudia"],
  },
  {
    id: "private-vs-shared-en",
    locale: "en",
    slug: one("en", "guides/private-vs-shared-airport-transfers-mallorca"),
    status: "published",
    reviewedAt: "2026-12-13",
    seo: {
      cluster: "Cheap EN",
      clusterVolume: 350,
      market: "UK",
      primaryKeyword: "private vs shared airport transfers mallorca",
      secondaryKeywords: ["cheap airport transfers majorca", "cheap majorca transfers"],
      intent: "Comercial",
      priority: "Media",
      source: "excel",
      justification:
        "El Excel solo recomienda una página 'cheap' si el precio compite con el shuttle. Sin tarifas reales confirmadas, se trabaja el cluster con una comparativa honesta en lugar de una landing 'cheap'.",
    },
    copy: {
      title: "Private vs Shared Airport Transfers in Mallorca",
      description: "Shared shuttle or private transfer from Palma Airport? Compare price basis, stops, journey time and comfort to choose the right option.",
      h1: "Private vs shared airport transfers in Mallorca",
      answer:
        "A shared shuttle is priced per seat and stops at several hotels; a private transfer is priced per vehicle and goes straight to your accommodation. For one or two people travelling light, a shuttle can be cheaper. For families and groups, a private vehicle often costs a similar amount per person and saves time.",
    },
    sections: [
      {
        heading: "The main differences",
        bullets: [
          "Price basis: per seat (shared) vs per vehicle (private)",
          "Stops: several hotels (shared) vs direct (private)",
          "Waiting: shuttles may wait for other flights; private transfers leave when your group is ready",
          "Luggage: limited per person on shuttles; declared and planned on private transfers",
        ],
      },
      {
        heading: "How to compare the real cost",
        paragraphs: [
          "Multiply the per-seat shuttle price by the number of travellers, including children, and compare it with the total price of a private vehicle for the same date. Then factor in the extra time from hotel stops, especially on long routes such as the bay of Alcúdia or the east coast.",
        ],
      },
    ],
    faqs: [{ q: "Are private transfers more expensive than shuttles?", a: "Per person, often yes for one or two travellers. For families and groups, the gap narrows because you pay one price for the whole vehicle." }],
    sources: [],
    related: ["service:private", "service:minibus", "destination:calas-de-mallorca"],
  },
  {
    id: "children-en",
    locale: "en",
    slug: one("en", "guides/mallorca-airport-transfer-with-children"),
    status: "published",
    reviewedAt: "2026-12-13",
    seo: {
      cluster: null,
      clusterVolume: null,
      market: "UK",
      primaryKeyword: "mallorca airport transfer with children",
      secondaryKeywords: ["child seats palma airport transfer", "family airport transfer mallorca"],
      intent: "Informacional",
      priority: "Media",
      source: "proposed",
      justification: "Segmento 'Familias' del brandbook. Apoya Home EN y los destinos familiares.",
    },
    copy: {
      title: "Mallorca Airport Transfer with Children: Practical Guide",
      description: "Planning an airport transfer in Mallorca with babies or children: child seats, pushchairs, luggage and timing tips.",
      h1: "Mallorca airport transfer with children",
      answer:
        "When booking an airport transfer in Mallorca with children, give the number of children and infants and their ages so the right child seats can be prepared, declare pushchairs as luggage, and add your flight number so the pickup is planned around your arrival.",
    },
    sections: [
      {
        heading: "Before you book",
        bullets: [
          "Count every child and infant as a passenger: they need a seat",
          "Note each child's age and approximate weight for the right child seat",
          "Declare pushchairs, travel cots and car seats you bring as luggage",
          "Choose a vehicle with room to spare if you travel with lots of bags",
        ],
      },
      {
        heading: "On arrival",
        paragraphs: [
          "Palma Airport has one terminal; arrivals are on the ground floor. Keep your confirmation handy with the meeting point and contact number. Long routes, such as the north or east coast, take around an hour, so keep water and a snack within reach.",
        ],
      },
    ],
    faqs: [{ q: "Do I need to request child seats in advance?", a: "Yes. Request them when you book, with each child's age, so they are fitted before pickup." }],
    sources: [],
    related: ["service:airport", "service:minibus", "destination:alcudia", "destination:playa-de-muro"],
  },
  {
    id: "taxi-o-transfer-es",
    locale: "es",
    slug: one("es", "taxi-o-transfer-mallorca"),
    status: "published",
    reviewedAt: "2026-12-13",
    seo: {
      cluster: "Taxi vs transfer ES",
      clusterVolume: 5180,
      market: "ES",
      primaryKeyword: "taxi mallorca",
      secondaryKeywords: ["taxi palma de mallorca", "taxi en palma de mallorca", "taxi aeropuerto palma de mallorca", "taxi aeropuerto palma", "taxi aeropuerto mallorca", "taxi palma aeropuerto"],
      intent: "Comercial",
      priority: "Media",
      source: "excel",
      justification:
        "URL del Excel. Mucho volumen con intención de taxi: contenido comparativo que no presenta a youtransfers como taxi (brief §17).",
    },
    copy: {
      title: "Taxi o transfer privado en Mallorca: diferencias y precios",
      description: "Cómo funcionan las tarifas oficiales de taxi en Mallorca y cuándo conviene un transfer privado reservado con precio cerrado por vehículo.",
      h1: "¿Taxi o transfer privado en Mallorca?",
      answer:
        "El taxi en Mallorca cobra la tarifa regulada por taxímetro y se toma en la parada o por teléfono. Un transfer privado se reserva con antelación, con precio cerrado por vehículo y un vehículo elegido según el grupo y el equipaje. Para familias y grupos con maletas, el transfer suele ser más práctico.",
    },
    sections: [
      {
        heading: "Cómo cobra el taxi en Mallorca",
        paragraphs: [
          "Las tarifas de taxi son públicas y reguladas. Según la tarifa oficial de 2025 publicada por el Ajuntament de Palma (Decreto 20/2025), la bajada de bandera es de 2,50 € en días laborables y 2,85 € en noches y festivos, y el kilómetro cuesta 1,20 € y 1,35 € respectivamente. No hemos encontrado una tarifa de 2026 publicada a fecha de revisión.",
        ],
      },
      {
        heading: "Cuándo conviene un transfer privado",
        bullets: [
          "Sois más de cuatro o cinco y necesitaríais varios taxis",
          "Viajáis con niños y necesitáis sillas infantiles preparadas",
          "Lleváis mucho equipaje o material deportivo",
          "Queréis conocer el precio exacto antes de viajar",
        ],
      },
    ],
    faqs: [
      { q: "¿youtransfers es un servicio de taxi?", a: "No. youtransfers es una empresa de traslados privados reservados con antelación y precio cerrado por vehículo." },
      { q: "¿El taxi tiene precio fijo desde el aeropuerto?", a: "No. Se aplica el taxímetro; solo la carrera mínima desde el aeropuerto está fijada (16,95 € en la tarifa 2025)." },
    ],
    sources: [TAXI_SOURCE],
    related: ["service:private", "service:airport", "guide:precio-taxi-es"],
  },
  {
    id: "precio-taxi-es",
    locale: "es",
    slug: one("es", "precio-taxi-aeropuerto-palma"),
    status: "published",
    reviewedAt: "2026-12-13",
    seo: {
      cluster: "Precio taxi aeropuerto ES",
      clusterVolume: 130,
      market: "ES",
      primaryKeyword: "precio taxi palma aeropuerto",
      secondaryKeywords: ["precio taxi aeropuerto palma", "precio taxi aeropuerto palma de mallorca al centro", "tarifa taxi palma de mallorca aeropuerto", "cuanto cuesta un taxi de palma al aeropuerto"],
      intent: "Informacional (precio)",
      priority: "Alta",
      source: "excel",
      justification: "URL y cluster del Excel (prioridad Alta). Cifras solo de fuente oficial con fecha.",
    },
    copy: {
      title: "Precio del taxi en el aeropuerto de Palma: tarifas oficiales",
      description: "Tarifas oficiales del taxi en Mallorca (2025): carrera mínima desde el aeropuerto, bajada de bandera, precio por km y suplementos. Comparativa con el transfer.",
      h1: "Precio del taxi en el aeropuerto de Palma",
      answer:
        "Según la tarifa oficial de 2025, la carrera mínima en taxi desde el aeropuerto de Palma es de 16,95 €, e incluye la bajada de bandera, el suplemento de aeropuerto y los primeros 7 km. A partir de ahí se aplica el precio por kilómetro: 1,20 € en laborables y 1,35 € en noches y festivos.",
    },
    sections: [
      {
        heading: "Tarifa oficial del taxi en Mallorca (2025)",
        bullets: [
          "Carrera mínima desde el aeropuerto: 16,95 € (incluye bajada de bandera, suplemento de aeropuerto y 7 km)",
          "Bajada de bandera: 2,50 € laborables; 2,85 € noches y festivos",
          "Precio por kilómetro: 1,20 € laborables; 1,35 € noches y festivos",
          "Suplemento de aeropuerto o puertos: 4,65 €, una sola vez por servicio",
          "Hora de espera: 19,40 € laborables; 21,40 € noches y festivos",
          "Pasajeros adicionales: 3,00 € (5–6 pasajeros) y 6,00 € (7–8 pasajeros)",
          "El equipaje figura entre los servicios obligatorios y gratuitos",
        ],
      },
      {
        heading: "Horarios de cada tarifa",
        paragraphs: [
          "Día laborable: de lunes a viernes de 07:00 a 21:00. Servicio nocturno: de lunes a viernes de 21:00 a 07:00. Servicio festivo: sábados, domingos y festivos todo el día.",
        ],
      },
      {
        heading: "¿Y un transfer privado?",
        paragraphs: [
          "El taxi no tiene un precio cerrado al aeropuerto de cada pueblo: depende de los kilómetros y del periodo tarifario. Con un transfer privado conoces el precio total del vehículo antes de reservar, y el vehículo se elige según tu grupo y equipaje.",
        ],
      },
    ],
    faqs: [
      { q: "¿Cuánto cuesta un taxi del aeropuerto al centro de Palma?", a: "No hay precio fijo publicado: se aplica el taxímetro. El mínimo desde el aeropuerto es 16,95 € e incluye los primeros 7 km; el resto depende de la distancia exacta y del periodo tarifario." },
      { q: "¿Hay tarifa de 2026?", a: "A fecha de revisión (13/12/2026) no hemos encontrado una tarifa de 2026 publicada; los datos corresponden a la tarifa oficial de 2025." },
    ],
    sources: [TAXI_SOURCE],
    related: ["service:airport", "guide:taxi-o-transfer-es", "destination:palma"],
  },
  {
    id: "autobus-es",
    locale: "es",
    slug: one("es", "autobus-aeropuerto-palma"),
    status: "published",
    reviewedAt: "2026-12-13",
    seo: {
      cluster: "Bus vs transfer ES",
      clusterVolume: 170,
      market: "ES",
      primaryKeyword: "autobus aeropuerto palma",
      secondaryKeywords: ["autobus palma aeropuerto"],
      intent: "Informacional",
      priority: "Media",
      source: "excel",
      justification: "URL del Excel: guía informativa con CTA a transfer. Sin precios porque no hay fuente oficial verificable.",
    },
    copy: {
      title: "Autobús del aeropuerto de Palma: líneas y alternativas",
      description: "Qué líneas de autobús salen del aeropuerto de Palma (EMT y TIB), dónde se cogen y cuándo conviene un traslado privado.",
      h1: "Autobús desde el aeropuerto de Palma",
      answer:
        "Desde el aeropuerto de Palma salen líneas urbanas de la EMT hacia Palma (A1) y S'Arenal (A2), y líneas interurbanas del TIB hacia distintas zonas de la isla. Las paradas están en la terminal, planta 0, llegadas. Para horarios y precios, consulta siempre la web oficial de cada operador.",
    },
    sections: [
      {
        heading: "Líneas que publica Aena",
        bullets: [
          "EMT A1: Aeropuerto – Palma centro",
          "EMT A2: Aeropuerto – S'Arenal",
          "EMT 34: Aeropuerto – Hospital Son Espases",
          "TIB A11: Camp de Mar – Aeropuerto",
          "TIB A32: Can Picafort – Aeropuerto",
          "TIB A42: Cala Bona – Aeropuerto",
          "TIB A51: Campos – Aeropuerto",
        ],
      },
      {
        heading: "Cuándo conviene un traslado privado",
        paragraphs: [
          "El autobús es una buena opción si viajas con poco equipaje y sin prisa. Si sois varios, lleváis niños o vuestro alojamiento está lejos de una parada, un traslado privado te deja en la puerta sin transbordos.",
        ],
      },
    ],
    faqs: [{ q: "¿Dónde se coge el autobús en el aeropuerto de Palma?", a: "Según Aena, en la terminal, planta 0, zona de llegadas." }],
    sources: [AENA_BUS],
    related: ["service:airport", "service:private", "destination:palma"],
  },
];

export const guideById = new Map(guides.map((g) => [g.id, g]));
