import { SRC } from "../sources";
import type { BlogPost } from "../types";
import { routeRows } from "../helpers";

const north = ["alcudia", "port-alcudia", "playa-de-muro", "can-picafort", "puerto-pollensa"];
const southWest = ["palma", "palmanova", "magaluf", "santa-ponsa", "port-andratx"];
const east = ["cala-dor", "calas-de-mallorca", "cala-millor", "cala-ratjada", "soller"];

export const palmaAirportGuide: BlogPost = {
  id: "palma-airport-guide",
  cluster: "airport",
  status: "published",
  pillar: true,
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  services: ["airport", "private", "minibus", "group"],
  routes: ["palma", "alcudia", "magaluf", "palmanova", "santa-ponsa", "cala-dor", "puerto-pollensa", "cala-millor"],
  related: ["taxi-from-palma-airport", "palma-airport-bus", "palma-airport-ees-passport-queues", "closest-resorts-to-palma-airport", "palma-airport-to-palma-city-centre"],
  booking: { from: "pmi" },
  sources: [SRC.aenaHome, SRC.aenaTaxi, SRC.aenaBus, SRC.aenaVtc, SRC.aenaStats, SRC.wikiPmi, SRC.taxiTariff],
  locales: {
    en: {
      slug: "palma-airport-guide",
      title: "Palma Airport (PMI) Guide 2026: Arrivals, Transport & Tips",
      description: "Everything about Palma de Mallorca Airport (PMI): terminal layout, arrivals, passport control, taxis, buses, private transfers and journey times to every resort.",
      h1: "Palma Airport (PMI): the complete guide to Mallorca's airport",
      excerpt: "Terminal layout, arrivals, passport control, and every way to get from PMI to your hotel, with journey times to the main resorts.",
      answer:
        "Palma de Mallorca Airport (PMI), also known as Son Sant Joan, is Mallorca's main airport, about 8 km east of Palma. It has **one terminal** split into four modules (A, B, C and D). Taxis, buses and pre-booked transfers all leave from the **arrivals level (ground floor, Planta 0)**. Palma city centre is around 20 minutes away by road; the northern resorts such as Alcúdia take about 50 minutes. If you want the vehicle waiting for you, book a [private airport transfer](@service:airport) in advance.",
      seo: { primaryKeyword: "palma airport", secondaryKeywords: ["palma de mallorca airport", "pmi airport", "mallorca airport", "palma airport arrivals", "son sant joan airport", "palma airport transfers"], volume: 14000, kd: 12, clusterVolume: 25990, excelId: 1, source: "excel" },
      sections: [
        {
          id: "basics",
          heading: "Palma Airport at a glance",
          blocks: [
            { type: "table", caption: "Key facts about Palma de Mallorca Airport", head: ["", "Detail"], rows: [
              ["Codes", "IATA **PMI** · ICAO LEPA"],
              ["Other name", "Son Sant Joan"],
              ["Location", "About 8 km east of Palma, next to Can Pastilla"],
              ["Terminal", "One passenger terminal with modules A, B, C and D"],
              ["Passengers", "33.8 million in 2025 (Aena)"],
              ["Arrivals / ground transport", "Ground floor (Planta 0)"],
              ["Check-in and security", "Second floor (Planta 2)"],
            ], note: "Sources: Aena and Wikipedia, checked 14 December 2026." },
            { type: "p", text: "PMI is one of Spain's busiest airports and handles almost all commercial flights to Mallorca. In summer it gets very busy, especially on Saturdays and Sundays when many package holidays change over. In winter there are far fewer flights, but the same terminal, transport options and procedures apply." },
          ],
        },
        {
          id: "arrivals",
          heading: "Arriving at Palma Airport: step by step",
          blocks: [
            { type: "ol", items: [
              "**Leave the aircraft.** You will either walk through a jet bridge into one of the modules or take a bus from a remote stand to the terminal.",
              "**Passport control (flights from outside the Schengen area, such as the UK).** Everyone on these flights shows a passport; non-EU nationals, including British travellers, are also registered in the EU Entry/Exit System (EES). At busy times this is the longest step: read our guide to [EES and passport queues at Palma Airport](@blog:palma-airport-ees-passport-queues).",
              "**Baggage reclaim.** Screens show the belt number for your flight.",
              "**Arrivals hall (ground floor).** This is where meeting points, the taxi rank, the bus stops and the VTC pick-up area are located.",
            ] },
            { type: "callout", tone: "tip", title: "Tip for families and groups", text: "With children, pushchairs or lots of luggage, the walk from the gate to the exit can be long. A driver who tracks your flight and waits for you takes the pressure off. See how our [family and group transfers](@service:group) work." },
          ],
        },
        {
          id: "getting-to-hotel",
          heading: "How to get from Palma Airport to your hotel",
          blocks: [
            { type: "p", text: "There are four main options. Which is best depends on where you are staying, how many of you there are and how much luggage you have." },
            { type: "h3", text: "1. Private transfer (pre-booked)" },
            { type: "p", text: "You book before you travel, pay a fixed price for the whole vehicle and the driver goes straight to your accommodation. It is the most practical option for families, groups and anyone staying outside Palma. We run [private transfers from Palma Airport](@service:airport) to every part of the island, with [minibuses](@service:minibus) for larger groups." },
            { type: "h3", text: "2. Taxi" },
            { type: "p", text: "Official taxis wait at the signposted rank on the arrivals floor. They charge the regulated meter fare; the minimum fare from the airport is €16.95 under the latest official tariff. See estimated fares to each resort in our guide to the [taxi from Palma Airport](@blog:taxi-from-palma-airport)." },
            { type: "h3", text: "3. Public bus" },
            { type: "p", text: "EMT line A1 runs to Palma city centre and A2 to S'Arenal. TIB lines A11, A32, A42 and A51 connect the airport with Camp de Mar, Can Picafort, Cala Bona and Campos. It is the cheapest way, but it involves luggage handling, stops and sometimes a change. Full details in our [Palma Airport bus guide](@blog:palma-airport-bus)." },
            { type: "h3", text: "4. Ride-hailing apps (VTC)" },
            { type: "p", text: "Aena lists several VTC operators, including Uber, with a pick-up point outside the arrivals hall. Find out what is available in our article [is there Uber in Mallorca?](@blog:uber-mallorca)" },
            { type: "cta", title: "Travelling as a family or group?", text: "See the fixed price for your vehicle before entering any personal details.", button: "Get my transfer price", href: "@book?from=pmi" },
          ],
        },
        {
          id: "journey-times",
          heading: "Journey times from Palma Airport to the main resorts",
          blocks: [
            { type: "p", text: "These are approximate road distances and driving times without heavy traffic. Each resort links to its own transfer page with more detail." },
            { type: "table", caption: "Palma, the bay and the south-west", head: ["Destination", "Distance", "Time"], rows: routeRows(southWest, "en") },
            { type: "table", caption: "North: Alcúdia and Pollença bays", head: ["Destination", "Distance", "Time"], rows: routeRows(north, "en") },
            { type: "table", caption: "East coast and the Tramuntana", head: ["Destination", "Distance", "Time"], rows: routeRows(east, "en") },
            { type: "p", text: "Not sure which area to choose? Our guide on [where to stay in Mallorca](@blog:where-to-stay-in-mallorca) compares each area and its transfer time. If you want to be close to the airport, see the [closest resorts to Palma Airport](@blog:closest-resorts-to-palma-airport)." },
          ],
        },
        {
          id: "departures",
          heading: "Departing from Palma Airport",
          blocks: [
            { type: "ul", items: [
              "Check-in and security are on the **second floor** (Planta 2).",
              "On summer weekends, leave plenty of time for security and, for non-EU travellers, exit passport control. Your airline's advice on arrival time takes priority.",
              "Book your return transfer together with your outbound one. Hotel check-out times and flight times rarely match, and a fixed pick-up time saves you looking for a taxi.",
            ] },
            { type: "p", text: "If you are staying at a villa or hotel and need a pick-up at a specific time, see our [hotel and villa transfers](@service:hotelVilla)." },
          ],
        },
        {
          id: "tips",
          heading: "Practical tips for PMI",
          blocks: [
            { type: "ul", items: [
              "**Only take taxis from the official rank.** Aena advises against accepting offers from drivers outside it.",
              "**Give your flight number when you book a transfer** so delays are taken into account.",
              "**Count children and infants as passengers**: each needs a seat and, by law, a suitable child seat. Read our tips for an [airport transfer with children](@blog:airport-transfer-with-children).",
              "**Declare all luggage**, including pushchairs, golf bags and bikes, so the right vehicle is assigned. See our [fleet](@static:fleet).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "How many terminals does Palma Airport have?", a: "One passenger terminal, divided into four modules: A, B, C and D. All ground transport leaves from the arrivals floor." },
        { q: "What is the code of Palma de Mallorca Airport?", a: "Its IATA code is PMI and its ICAO code is LEPA. It is also known as Son Sant Joan." },
        { q: "Where do taxis and buses leave from at Palma Airport?", a: "From the ground floor (Planta 0), outside arrivals. EMT city buses also stop on the departures level (Planta 2)." },
        { q: "Is it better to take a taxi or book a transfer from Palma Airport?", a: "For short trips for one or two people, a taxi is convenient. For families, groups, lots of luggage or longer routes, a pre-booked transfer gives you a fixed price per vehicle and a driver waiting for you." },
      ],
    },
    es: {
      slug: "aeropuerto-palma-de-mallorca",
      title: "Aeropuerto de Palma de Mallorca (PMI): guía completa 2026",
      description: "Guía del aeropuerto de Palma (Son Sant Joan): terminal, llegadas, control de pasaportes, taxi, autobús, traslados privados y tiempos a cada zona de Mallorca.",
      h1: "Aeropuerto de Palma de Mallorca (Son Sant Joan): guía completa para llegar y salir",
      excerpt: "Terminal, llegadas, salidas y todas las formas de ir del aeropuerto a tu hotel, con tiempos de trayecto a las principales zonas.",
      answer:
        "El aeropuerto de Palma de Mallorca (PMI), también llamado Son Sant Joan, está a unos 8 km al este de Palma. Tiene **una sola terminal** dividida en cuatro módulos (A, B, C y D). Taxis, autobuses y traslados reservados salen de la **planta 0 (llegadas)**. Al centro de Palma se tarda unos 20 minutos por carretera y a Alcúdia, unos 50. Si prefieres que el vehículo te espere, reserva un [traslado privado desde el aeropuerto](@service:airport).",
      seo: { primaryKeyword: "aeropuerto de palma de mallorca", secondaryKeywords: ["aeropuerto palma", "aeropuerto de palma", "aeropuerto son sant joan", "aeropuerto mallorca", "llegadas aeropuerto palma"], volume: 3600, kd: 30, clusterVolume: 14460, excelId: 1, source: "excel" },
      sections: [
        {
          id: "datos",
          heading: "El aeropuerto de Palma en datos",
          blocks: [
            { type: "table", caption: "Datos clave del aeropuerto de Palma de Mallorca", head: ["", "Dato"], rows: [
              ["Códigos", "IATA **PMI** · OACI LEPA"],
              ["Otro nombre", "Son Sant Joan"],
              ["Ubicación", "Unos 8 km al este de Palma, junto a Can Pastilla"],
              ["Terminal", "Una terminal de pasajeros con módulos A, B, C y D"],
              ["Pasajeros", "33,8 millones en 2025 (Aena)"],
              ["Llegadas y transporte", "Planta 0"],
              ["Facturación y control de seguridad", "Planta 2"],
            ], note: "Fuentes: Aena y Wikipedia, consultadas el 14 de diciembre de 2026." },
            { type: "p", text: "Es uno de los aeropuertos con más tráfico de España y concentra casi todos los vuelos comerciales a Mallorca. En verano hay mucho movimiento, sobre todo los fines de semana. En invierno hay menos vuelos, pero la terminal y las opciones de transporte son las mismas." },
          ],
        },
        {
          id: "llegadas",
          heading: "Llegar al aeropuerto de Palma paso a paso",
          blocks: [
            { type: "ol", items: [
              "**Desembarque.** Por pasarela directamente a un módulo o en autobús desde una posición remota.",
              "**Control de pasaportes (solo vuelos de fuera del espacio Schengen, como los del Reino Unido).** Los viajeros extracomunitarios quedan además registrados en el Sistema de Entradas y Salidas (EES). Si vuelas desde la Península u otro país Schengen, no hay control. Más información en [colas del EES en el aeropuerto de Palma](@blog:palma-airport-ees-passport-queues).",
              "**Recogida de equipaje.** Las pantallas indican la cinta de tu vuelo.",
              "**Vestíbulo de llegadas (planta 0).** Aquí están los puntos de encuentro, la parada de taxis, los autobuses y la zona de VTC.",
            ] },
            { type: "callout", tone: "tip", title: "Si viajas con niños o en grupo", text: "Con carritos, sillas y muchas maletas, el recorrido hasta la salida se hace largo. Un conductor que sigue tu vuelo y te espera evita sorpresas. Mira cómo funcionan nuestros [traslados para grupos](@service:group)." },
          ],
        },
        {
          id: "como-ir",
          heading: "Cómo ir del aeropuerto de Palma a tu alojamiento",
          blocks: [
            { type: "p", text: "Hay cuatro opciones principales. La mejor depende de dónde te alojes, cuántos seáis y cuánto equipaje llevéis." },
            { type: "h3", text: "1. Traslado privado reservado" },
            { type: "p", text: "Reservas antes de viajar, pagas un precio cerrado por vehículo y el conductor va directo a tu alojamiento. Es lo más práctico para familias, grupos y quien se aloja fuera de Palma. Hacemos [traslados desde el aeropuerto de Palma](@service:airport) a toda la isla, con [minibuses](@service:minibus) para grupos grandes." },
            { type: "h3", text: "2. Taxi" },
            { type: "p", text: "La parada oficial está señalizada en la planta de llegadas. Cobran por taxímetro según la tarifa regulada; la carrera mínima desde el aeropuerto es de 16,95 € con la última tarifa oficial publicada. Consulta precios orientativos por zona en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport)." },
            { type: "h3", text: "3. Autobús" },
            { type: "p", text: "La línea A1 de la EMT va al centro de Palma y la A2 a S'Arenal. Las líneas TIB A11, A32, A42 y A51 conectan con Camp de Mar, Can Picafort, Cala Bona y Campos. Es lo más barato, pero implica cargar maletas, paradas y a veces transbordos. Todos los detalles en la guía del [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
            { type: "h3", text: "4. VTC y apps" },
            { type: "p", text: "Aena indica varios operadores de VTC, entre ellos Uber, con punto de recogida en el exterior de llegadas. Te lo explicamos en [¿hay Uber en Mallorca?](@blog:uber-mallorca)" },
            { type: "cta", title: "¿Viajas en familia o en grupo?", text: "Consulta el precio cerrado de tu vehículo sin dar datos personales.", button: "Consultar precio", href: "@book?from=pmi" },
          ],
        },
        {
          id: "tiempos",
          heading: "Tiempos de trayecto desde el aeropuerto a las principales zonas",
          blocks: [
            { type: "p", text: "Distancias y tiempos aproximados por carretera sin tráfico denso. Cada destino enlaza a su página de traslado." },
            { type: "table", caption: "Palma, la bahía y el suroeste", head: ["Destino", "Distancia", "Tiempo"], rows: routeRows(southWest, "es") },
            { type: "table", caption: "Norte: bahías de Alcúdia y Pollença", head: ["Destino", "Distancia", "Tiempo"], rows: routeRows(north, "es") },
            { type: "table", caption: "Costa este y Tramuntana", head: ["Destino", "Distancia", "Tiempo"], rows: routeRows(east, "es") },
            { type: "p", text: "¿Aún no sabes dónde alojarte? Compara zonas en [dónde alojarse en Mallorca](@blog:where-to-stay-in-mallorca) o mira las [zonas más cercanas al aeropuerto](@blog:closest-resorts-to-palma-airport)." },
          ],
        },
        {
          id: "salidas",
          heading: "Salir desde el aeropuerto de Palma",
          blocks: [
            { type: "ul", items: [
              "La facturación y el control de seguridad están en la **planta 2**.",
              "En verano, sobre todo en fin de semana, deja margen para el control de seguridad. Sigue siempre la recomendación de tu aerolínea.",
              "Reserva la vuelta junto con la ida: la hora de salida del hotel y la del vuelo rara vez coinciden, y una recogida a hora fija evita buscar taxi.",
            ] },
            { type: "p", text: "Si te alojas en un hotel o una villa y necesitas recogida a una hora concreta, mira nuestros [traslados a hoteles y villas](@service:hotelVilla)." },
          ],
        },
        {
          id: "consejos",
          heading: "Consejos prácticos",
          blocks: [
            { type: "ul", items: [
              "**Toma el taxi solo en la parada oficial.** Aena recomienda no aceptar ofertas fuera de ella.",
              "**Indica tu número de vuelo al reservar un traslado** para que se tengan en cuenta los retrasos.",
              "**Cuenta a niños y bebés como pasajeros**: cada uno necesita plaza y sistema de retención adecuado.",
              "**Declara todo el equipaje**, incluidos carritos, bolsas de golf o bicicletas, para asignar el vehículo adecuado. Consulta nuestra [flota](@static:fleet).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "¿Cuántas terminales tiene el aeropuerto de Palma?", a: "Una sola terminal de pasajeros con cuatro módulos: A, B, C y D. Todo el transporte terrestre sale de la planta de llegadas." },
        { q: "¿Cuál es el código del aeropuerto de Palma de Mallorca?", a: "Su código IATA es PMI y el OACI, LEPA. También se le conoce como Son Sant Joan." },
        { q: "¿Dónde se cogen el taxi y el autobús en el aeropuerto de Palma?", a: "En la planta 0, a la salida de llegadas. Los autobuses urbanos de la EMT también paran en la planta 2 (salidas)." },
        { q: "¿Qué es mejor, taxi o traslado privado?", a: "Para trayectos cortos de una o dos personas, el taxi es cómodo. Para familias, grupos, mucho equipaje o trayectos largos, un traslado reservado da precio cerrado por vehículo y un conductor esperándote." },
      ],
    },
  },
};
