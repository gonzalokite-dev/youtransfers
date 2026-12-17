import { SRC } from "../sources";
import type { BlogPost } from "../types";
import { routeRows } from "../helpers";

const north = ["alcudia", "port-alcudia", "playa-de-muro", "can-picafort", "pollensa", "puerto-pollensa"];
const southWest = ["palma", "palmanova", "magaluf", "santa-ponsa", "andratx", "port-andratx"];
const east = ["cala-dor", "calas-de-mallorca", "cala-millor", "cala-ratjada", "soller", "port-de-soller"];

export const palmaAirportGuide: BlogPost = {
  id: "palma-airport-guide",
  cluster: "airport",
  status: "published",
  pillar: true,
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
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
        "Palma de Mallorca Airport (PMI), also called Son Sant Joan, is Mallorca's only airport with scheduled passenger flights. It sits about 8 km east of Palma and has **one terminal** divided into four modules (A, B, C and D). Every ground transport option (taxis, buses, ride-hailing pick-ups and pre-booked transfers) leaves from the **arrivals level on the ground floor (Planta 0)**. By road, Palma city centre is about 20 minutes away, the south-west resorts 20–35 minutes and the north and east coasts 50–70 minutes. If you want a driver waiting with your name when you come out, book a [private airport transfer](@service:airport) before you fly.",
      seo: { primaryKeyword: "palma airport", secondaryKeywords: ["palma de mallorca airport", "pmi airport", "mallorca airport", "majorca airport", "pmi airport code", "how many airports in majorca", "where is palma airport", "son sant joan airport"], volume: 14000, kd: 12, clusterVolume: 25990, excelId: 1, source: "excel" },
      sections: [
        {
          id: "basics",
          heading: "Palma Airport at a glance",
          blocks: [
            { type: "p", text: "Whether you are flying in for a week on the beach or a long weekend in Palma, almost every trip to Mallorca starts here. These are the facts most travellers look for:" },
            { type: "table", caption: "Key facts about Palma de Mallorca Airport", head: ["", "Detail"], rows: [
              ["Official name", "Aeropuerto de Palma de Mallorca (also known as Son Sant Joan)"],
              ["Airport codes", "IATA **PMI** · ICAO **LEPA**"],
              ["Location", "About 8 km east of Palma, next to Can Pastilla and the bay of Palma"],
              ["Terminal", "One passenger terminal with four modules: A, B, C and D"],
              ["Passengers", "33.8 million in 2025, according to Aena"],
              ["Arrivals and ground transport", "Ground floor (Planta 0)"],
              ["Check-in and security", "Second floor (Planta 2)"],
              ["Operator", "Aena, Spain's airport operator"],
            ], note: "Sources: Aena and Wikipedia, checked 14 December 2026." },
          ],
        },
        {
          id: "how-many",
          heading: "How many airports are there in Mallorca?",
          blocks: [
            { type: "p", text: "For holidaymakers, the answer is **one**. Palma de Mallorca Airport (PMI) handles all scheduled passenger flights to the island, whether you fly from the UK, Germany, mainland Spain or the other Balearic Islands. You may also see **Son Bonet** mentioned: it is a small aerodrome near Palma, also run by Aena, used for general aviation such as private light aircraft and flight training, not for airline flights." },
            { type: "p", text: "So if your booking says \"Palma\", \"Mallorca\", \"Majorca\" or \"PMI\", it is the same airport. The code **PMI** is the one shown on your boarding pass and luggage tag." },
          ],
        },
        {
          id: "layout",
          heading: "The terminal: modules, floors and how it works",
          blocks: [
            { type: "p", text: "PMI has a single, large terminal building. The aircraft gates are grouped into four **modules (A, B, C and D)** connected to the central building. Depending on where your flight parks, the walk from the gate to baggage reclaim can be long, so allow time if you travel with small children or reduced mobility." },
            { type: "ul", items: [
              "**Ground floor (Planta 0): arrivals.** Baggage reclaim, the arrivals hall, meeting points, the taxi rank, bus stops and the pick-up area for VTC services.",
              "**Second floor (Planta 2): departures.** Check-in desks and the security filter. EMT city buses also stop at this level.",
              "**Modules A–D:** where the boarding gates are. Screens in the terminal show which module and gate your flight uses.",
            ] },
            { type: "callout", tone: "info", text: "Aena's own website and app publish the airport map, live flight information and services. It is the best place to check before you travel, because shops, security lanes and gate allocations change." },
          ],
        },
        {
          id: "arrivals",
          heading: "Arriving at Palma Airport: step by step",
          blocks: [
            { type: "ol", items: [
              "**Leave the aircraft.** You will either walk through a jet bridge into one of the modules or take a bus from a remote stand to the terminal.",
              "**Passport control (flights from outside the Schengen area, such as the UK).** Everyone on these flights shows a passport; non-EU nationals, including British travellers, are also registered in the EU Entry/Exit System (EES). At busy times this is the longest step: read our guide to [EES and passport queues at Palma Airport](@blog:palma-airport-ees-passport-queues).",
              "**Baggage reclaim.** Screens show the belt number for your flight. Pushchairs and oversized items such as golf bags often come out at a separate point.",
              "**Arrivals hall (ground floor).** Meeting points, the official taxi rank, bus stops and the VTC pick-up area are all here or just outside the doors.",
            ] },
            { type: "p", text: "Flights from mainland Spain and other Schengen countries skip passport control altogether, so you can be outside in a few minutes if you only have hand luggage." },
            { type: "callout", tone: "tip", title: "Tip for families and groups", text: "With children, pushchairs or lots of luggage, the walk from the gate to the exit can feel long. A driver who tracks your flight and waits for you takes the pressure off. See how our [family and group transfers](@service:group) work." },
          ],
        },
        {
          id: "getting-to-hotel",
          heading: "How to get from Palma Airport to your hotel",
          blocks: [
            { type: "p", text: "There are four ways to leave the airport. The right one depends on where you are staying, how many of you there are, how much luggage you carry and what time you land." },
            { type: "table", caption: "Your options at a glance", head: ["Option", "How it works", "Best for"], rows: [
              ["Private transfer", "Booked in advance, fixed price per vehicle, driver waits in arrivals", "Families, groups, long routes, late or early flights"],
              ["Taxi", "Official rank on the ground floor, regulated meter fare", "1–4 people with normal luggage"],
              ["Public bus", "EMT city lines and TIB island lines from the ground floor", "Travelling light on a budget"],
              ["Ride-hailing (VTC)", "App booking, pick-up outside arrivals", "Short trips around Palma"],
            ] },
            { type: "h3", text: "1. Private transfer (pre-booked)" },
            { type: "p", text: "You book before you travel and pay a fixed price for the whole vehicle, not per person. The driver tracks your flight, waits in the arrivals hall and drives you straight to your accommodation, with no hotel stops on the way. It is the most practical option for families, groups and anyone staying outside Palma. We run [private transfers from Palma Airport](@service:airport) to every part of the island, with [minibuses](@service:minibus) for larger groups and plenty of luggage space." },
            { type: "h3", text: "2. Taxi" },
            { type: "p", text: "Official taxis wait at the signposted rank on the arrivals floor and charge the regulated meter fare. Under the latest official tariff, the minimum fare from the airport is €16.95, which already includes the airport supplement and the first 7 km. Standard taxis take up to four passengers. See estimated fares and how the tariff works in our guide to the [taxi from Palma Airport](@blog:taxi-from-palma-airport)." },
            { type: "h3", text: "3. Public bus" },
            { type: "p", text: "EMT line A1 runs to Palma city centre and A2 to S'Arenal. TIB lines A11, A32, A42 and A51 connect the airport directly with Camp de Mar, Can Picafort, Cala Bona and Campos. It is the cheapest option, but it means carrying your luggage on and off, intermediate stops and sometimes a change of bus. Full details in our [Palma Airport bus guide](@blog:palma-airport-bus)." },
            { type: "h3", text: "4. Ride-hailing apps (VTC)" },
            { type: "p", text: "Aena lists several licensed VTC operators, including Uber, with a pick-up point outside the arrivals hall. Availability is best for short trips around Palma. Find out what is available in our article [is there Uber in Mallorca?](@blog:uber-mallorca)" },
            { type: "cta", title: "Travelling as a family or group?", text: "Ask on WhatsApp and get a fixed price for your vehicle before you book.", button: "Get my transfer price", href: "@book?from=pmi" },
          ],
        },
        {
          id: "journey-times",
          heading: "Journey times from Palma Airport to the main resorts",
          blocks: [
            { type: "p", text: "Mallorca is bigger than many visitors expect. These are approximate road distances and driving times without heavy traffic; summer weekends and rush hour around Palma can add time. Each resort links to its own transfer page with more detail." },
            { type: "table", caption: "Palma, the bay and the south-west", head: ["Destination", "Distance", "Time"], rows: routeRows(southWest, "en") },
            { type: "table", caption: "North: Alcúdia and Pollença bays", head: ["Destination", "Distance", "Time"], rows: routeRows(north, "en") },
            { type: "table", caption: "East coast and the Tramuntana", head: ["Destination", "Distance", "Time"], rows: routeRows(east, "en") },
            { type: "p", text: "Not sure which area to choose? Our guide on [where to stay in Mallorca](@blog:where-to-stay-in-mallorca) compares each area and its transfer time. If you want to be close to the airport, see the [closest resorts to Palma Airport](@blog:closest-resorts-to-palma-airport), and if you are heading into the city, read [Palma Airport to Palma city centre](@blog:palma-airport-to-palma-city-centre)." },
          ],
        },
        {
          id: "departures",
          heading: "Departing from Palma Airport",
          blocks: [
            { type: "ul", items: [
              "Check-in desks and security are on the **second floor (Planta 2)**.",
              "On summer weekends, security and, for non-EU travellers, exit passport control can be slow. Follow your airline's advice on when to arrive and add margin at peak times.",
              "Book your return transfer together with your outbound one. Hotel check-out times and flight times rarely match, and a fixed pick-up time saves you looking for a taxi on the last morning.",
              "If someone drops you off by car, the set-down area at departures is for quick stops only.",
            ] },
            { type: "p", text: "Staying at a villa or a hotel and need a pick-up at a specific time? See our [hotel and villa transfers](@service:hotelVilla). Leaving from a cruise ship instead? Read our guide to the [Palma cruise port](@blog:palma-cruise-port)." },
          ],
        },
        {
          id: "busy",
          heading: "When is Palma Airport busiest?",
          blocks: [
            { type: "p", text: "With almost 34 million passengers a year concentrated mostly between May and October, PMI is one of Spain's busiest airports in summer. Expect the most people on **summer weekends**, when many package holidays change over, and in the **early morning and evening waves** of UK and German flights. In winter there are far fewer flights and the terminal is much calmer, but the same procedures apply." },
            { type: "p", text: "Busy periods affect three things: passport control for non-Schengen flights, the taxi queue and security on departure. A pre-booked transfer removes the second one entirely." },
          ],
        },
        {
          id: "tips",
          heading: "Practical tips for PMI",
          blocks: [
            { type: "ul", items: [
              "**Only take taxis from the official rank.** Aena advises against accepting offers from people approaching you inside the terminal.",
              "**Give your flight number when you book a transfer** so delays are taken into account automatically.",
              "**Count children and infants as passengers**: each needs a seat and a suitable child seat. Read our tips for an [airport transfer with children](@blog:airport-transfer-with-children).",
              "**Declare all luggage**, including pushchairs, golf bags and bikes, so the right vehicle is assigned. For larger groups, see our [minibus transfers](@service:minibus).",
              "**Keep your accommodation address handy** (ideally with the postcode): many villas and rural houses are hard to find without it.",
              "**Travelling as a group?** One [minibus](@service:minibus) keeps everyone together instead of splitting into several taxis.",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "What is the code of Palma de Mallorca Airport?", a: "Its IATA code is PMI and its ICAO code is LEPA. It is also known as Son Sant Joan." },
        { q: "How many airports are there in Mallorca?", a: "Only one has scheduled passenger flights: Palma de Mallorca Airport (PMI). Son Bonet, near Palma, is a small general-aviation aerodrome." },
        { q: "How many terminals does Palma Airport have?", a: "One passenger terminal, divided into four modules: A, B, C and D. All ground transport leaves from the arrivals floor." },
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
        "El aeropuerto de Palma de Mallorca (PMI), también conocido como Son Sant Joan, es el único de la isla con vuelos comerciales regulares. Está a unos 8 km al este de Palma y tiene **una sola terminal** dividida en cuatro módulos (A, B, C y D). Todo el transporte (taxis, autobuses, VTC y traslados reservados) sale de la **planta 0, la de llegadas**. Por carretera, el centro de Palma queda a unos 20 minutos, el suroeste a 20–35 minutos y el norte y el este a 50–70 minutos. Si prefieres que alguien te espere con tu nombre al salir, reserva un [traslado privado desde el aeropuerto](@service:airport) antes de volar.",
      seo: { primaryKeyword: "aeropuerto de palma de mallorca", secondaryKeywords: ["aeropuerto palma", "aeropuerto de palma", "aeropuerto son sant joan", "aeropuerto mallorca", "cuantos aeropuertos hay en mallorca", "como se llama el aeropuerto de palma de mallorca", "donde esta el aeropuerto de mallorca"], volume: 3600, kd: 30, clusterVolume: 14460, excelId: 1, source: "excel" },
      sections: [
        {
          id: "datos",
          heading: "El aeropuerto de Palma en datos",
          blocks: [
            { type: "p", text: "Tanto si vienes de vacaciones como si vives en la isla y viajas a la Península, casi todos los viajes empiezan o terminan aquí. Estos son los datos que más se buscan:" },
            { type: "table", caption: "Datos clave del aeropuerto de Palma de Mallorca", head: ["", "Dato"], rows: [
              ["Nombre oficial", "Aeropuerto de Palma de Mallorca (también llamado Son Sant Joan)"],
              ["Códigos", "IATA **PMI** · OACI **LEPA**"],
              ["Ubicación", "Unos 8 km al este de Palma, junto a Can Pastilla y la bahía de Palma"],
              ["Terminal", "Una terminal de pasajeros con módulos A, B, C y D"],
              ["Pasajeros", "33,8 millones en 2025, según Aena"],
              ["Llegadas y transporte", "Planta 0"],
              ["Facturación y control de seguridad", "Planta 2"],
              ["Gestor", "Aena"],
            ], note: "Fuentes: Aena y Wikipedia, consultadas el 14 de diciembre de 2026." },
          ],
        },
        {
          id: "nombre",
          heading: "¿Cómo se llama el aeropuerto de Mallorca y cuántos hay?",
          blocks: [
            { type: "p", text: "Su nombre oficial es **Aeropuerto de Palma de Mallorca**, aunque mucha gente lo sigue llamando **Son Sant Joan**, por la zona donde se encuentra. Su código internacional es **PMI**, el que aparece en tarjetas de embarque y etiquetas de equipaje." },
            { type: "p", text: "En Mallorca solo hay **un aeropuerto con vuelos comerciales**: este. Todos los vuelos regulares, desde la Península, desde otras islas o desde el extranjero, llegan a PMI. Aena gestiona también **Son Bonet**, un pequeño aeródromo cerca de Palma dedicado a la aviación general (avionetas privadas y escuelas de vuelo), sin vuelos de aerolínea." },
          ],
        },
        {
          id: "donde",
          heading: "¿Dónde está el aeropuerto de Palma?",
          blocks: [
            { type: "p", text: "Está en el término municipal de Palma, a unos 8 km al este del centro, junto a Can Pastilla y el inicio de la Playa de Palma. Se llega por la autopista **Ma-19**, que une el aeropuerto con la ciudad y con el sur de la isla. Por eso es fácil llegar en coche, taxi o autobús desde Palma, y por eso las zonas de la bahía, como Can Pastilla o S'Arenal, quedan a solo unos minutos." },
          ],
        },
        {
          id: "terminal",
          heading: "La terminal: módulos y plantas",
          blocks: [
            { type: "p", text: "PMI tiene un único edificio terminal. Las puertas de embarque se agrupan en cuatro **módulos (A, B, C y D)** conectados con el edificio central. Según dónde aparque el avión, el recorrido hasta las cintas de equipaje puede ser largo; tenlo en cuenta si viajas con niños pequeños o movilidad reducida." },
            { type: "ul", items: [
              "**Planta 0: llegadas.** Recogida de equipaje, vestíbulo de llegadas, puntos de encuentro, parada de taxis, autobuses y zona de recogida de VTC.",
              "**Planta 2: salidas.** Mostradores de facturación y control de seguridad. Los autobuses urbanos de la EMT también paran aquí.",
              "**Módulos A–D:** donde están las puertas de embarque. Las pantallas indican el módulo y la puerta de cada vuelo.",
            ] },
            { type: "callout", tone: "info", text: "La web y la app de Aena publican el plano del aeropuerto, la información de vuelos en tiempo real y los servicios. Consúltalas antes de viajar, porque tiendas, filtros de seguridad y puertas cambian." },
          ],
        },
        {
          id: "llegadas",
          heading: "Llegar al aeropuerto de Palma paso a paso",
          blocks: [
            { type: "ol", items: [
              "**Desembarque.** Por pasarela directamente a un módulo o en autobús desde una posición remota.",
              "**Control de pasaportes (solo vuelos de fuera del espacio Schengen, como los del Reino Unido).** Los viajeros extracomunitarios quedan además registrados en el Sistema de Entradas y Salidas (EES). Si vuelas desde la Península u otro país Schengen, no hay control. Más información en [colas del EES en el aeropuerto de Palma](@blog:palma-airport-ees-passport-queues).",
              "**Recogida de equipaje.** Las pantallas indican la cinta de tu vuelo. Carritos de bebé, bolsas de golf y bultos grandes suelen salir por un punto aparte.",
              "**Vestíbulo de llegadas (planta 0).** Aquí o justo a la salida están los puntos de encuentro, la parada oficial de taxis, los autobuses y la zona de VTC.",
            ] },
            { type: "callout", tone: "tip", title: "Si viajas con niños o en grupo", text: "Con carritos, sillas y muchas maletas, el recorrido hasta la salida se hace largo. Un conductor que sigue tu vuelo y te espera evita sorpresas. Mira cómo funcionan nuestros [traslados para grupos](@service:group)." },
          ],
        },
        {
          id: "como-ir",
          heading: "Cómo ir del aeropuerto de Palma a tu alojamiento",
          blocks: [
            { type: "p", text: "Hay cuatro formas de salir del aeropuerto. La mejor depende de dónde te alojes, cuántos seáis, cuánto equipaje llevéis y a qué hora aterrices." },
            { type: "table", caption: "Las opciones de un vistazo", head: ["Opción", "Cómo funciona", "Ideal para"], rows: [
              ["Traslado privado", "Reserva previa, precio cerrado por vehículo, el conductor espera en llegadas", "Familias, grupos, trayectos largos, vuelos muy tarde o muy pronto"],
              ["Taxi", "Parada oficial en planta 0, taxímetro con tarifa regulada", "1–4 personas con equipaje normal"],
              ["Autobús", "Líneas urbanas EMT e interurbanas TIB desde la planta 0", "Viajar ligero y barato"],
              ["VTC (apps)", "Reserva por app, recogida a la salida de llegadas", "Trayectos cortos por Palma"],
            ] },
            { type: "h3", text: "1. Traslado privado reservado" },
            { type: "p", text: "Reservas antes de viajar y pagas un precio cerrado por el vehículo, no por persona. El conductor sigue tu vuelo, te espera en llegadas y va directo a tu alojamiento, sin paradas en otros hoteles. Es lo más práctico para familias, grupos y quien se aloja fuera de Palma. Hacemos [traslados desde el aeropuerto de Palma](@service:airport) a toda la isla, con [minibuses](@service:minibus) para grupos grandes y mucho equipaje." },
            { type: "h3", text: "2. Taxi" },
            { type: "p", text: "La parada oficial está señalizada en la planta de llegadas. Cobran por taxímetro según la tarifa regulada; con la última tarifa oficial publicada, la carrera mínima desde el aeropuerto es de 16,95 €, con el suplemento de aeropuerto y los primeros 7 km incluidos. Los taxis normales llevan hasta cuatro pasajeros. Consulta precios orientativos por zona en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport)." },
            { type: "h3", text: "3. Autobús" },
            { type: "p", text: "La línea A1 de la EMT va al centro de Palma y la A2 a S'Arenal. Las líneas TIB A11, A32, A42 y A51 conectan directamente con Camp de Mar, Can Picafort, Cala Bona y Campos. Es lo más barato, pero implica cargar maletas, paradas intermedias y a veces transbordos. Todos los detalles en la guía del [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
            { type: "h3", text: "4. VTC y apps" },
            { type: "p", text: "Aena indica varios operadores de VTC autorizados, entre ellos Uber, con punto de recogida en el exterior de llegadas. Funcionan mejor en trayectos cortos por Palma. Te lo explicamos en [¿hay Uber en Mallorca?](@blog:uber-mallorca)" },
            { type: "cta", title: "¿Viajas en familia o en grupo?", text: "Pide por WhatsApp el precio cerrado de tu vehículo antes de reservar.", button: "Consultar precio", href: "@book?from=pmi" },
          ],
        },
        {
          id: "tiempos",
          heading: "Tiempos de trayecto desde el aeropuerto a las principales zonas",
          blocks: [
            { type: "p", text: "Mallorca es más grande de lo que parece. Estas son distancias y tiempos aproximados por carretera sin tráfico denso; los fines de semana de verano y las horas punta en Palma pueden sumar minutos. Cada destino enlaza a su página de traslado." },
            { type: "table", caption: "Palma, la bahía y el suroeste", head: ["Destino", "Distancia", "Tiempo"], rows: routeRows(southWest, "es") },
            { type: "table", caption: "Norte: bahías de Alcúdia y Pollença", head: ["Destino", "Distancia", "Tiempo"], rows: routeRows(north, "es") },
            { type: "table", caption: "Costa este y Tramuntana", head: ["Destino", "Distancia", "Tiempo"], rows: routeRows(east, "es") },
            { type: "p", text: "¿Aún no sabes dónde alojarte? Compara zonas en [dónde alojarse en Mallorca](@blog:where-to-stay-in-mallorca), mira las [zonas más cercanas al aeropuerto](@blog:closest-resorts-to-palma-airport) o, si vas a la ciudad, [cómo ir del aeropuerto de Palma al centro](@blog:palma-airport-to-palma-city-centre)." },
          ],
        },
        {
          id: "salidas",
          heading: "Salir desde el aeropuerto de Palma",
          blocks: [
            { type: "ul", items: [
              "La facturación y el control de seguridad están en la **planta 2**.",
              "En verano, sobre todo en fin de semana, el control de seguridad puede ir lento. Sigue siempre la recomendación de tu aerolínea y deja margen.",
              "Reserva la vuelta junto con la ida: la hora de salida del hotel y la del vuelo rara vez coinciden, y una recogida a hora fija evita buscar taxi la última mañana.",
              "Si te traen en coche, la zona de salidas es solo para dejar pasajeros, sin esperar.",
            ] },
            { type: "p", text: "Si te alojas en un hotel o una villa y necesitas recogida a una hora concreta, mira nuestros [traslados a hoteles y villas](@service:hotelVilla). Si sales en crucero, lee la guía del [puerto de Palma](@blog:palma-cruise-port)." },
          ],
        },
        {
          id: "afluencia",
          heading: "¿Cuándo hay más gente en el aeropuerto de Palma?",
          blocks: [
            { type: "p", text: "Con casi 34 millones de pasajeros al año, concentrados sobre todo entre mayo y octubre, PMI es uno de los aeropuertos con más tráfico de España en verano. Los momentos de más afluencia son los **fines de semana de verano**, cuando cambian muchas estancias de paquete turístico, y las **oleadas de vuelos británicos y alemanes** a primera hora y por la tarde. En invierno hay muchos menos vuelos y la terminal está tranquila." },
            { type: "p", text: "La afluencia se nota en tres puntos: el control de pasaportes de los vuelos no Schengen, la cola del taxi y el control de seguridad a la salida. Un traslado reservado elimina la segunda." },
          ],
        },
        {
          id: "consejos",
          heading: "Consejos prácticos",
          blocks: [
            { type: "ul", items: [
              "**Toma el taxi solo en la parada oficial.** Aena recomienda no aceptar ofertas de personas que se acercan dentro de la terminal.",
              "**Indica tu número de vuelo al reservar un traslado** para que los retrasos se tengan en cuenta.",
              "**Cuenta a niños y bebés como pasajeros**: cada uno necesita plaza y sistema de retención adecuado.",
              "**Declara todo el equipaje**, incluidos carritos, bolsas de golf o bicicletas, para asignar el vehículo adecuado. Para grupos grandes, mira nuestro [minibús con conductor](@service:minibus).",
              "**Lleva la dirección exacta del alojamiento**, con código postal: muchas villas y casas rurales son difíciles de encontrar sin ella.",
              "**¿Viajáis en grupo?** Un [minibús](@service:minibus) os mantiene juntos en lugar de repartiros en varios taxis.",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "¿Cuál es el código del aeropuerto de Palma de Mallorca?", a: "Su código IATA es PMI y el OACI, LEPA. También se le conoce como Son Sant Joan." },
        { q: "¿Cuántos aeropuertos hay en Mallorca?", a: "Solo uno con vuelos comerciales: el aeropuerto de Palma de Mallorca (PMI). Son Bonet, cerca de Palma, es un aeródromo de aviación general." },
        { q: "¿Cuántas terminales tiene el aeropuerto de Palma?", a: "Una sola terminal de pasajeros con cuatro módulos: A, B, C y D. Todo el transporte terrestre sale de la planta de llegadas." },
        { q: "¿Dónde se cogen el taxi y el autobús en el aeropuerto de Palma?", a: "En la planta 0, a la salida de llegadas. Los autobuses urbanos de la EMT también paran en la planta 2 (salidas)." },
        { q: "¿Qué es mejor, taxi o traslado privado?", a: "Para trayectos cortos de una o dos personas, el taxi es cómodo. Para familias, grupos, mucho equipaje o trayectos largos, un traslado reservado da precio cerrado por vehículo y un conductor esperándote." },
      ],
    },
  },
};
