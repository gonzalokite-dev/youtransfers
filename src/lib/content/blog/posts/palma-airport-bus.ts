import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const palmaAirportBus: BlogPost = {
  id: "palma-airport-bus",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
  services: ["airport", "private", "minibus"],
  routes: ["palma", "can-picafort", "cala-millor", "santa-ponsa", "alcudia", "magaluf"],
  related: ["palma-airport-to-palma-city-centre", "taxi-from-palma-airport", "palma-airport-guide", "uber-mallorca"],
  booking: { from: "pmi" },
  sources: [SRC.aenaBus, SRC.tibAirport, SRC.tibCard, SRC.tibCash, SRC.caibCard],
  locales: {
    en: {
      slug: "palma-airport-bus",
      title: "Palma Airport Bus: A1, A2 and TIB Lines to the Resorts",
      description: "Every bus from Palma Airport: EMT A1 to the city, A2 to S'Arenal and TIB lines A11, A32, A42 and A51 to the resorts, with stops, payment and tips.",
      h1: "Palma Airport bus: A1, A2 and the TIB airport lines",
      excerpt: "Which buses leave Palma Airport, where they go, where to catch them and how to pay, plus when a transfer is worth it.",
      answer:
        "Two EMT city lines serve Palma Airport: **A1 to Palma city centre** and **A2 to S'Arenal**. Four TIB island lines run direct from the airport: **A11 (Camp de Mar), A32 (Can Picafort), A42 (Cala Bona) and A51 (Campos)**. All of them leave from the **ground floor, outside arrivals**. TIB recommends that visitors pay by **contactless bank card**; cash on board is accepted only in notes of up to €20. Timetables change by season, so check EMT or TIB on the day. The bus is the cheapest option if you travel light and your hotel is near a stop; for resorts without a direct line, or with children and luggage, a [private airport transfer](@service:airport) is usually much faster.",
      seo: { primaryKeyword: "palma airport bus", secondaryKeywords: ["bus from palma airport", "a11 bus palma airport", "a1 bus palma airport", "a32 bus palma airport"], volume: null, kd: null, clusterVolume: null, excelId: null, source: "excel", note: "Keywords del Excel EN (cluster bus); artículo par de ES3. Las de ruta («bus from palma airport to alcudia/magaluf») pertenecen a las páginas de destino, no a este artículo." },
      sections: [
        {
          id: "lines",
          heading: "Bus lines from Palma Airport",
          blocks: [
            { type: "table", caption: "Bus lines serving Palma Airport (Aena)", head: ["Line", "Operator", "Route", "Airport stop"], rows: [
              ["A1", "EMT Palma", "Airport – Palma city centre", "Ground floor (arrivals) and 2nd floor (departures)"],
              ["A2", "EMT Palma", "Airport – S'Arenal", "Ground floor (arrivals) and 2nd floor (departures)"],
              ["34", "EMT Palma", "Airport – Son Espases Hospital", "Ground floor (arrivals) and 2nd floor (departures)"],
              ["A11", "TIB", "Airport – Camp de Mar (Calvià)", "Ground floor (arrivals)"],
              ["A32", "TIB", "Airport – Can Picafort", "Ground floor (arrivals)"],
              ["A42", "TIB", "Airport – Cala Bona", "Ground floor (arrivals)"],
              ["A51", "TIB", "Airport – Campos", "Ground floor (arrivals)"],
            ], note: "Source: Aena, checked 14 December 2026. Timetables, frequencies and intermediate stops change by season; check EMT and TIB before you travel." },
          ],
        },
        {
          id: "emt",
          heading: "EMT lines A1 and A2: Palma and Playa de Palma",
          blocks: [
            { type: "p", text: "**A1** is the line most visitors use: it links the airport with Palma city centre and is the simplest way to reach a city hotel on a budget. It stops on both the arrivals and departures levels, so it also works for getting back to the airport. Read our step-by-step guide to [getting from Palma Airport to the city centre](@blog:palma-airport-to-palma-city-centre)." },
            { type: "p", text: "**A2** runs the other way along the coast towards S'Arenal and Playa de Palma, the beach resorts right next to the airport. Both lines accept contactless bank cards." },
          ],
        },
        {
          id: "tib",
          heading: "TIB airport lines A11, A32, A42 and A51: the resorts",
          blocks: [
            { type: "p", text: "TIB is Mallorca's island bus network. Its airport lines go straight to some of the main holiday areas, without going into Palma first:" },
            { type: "ul", items: [
              "**A11 – Camp de Mar:** the south-west, in the municipality of Calvià. Useful for the Santa Ponsa, Peguera and Camp de Mar area; check the stop list for your hotel.",
              "**A32 – Can Picafort:** the north-east of the bay of Alcúdia.",
              "**A42 – Cala Bona:** the east coast, in the Cala Millor and Cala Bona area.",
              "**A51 – Campos:** the south-east interior.",
            ] },
            { type: "callout", tone: "info", text: "Intermediate stops and seasonal timetables are published by TIB. Some airport lines run more often in summer than in winter; always check before you travel, especially for late arrivals." },
            { type: "p", text: "For other towns, such as Manacor, Inca or the bay of Pollença, you will usually need to change. Many TIB island lines leave from Palma's **Estació Intermodal**, at Plaça d'Espanya, which the A1 bus connects with the airport." },
          ],
        },
        {
          id: "timetables",
          heading: "How to check timetables and plan your trip",
          blocks: [
            { type: "ol", items: [
              "Find your line in the table above (or the stop nearest your hotel).",
              "Open the official EMT (for A1/A2) or TIB (for A11, A32, A42, A51) website or app and check the timetable for your travel date: summer and winter timetables differ.",
              "Look at the time of the **last bus** of the day. If your flight lands late or might be delayed, have a plan B.",
              "Allow time for baggage reclaim and, on flights from outside the Schengen area, passport control. See [EES and passport queues at Palma Airport](@blog:palma-airport-ees-passport-queues).",
            ] },
          ],
        },
        {
          id: "pay",
          heading: "How to pay",
          blocks: [
            { type: "ul", items: [
              "**Contactless bank card (TIB):** TIB says it is the best option for visitors. Tap when you get on and when you get off; the total is charged the next day. You can change buses up to twice within 60 minutes.",
              "**Cash (TIB):** you can buy a single ticket from the driver, in notes of up to €20 only. It is valid only on that line, with no transfers.",
              "**EMT (A1, A2):** you can pay by contactless bank card on board.",
              "**Free travel:** only for residents with the intermodal card. Visitors pay the normal fare.",
            ] },
            { type: "callout", tone: "info", text: "We do not quote fares here because the operators publish them in images and they change. Check the EMT and TIB websites for current prices." },
          ],
        },
        {
          id: "resorts",
          heading: "Bus or transfer to the main resorts",
          blocks: [
            { type: "p", text: "The direct bus is a good choice if you travel light and your hotel is close to a stop. For other resorts you may need to change in Palma, which adds time with luggage." },
            { type: "table", caption: "Getting to popular resorts from the airport", head: ["Destination", "By bus", "By private transfer"], rows: [
              ["[Palma city centre](@destination:palma)", "A1, direct", "About 20 min"],
              ["[Santa Ponsa](@destination:santa-ponsa) / Peguera", "A11 towards Camp de Mar", "About 28 min"],
              ["[Can Picafort](@destination:can-picafort)", "A32, direct", "About 52 min"],
              ["[Alcúdia](@destination:alcudia)", "No direct line listed by Aena; check TIB", "About 50 min"],
              ["[Cala Millor](@destination:cala-millor)", "A42 towards Cala Bona", "About 60 min"],
              ["[Magaluf](@destination:magaluf)", "No direct line listed by Aena; check TIB", "About 25 min"],
            ] },
            { type: "cta", title: "Door to door with all your luggage", text: "Fixed price per vehicle, driver waiting in arrivals.", button: "Get my transfer price", href: "@book?from=pmi" },
          ],
        },
        {
          id: "luggage",
          heading: "Tips for taking the bus with luggage",
          blocks: [
            { type: "ul", items: [
              "Have your bank card ready before you board to avoid holding up the queue.",
              "Large suitcases go in the luggage area or hold; keep valuables and documents with you.",
              "In July and August buses can fill up at peak times. If a bus is full, you will have to wait for the next one.",
              "With a pushchair, travel cot or sports equipment, the bus gets complicated: check the operator's rules or consider a vehicle.",
            ] },
          ],
        },
        {
          id: "when-transfer",
          heading: "When a transfer beats the bus",
          blocks: [
            { type: "ul", items: [
              "You are three or more: the bus fare multiplied by the group often gets close to the price of a vehicle.",
              "You travel with children, pushchairs or sports equipment. See our [minibus transfers](@service:minibus).",
              "Your flight lands late, when services are less frequent or have finished.",
              "Your resort needs a change of bus, such as many hotels in the bay of Alcúdia or the south-west.",
            ] },
            { type: "p", text: "Compare with a taxi in our [Palma Airport taxi fares](@blog:taxi-from-palma-airport) guide, or read the full [Palma Airport guide](@blog:palma-airport-guide)." },
          ],
        },
      ],
      faqs: [
        { q: "Is there a bus from Palma Airport to Alcúdia?", a: "Aena does not list a direct airport line to Alcúdia. Line A32 goes to Can Picafort on the same bay; check TIB for connections to Alcúdia." },
        { q: "Where is the bus stop at Palma Airport?", a: "On the ground floor, outside arrivals. EMT lines also stop on the second floor (departures)." },
        { q: "Can I pay by card on the Palma Airport bus?", a: "Yes. TIB recommends paying by contactless bank card, and EMT buses also accept bank cards." },
        { q: "Do the airport buses run at night?", a: "Timetables change by season and the last services vary by line. Check EMT or TIB for your date; for late arrivals, a pre-booked transfer is safer." },
      ],
    },
    es: {
      slug: "bus-aeropuerto-palma",
      title: "Bus aeropuerto de Palma: líneas A1, A2 y TIB, paradas y pago",
      description: "Autobuses del aeropuerto de Palma: A1 al centro, A2 a S'Arenal y líneas TIB A11, A32, A42 y A51 a las zonas turísticas, con paradas, horarios, pago y consejos.",
      h1: "Bus del aeropuerto de Palma (A1, A2 y líneas TIB): paradas, horarios y pago",
      excerpt: "Qué autobuses salen del aeropuerto de Palma, adónde van, dónde se cogen, cómo consultar horarios y pagar, y cuándo compensa un traslado.",
      answer:
        "Al aeropuerto de Palma llegan dos líneas urbanas de la EMT: **A1 al centro de Palma** y **A2 a S'Arenal**. Cuatro líneas interurbanas del TIB salen directamente del aeropuerto: **A11 (Camp de Mar), A32 (Can Picafort), A42 (Cala Bona) y A51 (Campos)**. Todas salen de la **planta 0, a la salida de llegadas**. El TIB recomienda a los visitantes pagar con **tarjeta bancaria contactless**; en efectivo solo se aceptan billetes de hasta 20 €. Los horarios cambian según la temporada, así que consúltalos en la EMT o el TIB para tu fecha. El bus es lo más barato si viajas ligero y tu hotel está cerca de una parada. Para zonas sin línea directa, o con niños y maletas, un [traslado privado desde el aeropuerto](@service:airport) suele ser bastante más rápido.",
      seo: { primaryKeyword: "bus aeropuerto palma", secondaryKeywords: ["autobus aeropuerto palma", "bus palma aeropuerto", "a1 aeropuerto palma", "a2 aeropuerto palma", "a11 bus mallorca", "a32 bus mallorca", "a42 bus mallorca", "horarios bus palma aeropuerto", "tib aeropuerto"], volume: 250, kd: 4, clusterVolume: 1440, excelId: 3, source: "excel" },
      sections: [
        {
          id: "lineas",
          heading: "Líneas de autobús del aeropuerto de Palma",
          blocks: [
            { type: "table", caption: "Líneas que dan servicio al aeropuerto (Aena)", head: ["Línea", "Operador", "Recorrido", "Parada en el aeropuerto"], rows: [
              ["A1", "EMT Palma", "Aeropuerto – centro de Palma", "Planta 0 (llegadas) y planta 2 (salidas)"],
              ["A2", "EMT Palma", "Aeropuerto – S'Arenal", "Planta 0 (llegadas) y planta 2 (salidas)"],
              ["34", "EMT Palma", "Aeropuerto – Hospital Son Espases", "Planta 0 (llegadas) y planta 2 (salidas)"],
              ["A11", "TIB", "Aeropuerto – Camp de Mar (Calvià)", "Planta 0 (llegadas)"],
              ["A32", "TIB", "Aeropuerto – Can Picafort", "Planta 0 (llegadas)"],
              ["A42", "TIB", "Aeropuerto – Cala Bona", "Planta 0 (llegadas)"],
              ["A51", "TIB", "Aeropuerto – Campos", "Planta 0 (llegadas)"],
            ], note: "Fuente: Aena, consultada el 14 de diciembre de 2026. Horarios, frecuencias y paradas intermedias cambian según temporada; consulta EMT y TIB antes de viajar." },
          ],
        },
        {
          id: "emt",
          heading: "Líneas A1 y A2 de la EMT: Palma y Playa de Palma",
          blocks: [
            { type: "p", text: "La **A1** es la línea más usada: une el aeropuerto con el centro de Palma y es la forma más económica de llegar a un hotel de la ciudad. Para tanto en llegadas como en salidas, así que también sirve para volver al aeropuerto. Lo explicamos paso a paso en [cómo ir del aeropuerto de Palma al centro](@blog:palma-airport-to-palma-city-centre)." },
            { type: "p", text: "La **A2** recorre la costa en sentido contrario, hacia S'Arenal y la Playa de Palma, las zonas de playa junto al aeropuerto. En ambas se puede pagar con tarjeta contactless." },
          ],
        },
        {
          id: "tib",
          heading: "Líneas TIB del aeropuerto: A11, A32, A42 y A51",
          blocks: [
            { type: "p", text: "El TIB es la red de autobuses interurbanos de Mallorca. Sus líneas de aeropuerto van directas a algunas de las principales zonas turísticas, sin pasar antes por Palma:" },
            { type: "ul", items: [
              "**A11 – Camp de Mar:** el suroeste, en el municipio de Calvià. Útil para la zona de Santa Ponsa, Peguera y Camp de Mar; consulta las paradas para tu hotel.",
              "**A32 – Can Picafort:** el extremo noreste de la bahía de Alcúdia.",
              "**A42 – Cala Bona:** la costa este, zona de Cala Millor y Cala Bona.",
              "**A51 – Campos:** el interior del sureste.",
            ] },
            { type: "callout", tone: "info", text: "Las paradas intermedias y los horarios de temporada los publica el TIB. Algunas líneas de aeropuerto tienen más frecuencias en verano que en invierno: compruébalo siempre antes de viajar, sobre todo si llegas tarde." },
            { type: "p", text: "Para otros destinos, como Manacor, Inca o la bahía de Pollença, normalmente habrá que hacer transbordo. Muchas líneas del TIB salen de la **Estació Intermodal** de Palma, en la plaza de España, conectada con el aeropuerto por la A1." },
          ],
        },
        {
          id: "horarios",
          heading: "Cómo consultar los horarios del bus del aeropuerto",
          blocks: [
            { type: "ol", items: [
              "Localiza tu línea en la tabla anterior (o la parada más cercana a tu alojamiento).",
              "Entra en la web o la app oficial de la EMT (A1, A2) o del TIB (A11, A32, A42, A51) y busca el horario de tu fecha: los de verano e invierno son distintos.",
              "Fíjate en la hora del **último autobús**. Si tu vuelo llega tarde o puede retrasarse, ten un plan B.",
              "Cuenta el tiempo de recogida de equipaje y, en vuelos de fuera de Schengen, del control de pasaportes. Más en [colas del EES en el aeropuerto de Palma](@blog:palma-airport-ees-passport-queues).",
            ] },
          ],
        },
        {
          id: "pago",
          heading: "Cómo pagar",
          blocks: [
            { type: "ul", items: [
              "**Tarjeta bancaria contactless (TIB):** según el TIB, es la mejor opción para visitantes. Se valida al subir y al bajar, y el importe se carga al día siguiente. Permite hasta dos transbordos en 60 minutos.",
              "**Efectivo (TIB):** billete sencillo al conductor, solo con billetes de hasta 20 €. Válido únicamente en esa línea, sin transbordos.",
              "**EMT (A1, A2):** se puede pagar con tarjeta bancaria contactless a bordo.",
              "**Gratuidad:** solo para residentes con la tarjeta intermodal. Los visitantes pagan la tarifa normal.",
            ] },
            { type: "callout", tone: "info", text: "No indicamos precios porque los operadores los publican en imágenes y cambian. Consulta las webs de la EMT y del TIB para las tarifas vigentes." },
          ],
        },
        {
          id: "zonas",
          heading: "Bus o traslado a las principales zonas",
          blocks: [
            { type: "p", text: "El bus directo es buena opción si viajas ligero y tu hotel está cerca de una parada. Para otras zonas puede haber transbordo en Palma, lo que suma tiempo con maletas." },
            { type: "table", caption: "Cómo llegar a las zonas más demandadas", head: ["Destino", "En autobús", "En traslado privado"], rows: [
              ["[Centro de Palma](@destination:palma)", "A1, directo", "Unos 20 min"],
              ["[Santa Ponsa](@destination:santa-ponsa) / Peguera", "A11 hacia Camp de Mar", "Unos 28 min"],
              ["[Can Picafort](@destination:can-picafort)", "A32, directo", "Unos 52 min"],
              ["[Alcúdia](@destination:alcudia)", "Aena no indica línea directa; consulta el TIB", "Unos 50 min"],
              ["[Cala Millor](@destination:cala-millor)", "A42 hacia Cala Bona", "Unos 60 min"],
              ["[Magaluf](@destination:magaluf)", "Aena no indica línea directa; consulta el TIB", "Unos 25 min"],
            ] },
            { type: "cta", title: "Puerta a puerta con todo el equipaje", text: "Precio cerrado por vehículo y conductor esperando en llegadas.", button: "Consultar precio", href: "@book?from=pmi" },
          ],
        },
        {
          id: "equipaje",
          heading: "Consejos para ir en bus con equipaje",
          blocks: [
            { type: "ul", items: [
              "Ten la tarjeta preparada antes de subir para no retrasar la cola.",
              "Las maletas grandes van en la zona de equipaje o en la bodega; lleva contigo documentos y objetos de valor.",
              "En julio y agosto los autobuses pueden llenarse en horas punta. Si va completo, tocará esperar al siguiente.",
              "Con carrito de bebé, cuna de viaje o material deportivo, el bus se complica: revisa las normas del operador o valora un vehículo.",
            ] },
          ],
        },
        {
          id: "cuando-traslado",
          heading: "Cuándo compensa un traslado",
          blocks: [
            { type: "ul", items: [
              "Sois tres o más: el billete multiplicado por el grupo se acerca al precio de un vehículo.",
              "Viajáis con niños, carritos o material deportivo. Mira nuestros [traslados en minibús](@service:minibus).",
              "Tu vuelo llega tarde, cuando hay menos frecuencias o ya no hay servicio.",
              "Tu zona necesita transbordo, como muchos hoteles de la bahía de Alcúdia o del suroeste.",
            ] },
            { type: "p", text: "Compara con el taxi en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport) o lee la [guía del aeropuerto de Palma](@blog:palma-airport-guide)." },
          ],
        },
      ],
      faqs: [
        { q: "¿Hay autobús del aeropuerto de Palma a Alcúdia?", a: "Aena no indica una línea directa a Alcúdia. La A32 va a Can Picafort, en la misma bahía; consulta en el TIB las conexiones con Alcúdia." },
        { q: "¿Dónde se coge el autobús en el aeropuerto de Palma?", a: "En la planta 0, a la salida de llegadas. Las líneas de la EMT también paran en la planta 2 (salidas)." },
        { q: "¿Se puede pagar con tarjeta en el bus del aeropuerto?", a: "Sí. El TIB recomienda pagar con tarjeta bancaria contactless, y los autobuses de la EMT también la aceptan." },
        { q: "¿Cómo ir en bus del aeropuerto de Palma a Manacor?", a: "Aena no indica una línea directa del aeropuerto a Manacor. Lo habitual es combinar la A1 hasta la Estació Intermodal de Palma con una línea del TIB; consulta el planificador del TIB." },
        { q: "¿Hay autobuses del aeropuerto por la noche?", a: "Los horarios cambian según la temporada y el último servicio varía por línea. Consulta EMT o TIB para tu fecha; si llegas tarde, un traslado reservado es más seguro." },
      ],
    },
  },
};
