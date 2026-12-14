import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const palmaAirportBus: BlogPost = {
  id: "palma-airport-bus",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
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
        "Two EMT city lines serve Palma Airport: **A1 to Palma city centre** and **A2 to S'Arenal**. Four TIB island lines run direct from the airport: **A11 (Camp de Mar), A32 (Can Picafort), A42 (Cala Bona) and A51 (Campos)**. Buses leave from the **ground floor (arrivals)**. TIB recommends visitors pay by **contactless bank card**; cash on board is accepted only in notes of up to €20. For resorts without a direct bus, or with children and luggage, a [private airport transfer](@service:airport) is usually faster.",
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
          id: "pay",
          heading: "How to pay",
          blocks: [
            { type: "ul", items: [
              "**Contactless bank card (TIB):** TIB says it is the best option for visitors. Tap when you get on and when you get off; the total is charged the next day. You can change buses up to twice within 60 minutes.",
              "**Cash (TIB):** you can buy a single ticket from the driver, in notes of up to €20 only. It is valid only on that line.",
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
          id: "when-transfer",
          heading: "When a transfer beats the bus",
          blocks: [
            { type: "ul", items: [
              "You are three or more: the bus fare multiplied by the group often gets close to the price of a vehicle.",
              "You travel with children, pushchairs or sports equipment. See our [minibus transfers](@service:minibus).",
              "Your flight lands late, when services are less frequent.",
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
      ],
    },
    es: {
      slug: "bus-aeropuerto-palma",
      title: "Bus aeropuerto de Palma: líneas A1, A2 y TIB, paradas y pago",
      description: "Autobuses del aeropuerto de Palma: A1 al centro, A2 a S'Arenal y líneas TIB A11, A32, A42 y A51 a las zonas turísticas, con paradas, forma de pago y consejos.",
      h1: "Bus del aeropuerto de Palma (A1, A2 y líneas TIB): paradas y cómo pagar",
      excerpt: "Qué autobuses salen del aeropuerto de Palma, adónde van, dónde se cogen y cómo pagar, y cuándo compensa un traslado.",
      answer:
        "Al aeropuerto de Palma llegan dos líneas urbanas de la EMT: **A1 al centro de Palma** y **A2 a S'Arenal**. Cuatro líneas interurbanas del TIB salen directamente del aeropuerto: **A11 (Camp de Mar), A32 (Can Picafort), A42 (Cala Bona) y A51 (Campos)**. Los autobuses salen de la **planta 0 (llegadas)**. El TIB recomienda a los visitantes pagar con **tarjeta bancaria contactless**; en efectivo solo se aceptan billetes de hasta 20 €. Para zonas sin bus directo, o si viajas con niños y maletas, un [traslado privado desde el aeropuerto](@service:airport) suele ser más rápido.",
      seo: { primaryKeyword: "bus aeropuerto palma", secondaryKeywords: ["autobus aeropuerto palma", "bus aeropuerto palma centro", "a1 aeropuerto palma", "autobus aeropuerto palma alcudia", "tib aeropuerto"], volume: 250, kd: 4, clusterVolume: 1440, excelId: 3, source: "excel" },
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
          id: "pago",
          heading: "Cómo pagar",
          blocks: [
            { type: "ul", items: [
              "**Tarjeta bancaria contactless (TIB):** según el TIB, es la mejor opción para visitantes. Se valida al subir y al bajar, y el importe se carga al día siguiente. Permite hasta dos transbordos en 60 minutos.",
              "**Efectivo (TIB):** billete sencillo al conductor, solo con billetes de hasta 20 €. Válido únicamente en esa línea.",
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
          id: "cuando-traslado",
          heading: "Cuándo compensa un traslado",
          blocks: [
            { type: "ul", items: [
              "Sois tres o más: el billete multiplicado por el grupo se acerca al precio de un vehículo.",
              "Viajáis con niños, carritos o material deportivo. Mira nuestros [traslados en minibús](@service:minibus).",
              "Tu vuelo llega tarde, cuando hay menos frecuencias.",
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
      ],
    },
  },
};
