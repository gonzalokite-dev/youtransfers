import { SRC } from "../sources";
import type { BlogPost } from "../types";
import { taxiRows } from "../helpers";

const ids = ["palma", "palmanova", "magaluf", "santa-ponsa", "port-andratx", "soller", "alcudia", "port-alcudia", "playa-de-muro", "can-picafort", "puerto-pollensa", "cala-dor", "calas-de-mallorca", "cala-millor", "cala-ratjada"];

export const taxiFromPalmaAirport: BlogPost = {
  id: "taxi-from-palma-airport",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  services: ["airport", "private", "minibus"],
  routes: ["alcudia", "magaluf", "palmanova", "santa-ponsa", "cala-dor", "puerto-pollensa", "cala-millor", "palma"],
  related: ["palma-airport-guide", "uber-mallorca", "palma-airport-bus", "private-vs-shared-transfers"],
  booking: { from: "pmi" },
  sources: [SRC.taxiTariff, SRC.aenaTaxi],
  locales: {
    en: {
      slug: "taxi-from-palma-airport",
      title: "Taxi from Palma Airport: 2026 Prices to Every Resort",
      description: "How much is a taxi from Palma Airport? Official tariff, minimum fare, supplements and estimated fares to Alcúdia, Magaluf, Cala d'Or and other resorts.",
      h1: "Taxi from Palma Airport: prices to every resort and tips",
      excerpt: "Official tariff, supplements and estimated taxi fares from PMI to the main resorts, plus when a pre-booked transfer makes more sense.",
      answer:
        "Taxis from Palma Airport use the official meter. Under the latest published tariff the **minimum fare from the airport is €16.95**, the flag fall is €2.50 (€2.85 at night, weekends and holidays) and each kilometre costs €1.20 (€1.35). As a guide, trips of up to about 7 km cost the €16.95 minimum, a 25 km trip about **€36–42** and a 60 km trip about **€79–89**. Taxis carry up to four passengers as standard; for more people or lots of luggage, a [private transfer with a fixed price per vehicle](@service:airport) is usually more practical.",
      seo: { primaryKeyword: "taxi from palma airport", secondaryKeywords: ["palma airport taxi", "taxi palma airport", "palma airport taxi prices", "mallorca airport taxi", "palma airport taxi rank", "taxi prices mallorca"], volume: 250, kd: 3, clusterVolume: 1670, excelId: 10, source: "excel" },
      sections: [
        {
          id: "tariff",
          heading: "Official taxi tariff in Mallorca",
          blocks: [
            { type: "p", text: "Taxi fares are regulated. The latest tariff published by Palma City Council (Decree 20/2025 of 23 May) is the one below. On 14 December 2026 no 2026 update had been published; check the official page before you travel." },
            { type: "table", caption: "Mallorca taxi tariff (latest published, 2025)", head: ["Concept", "Weekdays 07:00–21:00", "Nights, weekends and holidays"], rows: [
              ["Flag fall", "€2.50", "€2.85"],
              ["Per kilometre", "€1.20", "€1.35"],
              ["Waiting, per hour", "€19.40", "€21.40"],
              ["Minimum fare from the airport", "€16.95", "€16.95"],
              ["Airport or port supplement", "€4.65", "€4.65"],
              ["5–6 passengers", "+€3.00", "+€3.00"],
              ["7–8 passengers", "+€6.00", "+€6.00"],
            ], note: "The airport minimum fare includes the flag fall, the airport supplement and the first 7 km. Christmas Eve night/Christmas Day and New Year's Eve night/New Year's Day carry an extra €4.75. Luggage, pushchairs and wheelchairs are carried free." },
          ],
        },
        {
          id: "prices",
          heading: "Estimated taxi fares from Palma Airport to each resort",
          blocks: [
            { type: "p", text: "We calculated these figures with the official tariff and the approximate road distance. The first figure is the weekday daytime fare; the second is the night, weekend and holiday fare. They do not include waiting in traffic, extra passengers or mountain supplements, so the final meter fare may differ." },
            { type: "table", caption: "Estimated taxi fare from PMI (1–4 passengers)", head: ["Destination", "Distance", "Time", "Estimated fare"], rows: taxiRows(ids, "en"), note: "Estimate based on the 2025 official tariff. It is not an official fixed price." },
            { type: "cta", title: "Prefer to know the price before you fly?", text: "Get a fixed price for the whole vehicle, with flight tracking and the driver waiting for you.", button: "See my transfer price", href: "@book?from=pmi" },
          ],
        },
        {
          id: "how-it-works",
          heading: "How to take a taxi at Palma Airport",
          blocks: [
            { type: "ol", items: [
              "After collecting your luggage, follow the taxi signs to the rank on the **ground floor (Planta 0), outside arrivals**.",
              "Join the queue. At peak times in summer, the wait can be long.",
              "Tell the driver your exact address and check that the meter is running.",
              "Pay at the end. Card payment is one of the services taxis must provide; ask before you set off if you want to be sure.",
            ] },
            { type: "callout", tone: "warning", text: "Aena advises taking a taxi only from the official rank and ignoring anyone offering rides inside the terminal." },
          ],
        },
        {
          id: "taxi-vs-transfer",
          heading: "Taxi or private transfer?",
          blocks: [
            { type: "table", caption: "Comparison", head: ["", "Taxi", "Private transfer"], rows: [
              ["Price", "Meter fare; known at the end", "Fixed price per vehicle, agreed in advance"],
              ["Capacity", "Usually up to 4 passengers", "Vehicle chosen for your group and luggage"],
              ["Waiting", "Queue at the rank", "Driver waits for you, tracking your flight"],
              ["Child seats", "Not guaranteed", "Requested when booking"],
              ["Best for", "1–4 people with light luggage on short trips", "Families, groups, long routes, lots of luggage"],
            ] },
            { type: "p", text: "For a group of six or more, two taxis can cost more than a single [minibus](@service:minibus). If you are deciding between a shared shuttle and a private vehicle, read [private vs shared airport transfers](@blog:private-vs-shared-transfers). If you are wondering about apps, see [is there Uber in Mallorca?](@blog:uber-mallorca)" },
          ],
        },
        {
          id: "routes",
          heading: "Popular routes from the airport",
          blocks: [
            { type: "ul", items: [
              "North: [Palma Airport to Alcúdia](@destination:alcudia), [Puerto Pollensa](@destination:puerto-pollensa) and [Can Picafort](@destination:can-picafort).",
              "South-west: [Palmanova](@destination:palmanova), [Magaluf](@destination:magaluf) and [Santa Ponsa](@destination:santa-ponsa).",
              "East: [Cala d'Or](@destination:cala-dor), [Cala Millor](@destination:cala-millor) and [Cala Ratjada](@destination:cala-ratjada).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "Is a taxi from Palma Airport more expensive at night?", a: "Yes. From 21:00 to 07:00 on weekdays, and all day at weekends and on public holidays, the flag fall is €2.85 and each km €1.35, instead of €2.50 and €1.20." },
        { q: "Do taxis at Palma Airport have fixed prices?", a: "No. Taxis use the meter. Only the minimum fare from the airport is fixed: €16.95 under the latest published tariff." },
        { q: "Is there a luggage charge in Mallorca taxis?", a: "No. Under the official tariff, luggage, pushchairs and wheelchairs are carried free of charge." },
        { q: "How many passengers fit in a Mallorca taxi?", a: "Standard taxis carry up to four passengers. Larger taxis exist, with a supplement for 5–6 or 7–8 passengers, but availability is not guaranteed at the rank." },
      ],
    },
    es: {
      slug: "precio-taxi-aeropuerto-palma",
      title: "Taxi aeropuerto de Palma: precios a cada zona y tarifas 2026",
      description: "¿Cuánto cuesta un taxi desde el aeropuerto de Palma? Tarifa oficial, carrera mínima, suplementos, teléfonos y precios orientativos a cada zona de Mallorca.",
      h1: "Taxi en el aeropuerto de Palma: precios a cada zona y cómo funciona",
      excerpt: "Tarifa oficial del taxi en Mallorca, suplementos, teléfonos y precios orientativos desde el aeropuerto a las principales zonas.",
      answer:
        "El taxi en el aeropuerto de Palma cobra por taxímetro. Con la última tarifa publicada, la **carrera mínima desde el aeropuerto es de 16,95 €**, la bajada de bandera de 2,50 € (2,85 € en noches, fines de semana y festivos) y el kilómetro de 1,20 € (1,35 €). Como referencia, los trayectos de hasta unos 7 km cuestan la mínima de 16,95 €, uno de 25 km unos **36–42 €** y uno de 60 km unos **79–89 €**. Si sois más de cuatro o lleváis mucho equipaje, un [traslado privado con precio cerrado por vehículo](@service:airport) suele ser más práctico.",
      seo: { primaryKeyword: "taxi aeropuerto palma de mallorca", secondaryKeywords: ["taxi palma", "taxi mallorca", "taxi aeropuerto palma", "precio taxi aeropuerto palma", "tarifas taxi mallorca", "taxi palma de mallorca"], volume: 60, kd: 4, clusterVolume: 460, excelId: 4, source: "excel", note: "Absorbe también el cluster ES10 «taxi palma» (14.700/mes) con la sección de teléfonos y tarifas." },
      sections: [
        {
          id: "tarifa",
          heading: "Tarifa oficial del taxi en Mallorca",
          blocks: [
            { type: "p", text: "Las tarifas del taxi están reguladas. Esta es la última tarifa publicada por el Ajuntament de Palma (Decreto 20/2025, de 23 de mayo). A 14 de diciembre de 2026 no constaba una actualización para 2026; consulta la página oficial antes de viajar." },
            { type: "table", caption: "Tarifa del taxi en Mallorca (última publicada, 2025)", head: ["Concepto", "Laborables 07:00–21:00", "Noches, fines de semana y festivos"], rows: [
              ["Bajada de bandera", "2,50 €", "2,85 €"],
              ["Kilómetro", "1,20 €", "1,35 €"],
              ["Hora de espera", "19,40 €", "21,40 €"],
              ["Carrera mínima desde el aeropuerto", "16,95 €", "16,95 €"],
              ["Suplemento aeropuerto o puerto", "4,65 €", "4,65 €"],
              ["5–6 pasajeros", "+3,00 €", "+3,00 €"],
              ["7–8 pasajeros", "+6,00 €", "+6,00 €"],
            ], note: "La carrera mínima desde el aeropuerto incluye la bajada de bandera, el suplemento de aeropuerto y 7 km. Nochebuena/Navidad y Nochevieja/Año Nuevo tienen un suplemento de 4,75 €. Equipaje, carritos y sillas de ruedas van gratis." },
          ],
        },
        {
          id: "precios",
          heading: "Precio orientativo del taxi desde el aeropuerto a cada zona",
          blocks: [
            { type: "p", text: "Hemos calculado estas cifras con la tarifa oficial y la distancia aproximada por carretera. La primera cifra es laborable de día y la segunda, noche, fin de semana o festivo. No incluyen esperas por tráfico, suplementos por pasajeros ni de montaña, así que el taxímetro puede marcar otra cantidad." },
            { type: "table", caption: "Precio orientativo del taxi desde el aeropuerto (1–4 pasajeros)", head: ["Destino", "Distancia", "Tiempo", "Precio estimado"], rows: taxiRows(ids, "es"), note: "Estimación con la tarifa oficial de 2025. No es un precio fijo oficial." },
            { type: "cta", title: "¿Prefieres saber el precio antes de volar?", text: "Precio cerrado por vehículo, con seguimiento del vuelo y el conductor esperándote.", button: "Consultar precio", href: "@book?from=pmi" },
          ],
        },
        {
          id: "como-funciona",
          heading: "Cómo coger un taxi en el aeropuerto de Palma",
          blocks: [
            { type: "ol", items: [
              "Tras recoger el equipaje, sigue las señales hasta la parada de **planta 0, a la salida de llegadas**.",
              "Haz cola. En verano, en horas punta, la espera puede ser larga.",
              "Indica la dirección exacta y comprueba que el taxímetro está en marcha.",
              "Paga al final. El pago con tarjeta figura entre los servicios obligatorios del taxi; si quieres asegurarte, pregúntalo antes de salir.",
            ] },
            { type: "callout", tone: "warning", text: "Aena recomienda coger el taxi solo en la parada oficial y no aceptar ofertas dentro de la terminal." },
          ],
        },
        {
          id: "telefonos",
          heading: "Teléfonos de taxi en Palma y Mallorca",
          blocks: [
            { type: "p", text: "Si necesitas pedir un taxi por teléfono, Aena publica estos números para el aeropuerto de Palma. Con emisora se aplica un suplemento de 1,15 €." },
            { type: "ul", items: ["Radio Taxi: 971 764 545 · 971 200 900 · 971 201 212", "Taxi teléfono: 971 743 737 · 971 744 050", "NTaxi: 871 719 133"] },
            { type: "p", text: "También puedes pedir taxi a través de algunas apps: lo explicamos en [¿hay Uber en Mallorca?](@blog:uber-mallorca)" },
          ],
        },
        {
          id: "taxi-o-transfer",
          heading: "¿Taxi o traslado privado?",
          blocks: [
            { type: "table", caption: "Comparativa", head: ["", "Taxi", "Traslado privado"], rows: [
              ["Precio", "Taxímetro; lo sabes al final", "Precio cerrado por vehículo, antes de reservar"],
              ["Capacidad", "Normalmente hasta 4 pasajeros", "Vehículo según grupo y equipaje"],
              ["Espera", "Cola en la parada", "El conductor te espera y sigue tu vuelo"],
              ["Sillas infantiles", "No garantizadas", "Se solicitan al reservar"],
              ["Ideal para", "1–4 personas con poco equipaje y trayectos cortos", "Familias, grupos, trayectos largos y mucho equipaje"],
            ] },
            { type: "p", text: "Para seis o más personas, dos taxis pueden costar más que un solo [minibús](@service:minibus). Si buscas un vehículo para el grupo durante varios días, mira nuestro [transfer privado en Mallorca](@service:private)." },
          ],
        },
        {
          id: "rutas",
          heading: "Rutas más habituales desde el aeropuerto",
          blocks: [
            { type: "ul", items: [
              "Norte: [aeropuerto de Palma a Alcúdia](@destination:alcudia), [Port de Pollença](@destination:puerto-pollensa) y [Can Picafort](@destination:can-picafort).",
              "Suroeste: [Palmanova](@destination:palmanova), [Magaluf](@destination:magaluf) y [Santa Ponsa](@destination:santa-ponsa).",
              "Este: [Cala d'Or](@destination:cala-dor), [Cala Millor](@destination:cala-millor) y [Cala Ratjada](@destination:cala-ratjada).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "¿El taxi del aeropuerto es más caro de noche?", a: "Sí. De 21:00 a 07:00 en laborables, y todo el día en fines de semana y festivos, la bajada de bandera es de 2,85 € y el km de 1,35 €, en lugar de 2,50 € y 1,20 €." },
        { q: "¿El taxi del aeropuerto de Palma tiene precio fijo?", a: "No. Se aplica el taxímetro; solo la carrera mínima desde el aeropuerto está fijada en 16,95 € con la última tarifa publicada." },
        { q: "¿Se cobra el equipaje en el taxi en Mallorca?", a: "No. Según la tarifa oficial, el equipaje, los carritos de bebé y las sillas de ruedas se transportan gratis." },
        { q: "¿youtransfers es un taxi?", a: "No. youtransfers es una empresa de traslados privados reservados con antelación, con precio cerrado por vehículo." },
      ],
    },
  },
};
