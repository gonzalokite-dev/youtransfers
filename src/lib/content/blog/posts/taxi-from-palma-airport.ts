import { SRC } from "../sources";
import type { BlogPost } from "../types";
import { taxiRows } from "../helpers";

const ids = ["palma", "palmanova", "magaluf", "santa-ponsa", "port-andratx", "soller", "alcudia", "port-alcudia", "playa-de-muro", "can-picafort", "puerto-pollensa", "cala-dor", "calas-de-mallorca", "cala-millor", "cala-ratjada"];

export const taxiFromPalmaAirport: BlogPost = {
  id: "taxi-from-palma-airport",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
  services: ["airport", "private", "minibus"],
  routes: ["alcudia", "magaluf", "palmanova", "santa-ponsa", "cala-dor", "puerto-pollensa", "cala-millor", "palma"],
  related: ["palma-airport-guide", "uber-mallorca", "palma-airport-bus", "private-vs-shared-transfers"],
  booking: { from: "pmi" },
  sources: [SRC.taxiTariff, SRC.aenaTaxi, SRC.uberTaxi],
  locales: {
    en: {
      slug: "taxi-from-palma-airport",
      title: "Taxi from Palma Airport: 2026 Prices to Every Resort",
      description: "How much is a taxi from Palma Airport? Official tariff, minimum fare, supplements and estimated fares to Alcúdia, Magaluf, Cala d'Or and other resorts.",
      h1: "Taxi from Palma Airport: prices to every resort and tips",
      excerpt: "Official tariff, supplements and estimated taxi fares from PMI to the main resorts, plus when a pre-booked transfer makes more sense.",
      answer:
        "Taxis from Palma Airport charge the official meter fare; there are no fixed prices to the resorts. Under the latest published tariff the **minimum fare from the airport is €16.95**, the flag fall is €2.50 (€2.85 at night, at weekends and on holidays) and each kilometre costs €1.20 (€1.35). As a guide, trips of up to about 7 km cost the €16.95 minimum, a 25 km trip about **€36–42** and a 60 km trip about **€79–89**. Standard taxis carry up to four passengers. For bigger groups, lots of luggage or a guaranteed price before you fly, a [private transfer with a fixed price per vehicle](@service:airport) is usually more practical.",
      seo: { primaryKeyword: "taxi from palma airport", secondaryKeywords: ["palma airport taxi", "taxi palma airport", "palma airport taxi prices", "mallorca airport taxi", "palma airport taxi rank", "cheap taxi from palma airport", "majorca taxi"], volume: 250, kd: 3, clusterVolume: 1670, excelId: 10, source: "excel" },
      sections: [
        {
          id: "tariff",
          heading: "Official taxi tariff in Mallorca",
          blocks: [
            { type: "p", text: "Taxi fares in Mallorca are regulated, so every licensed taxi charges the same rates. The latest tariff published by Palma City Council (Decree 20/2025 of 23 May) is shown below. On 14 December 2026 no 2026 update had been published; check the official page before you travel, as tariffs are usually revised once a year." },
            { type: "table", caption: "Mallorca taxi tariff (latest published, 2025)", head: ["Concept", "Weekdays 07:00–21:00", "Nights, weekends and holidays"], rows: [
              ["Flag fall", "€2.50", "€2.85"],
              ["Per kilometre", "€1.20", "€1.35"],
              ["Waiting, per hour", "€19.40", "€21.40"],
              ["Minimum fare from the airport", "€16.95", "€16.95"],
              ["Airport or port supplement", "€4.65", "€4.65"],
              ["5–6 passengers", "+€3.00", "+€3.00"],
              ["7–8 passengers", "+€6.00", "+€6.00"],
              ["Booked by radio/phone", "+€1.15", "+€1.15"],
            ], note: "The airport minimum fare includes the flag fall, the airport supplement and the first 7 km. Christmas Eve night/Christmas Day and New Year's Eve night/New Year's Day carry an extra €4.75. Luggage, pushchairs and wheelchairs are carried free." },
            { type: "p", text: "Some mountain destinations carry an extra supplement: €8.52 for Sa Calobra, Cala Tuent and Cap de Formentor, and €4.26 for places such as Deià, Valldemossa's coast, Banyalbufar, Estellencs, Escorca, Orient and the Coll de Sóller road." },
          ],
        },
        {
          id: "calculation",
          heading: "How a taxi fare from the airport is calculated",
          blocks: [
            { type: "p", text: "The meter adds the flag fall, the distance and the airport supplement, plus any extras. A worked example for a 25 km trip on a weekday afternoon with three passengers:" },
            { type: "table", caption: "Example: 25 km, weekday daytime, 3 passengers", head: ["Concept", "Amount"], rows: [
              ["Flag fall", "€2.50"],
              ["25 km × €1.20", "€30.00"],
              ["Airport supplement", "€4.65"],
              ["**Estimated total**", "**€37.15**"],
            ], note: "Traffic jams and waiting time add to the meter. With five or six passengers in a larger taxi, add €3." },
            { type: "p", text: "The same trip at 23:00, or on a Saturday, costs about €2.85 + 25 × €1.35 + €4.65 = **€41.25**. That is why night and weekend arrivals cost around 10–12% more." },
          ],
        },
        {
          id: "prices",
          heading: "Estimated taxi fares from Palma Airport to each resort",
          blocks: [
            { type: "p", text: "We calculated these figures with the official tariff and the approximate road distance. The first figure is the weekday daytime fare; the second is the night, weekend and holiday fare. They do not include waiting in traffic, extra passengers or mountain supplements, so the final meter fare may differ. Click a resort to see its transfer page." },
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
              "Join the queue. Taxis are assigned in order, and at peak times in summer the wait can be long.",
              "Tell the driver your exact address, ideally with the postcode, and check that the meter is running.",
              "Pay at the end. Card payment is among the services taxis must offer; if you want to be sure, ask before setting off. Ask for a receipt if you need one: it is free.",
            ] },
            { type: "callout", tone: "warning", text: "Aena advises taking a taxi only from the official rank and ignoring anyone offering rides inside the terminal." },
          ],
        },
        {
          id: "cheap",
          heading: "How to pay less for a taxi from Palma Airport",
          blocks: [
            { type: "ul", items: [
              "**Travel in the daytime on weekdays if you can.** The day tariff is cheaper than the night, weekend and holiday tariff.",
              "**Share it.** The fare is per taxi, not per person: four people pay the same as one.",
              "**Compare with a minibus for groups.** Six or more people need two taxis; one [minibus](@service:minibus) at a fixed price often works out cheaper per person.",
              "**Short trips are covered by the minimum.** To Can Pastilla or S'Arenal you will usually pay the €16.95 minimum fare.",
              "**For long routes, check the fixed price of a transfer.** On 60–80 km routes the meter, traffic and night rates make a pre-booked price easier to plan.",
            ] },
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
            { type: "p", text: "If you are deciding between a shared shuttle and a private vehicle, read [private vs shared airport transfers](@blog:private-vs-shared-transfers). If you are wondering about apps, see [is there Uber in Mallorca?](@blog:uber-mallorca), and for the cheapest option, the [Palma Airport bus guide](@blog:palma-airport-bus)." },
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
            { type: "p", text: "For everything else about arriving at PMI, see our [Palma Airport guide](@blog:palma-airport-guide)." },
          ],
        },
      ],
      faqs: [
        { q: "Is a taxi from Palma Airport more expensive at night?", a: "Yes. From 21:00 to 07:00 on weekdays, and all day at weekends and on public holidays, the flag fall is €2.85 and each km €1.35, instead of €2.50 and €1.20." },
        { q: "Do taxis at Palma Airport have fixed prices?", a: "No. Taxis use the meter. Only the minimum fare from the airport is fixed: €16.95 under the latest published tariff." },
        { q: "Is there a luggage charge in Mallorca taxis?", a: "No. Under the official tariff, luggage, pushchairs and wheelchairs are carried free of charge." },
        { q: "How many passengers fit in a Mallorca taxi?", a: "Standard taxis carry up to four passengers. Larger taxis exist, with a supplement for 5–6 or 7–8 passengers, but availability is not guaranteed at the rank." },
        { q: "Can I pay by card in a taxi in Mallorca?", a: "Card payment is listed among the services taxis must provide. If you want to be certain, ask the driver before setting off." },
      ],
    },
    es: {
      slug: "precio-taxi-aeropuerto-palma",
      title: "Taxi aeropuerto de Palma: precios a cada zona y tarifas 2026",
      description: "¿Cuánto cuesta un taxi desde el aeropuerto de Palma? Tarifa oficial, carrera mínima, suplementos, teléfonos y precios orientativos a cada zona de Mallorca.",
      h1: "Taxi en el aeropuerto de Palma: precios a cada zona y cómo funciona",
      excerpt: "Tarifa oficial del taxi en Mallorca, suplementos, cómo pedir taxi en Palma y precios orientativos desde el aeropuerto a las principales zonas.",
      answer:
        "El taxi en el aeropuerto de Palma cobra por taxímetro según la tarifa oficial; no hay precios fijos a las zonas turísticas. Con la última tarifa publicada, la **carrera mínima desde el aeropuerto es de 16,95 €**, la bajada de bandera de 2,50 € (2,85 € en noches, fines de semana y festivos) y el kilómetro de 1,20 € (1,35 €). Como referencia, los trayectos de hasta unos 7 km cuestan la mínima, uno de 25 km unos **36–42 €** y uno de 60 km unos **79–89 €**. Para pedir un taxi en Palma puedes ir a una parada, llamar a una emisora o usar una app. Si sois más de cuatro o lleváis mucho equipaje, un [traslado privado con precio cerrado por vehículo](@service:airport) suele ser más práctico.",
      seo: { primaryKeyword: "taxi aeropuerto palma de mallorca", secondaryKeywords: ["taxi palma", "taxi mallorca", "taxi aeropuerto palma", "precio taxi aeropuerto palma", "tarifas taxi mallorca", "taxi palma de mallorca", "radio taxi palma", "taxi palma 24 horas", "taxi app mallorca", "pedir taxi palma"], volume: 60, kd: 4, clusterVolume: 460, excelId: 4, source: "excel", note: "Absorbe también el cluster ES10 «taxi palma» (14.700/mes) con la sección de teléfonos, apps y tarifas." },
      sections: [
        {
          id: "tarifa",
          heading: "Tarifa oficial del taxi en Mallorca",
          blocks: [
            { type: "p", text: "Las tarifas del taxi en Mallorca están reguladas: todos los taxis con licencia cobran lo mismo. Esta es la última tarifa publicada por el Ajuntament de Palma (Decreto 20/2025, de 23 de mayo). A 14 de diciembre de 2026 no constaba una actualización para 2026; consulta la página oficial antes de viajar, porque suelen revisarse una vez al año." },
            { type: "table", caption: "Tarifa del taxi en Mallorca (última publicada, 2025)", head: ["Concepto", "Laborables 07:00–21:00", "Noches, fines de semana y festivos"], rows: [
              ["Bajada de bandera", "2,50 €", "2,85 €"],
              ["Kilómetro", "1,20 €", "1,35 €"],
              ["Hora de espera", "19,40 €", "21,40 €"],
              ["Carrera mínima desde el aeropuerto", "16,95 €", "16,95 €"],
              ["Suplemento aeropuerto o puerto", "4,65 €", "4,65 €"],
              ["5–6 pasajeros", "+3,00 €", "+3,00 €"],
              ["7–8 pasajeros", "+6,00 €", "+6,00 €"],
              ["Servicio pedido por emisora", "+1,15 €", "+1,15 €"],
            ], note: "La carrera mínima desde el aeropuerto incluye la bajada de bandera, el suplemento de aeropuerto y 7 km. Nochebuena/Navidad y Nochevieja/Año Nuevo tienen un suplemento de 4,75 €. Equipaje, carritos y sillas de ruedas van gratis." },
            { type: "p", text: "Algunos destinos de montaña tienen suplemento: 8,52 € para Sa Calobra, Cala Tuent y Cap de Formentor, y 4,26 € para Deià, la costa de Valldemossa, Banyalbufar, Estellencs, Escorca, Orient o el Coll de Sóller." },
          ],
        },
        {
          id: "calculo",
          heading: "Cómo se calcula el precio del taxi desde el aeropuerto",
          blocks: [
            { type: "p", text: "El taxímetro suma la bajada de bandera, los kilómetros y el suplemento de aeropuerto, más los extras que correspondan. Ejemplo para un trayecto de 25 km un martes por la tarde con tres pasajeros:" },
            { type: "table", caption: "Ejemplo: 25 km, laborable de día, 3 pasajeros", head: ["Concepto", "Importe"], rows: [
              ["Bajada de bandera", "2,50 €"],
              ["25 km × 1,20 €", "30,00 €"],
              ["Suplemento aeropuerto", "4,65 €"],
              ["**Total estimado**", "**37,15 €**"],
            ], note: "Los atascos y el tiempo de espera suman al taxímetro. Con cinco o seis pasajeros en un taxi grande, añade 3 €." },
            { type: "p", text: "El mismo trayecto a las 23:00 o en sábado sale por unos 2,85 € + 25 × 1,35 € + 4,65 € = **41,25 €**. Por eso las llegadas de noche y en fin de semana cuestan alrededor de un 10–12% más." },
          ],
        },
        {
          id: "precios",
          heading: "Precio orientativo del taxi desde el aeropuerto a cada zona",
          blocks: [
            { type: "p", text: "Hemos calculado estas cifras con la tarifa oficial y la distancia aproximada por carretera. La primera cifra es laborable de día y la segunda, noche, fin de semana o festivo. No incluyen esperas por tráfico, suplementos por pasajeros ni de montaña, así que el taxímetro puede marcar otra cantidad. Pulsa en cada destino para ver su página de traslado." },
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
              "Haz cola. Los taxis se asignan por orden y, en verano y en horas punta, la espera puede ser larga.",
              "Indica la dirección exacta, mejor con código postal, y comprueba que el taxímetro está en marcha.",
              "Paga al final. El pago con tarjeta figura entre los servicios obligatorios del taxi; si quieres asegurarte, pregúntalo antes de salir. El recibo es gratuito.",
            ] },
            { type: "callout", tone: "warning", text: "Aena recomienda coger el taxi solo en la parada oficial y no aceptar ofertas dentro de la terminal." },
          ],
        },
        {
          id: "pedir-taxi",
          heading: "Cómo pedir un taxi en Palma: radio taxi, teléfonos y apps",
          blocks: [
            { type: "p", text: "Fuera del aeropuerto tienes tres formas de conseguir un taxi en Palma y en Mallorca:" },
            { type: "h3", text: "En una parada" },
            { type: "p", text: "En Palma hay paradas en las principales plazas, estaciones y zonas hoteleras, y en los pueblos turísticos suele haber al menos una en el centro o el paseo. Es la forma más sencilla de día y no tiene suplemento." },
            { type: "h3", text: "Por teléfono (radio taxi)" },
            { type: "p", text: "Las emisoras funcionan día y noche. Aena publica estos números para el aeropuerto de Palma; si pides el taxi por emisora, se aplica un suplemento de 1,15 €:" },
            { type: "ul", items: ["Radio Taxi: 971 764 545 · 971 200 900 · 971 201 212", "Taxi teléfono: 971 743 737 · 971 744 050", "NTaxi: 871 719 133"] },
            { type: "h3", text: "Con una app" },
            { type: "p", text: "Uber permite pedir taxis con licencia en Palma y municipios cercanos desde su app. Te lo explicamos, junto con Cabify y Bolt, en [¿hay Uber en Mallorca?](@blog:uber-mallorca)" },
            { type: "callout", tone: "tip", text: "En verano, de noche o fuera de Palma puede costar encontrar taxi libre. Si tienes una hora fija (un vuelo, una boda, una cena de empresa), reservar un vehículo con antelación es más seguro." },
          ],
        },
        {
          id: "ahorrar",
          heading: "Cómo pagar menos por el taxi desde el aeropuerto",
          blocks: [
            { type: "ul", items: [
              "**Si puedes, viaja en laborable y de día.** La tarifa diurna es más barata que la de noche, fin de semana y festivos.",
              "**Compártelo.** Se paga por taxi, no por persona: cuatro pagan lo mismo que uno.",
              "**Para grupos, compara con un minibús.** Seis o más necesitáis dos taxis; un [minibús](@service:minibus) con precio cerrado suele salir más barato por persona.",
              "**En trayectos cortos se aplica la mínima.** A Can Pastilla o S'Arenal normalmente pagarás 16,95 €.",
              "**En trayectos largos, consulta el precio cerrado de un traslado.** En rutas de 60–80 km, el taxímetro, el tráfico y la tarifa nocturna hacen más difícil prever el importe.",
            ] },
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
            { type: "p", text: "Si buscas un vehículo con conductor para el grupo durante la estancia, mira nuestro [transfer privado en Mallorca](@service:private). Si prefieres la opción más barata, consulta el [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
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
            { type: "p", text: "Todo sobre la terminal y las llegadas en la [guía del aeropuerto de Palma](@blog:palma-airport-guide)." },
          ],
        },
      ],
      faqs: [
        { q: "¿El taxi del aeropuerto es más caro de noche?", a: "Sí. De 21:00 a 07:00 en laborables, y todo el día en fines de semana y festivos, la bajada de bandera es de 2,85 € y el km de 1,35 €, en lugar de 2,50 € y 1,20 €." },
        { q: "¿El taxi del aeropuerto de Palma tiene precio fijo?", a: "No. Se aplica el taxímetro; solo la carrera mínima desde el aeropuerto está fijada en 16,95 € con la última tarifa publicada." },
        { q: "¿Hay taxis 24 horas en Palma?", a: "Sí. Las emisoras de radio taxi atienden día y noche, y en el aeropuerto hay parada mientras hay vuelos. De noche se aplica la tarifa nocturna." },
        { q: "¿Se cobra el equipaje en el taxi en Mallorca?", a: "No. Según la tarifa oficial, el equipaje, los carritos de bebé y las sillas de ruedas se transportan gratis." },
        { q: "¿youtransfers es un taxi?", a: "No. youtransfers es una empresa de traslados privados reservados con antelación, con precio cerrado por vehículo." },
      ],
    },
  },
};
