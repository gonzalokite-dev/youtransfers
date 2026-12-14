import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const airportToPalmaCentre: BlogPost = {
  id: "palma-airport-to-palma-city-centre",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  services: ["airport", "hotelVilla"],
  routes: ["palma", "palmanova", "magaluf"],
  related: ["palma-airport-bus", "taxi-from-palma-airport", "palma-cruise-port", "soller-train"],
  booking: { from: "pmi", to: "palma" },
  sources: [SRC.aenaBus, SRC.aenaTaxi, SRC.taxiTariff, SRC.caibCard, SRC.wikiPmi],
  locales: {
    en: {
      slug: "palma-airport-to-palma-city-centre",
      title: "Palma Airport to Palma City Centre: Bus, Taxi or Transfer",
      description: "How to get from Palma Airport to the city centre: EMT bus A1, taxi fares, private transfers and journey times, with tips for families and late arrivals.",
      h1: "Palma Airport to Palma city centre: bus, taxi or transfer",
      excerpt: "The three ways to get from PMI to central Palma, with journey times, what each costs and which suits you best.",
      answer:
        "Palma city centre is about **11 km and 20 minutes by road** from the airport. The cheapest option is **EMT bus A1**, which runs between the airport and the centre. A taxi costs around **€20–22** on the meter. A [private transfer to Palma](@destination:palma) takes you to the door of your hotel or apartment at a fixed price, which is useful in the old town, where many streets are pedestrianised.",
      seo: { primaryKeyword: "palma airport to palma city centre", secondaryKeywords: ["palma airport to city centre", "bus from palma airport to city centre", "how to get from palma airport to palma", "taxi palma airport to palma"], note: "La página de destino /palma-airport-to-palma/ se queda solo con la intención transaccional (transfer); este artículo con la informacional (bus/taxi/opciones).", volume: 200, kd: 4, clusterVolume: 690, excelId: 9, source: "excel" },
      sections: [
        {
          id: "options",
          heading: "Your options at a glance",
          blocks: [
            { type: "table", caption: "Palma Airport → Palma city centre", head: ["Option", "Approx. time", "Approx. cost", "Best for"], rows: [
              ["EMT bus A1", "20–30 min + waiting", "Single fare; check EMT", "Solo travellers with light luggage"],
              ["Taxi", "About 20 min", "€20–22 (meter)", "1–4 people, door to door"],
              ["Private transfer", "About 20 min", "Fixed price per vehicle", "Families, groups, late arrivals, old town addresses"],
            ], note: "Taxi estimate based on the official tariff and 11 km. Times without heavy traffic." },
          ],
        },
        {
          id: "bus",
          heading: "By bus: EMT line A1",
          blocks: [
            { type: "p", text: "Line A1, run by Palma's municipal bus company EMT, connects the airport with the city centre. At the airport it stops on the **ground floor (arrivals)** and on the **second floor (departures)**. You can pay by contactless bank card on EMT buses. Fares and timetables change by season, so check the EMT website or app before you travel." },
            { type: "p", text: "Line A2 goes in the other direction, to S'Arenal and Playa de Palma. For all the airport lines, see our [Palma Airport bus guide](@blog:palma-airport-bus)." },
            { type: "callout", tone: "info", text: "Free travel on public transport in Mallorca applies to residents with the intermodal card. Visitors pay the normal fare." },
          ],
        },
        {
          id: "taxi",
          heading: "By taxi",
          blocks: [
            { type: "p", text: "The taxi rank is outside arrivals on the ground floor. Using the latest official tariff, a trip to the centre costs roughly €20 on weekdays during the day and €22 at night, at weekends and on holidays. In summer, the queue at the rank can be longer than the journey itself. See the full fare table in our guide to the [taxi from Palma Airport](@blog:taxi-from-palma-airport)." },
          ],
        },
        {
          id: "transfer",
          heading: "By private transfer",
          blocks: [
            { type: "p", text: "With a pre-booked transfer the driver tracks your flight, waits in arrivals and takes you to the closest point a vehicle can reach. Central Palma has narrow streets and restricted-access areas, so giving your exact address when booking helps us plan the drop-off." },
            { type: "p", text: "It is especially useful if you arrive late at night, travel with children or are staying in a rented apartment where you need to meet the owner at a set time. See [Palma Airport to Palma transfers](@destination:palma) or our [hotel and villa transfers](@service:hotelVilla)." },
            { type: "cta", title: "Transfer to central Palma", text: "Fixed price for the vehicle, shown before you enter any personal details.", button: "See my price", href: "@book?from=pmi&to=palma" },
          ],
        },
        {
          id: "next",
          heading: "Once you are in Palma",
          blocks: [
            { type: "ul", items: [
              "The Sóller train leaves from next to Plaça d'Espanya: see our [Sóller train guide](@blog:soller-train).",
              "Arriving for a cruise? Read [Palma cruise port: how to get there](@blog:palma-cruise-port).",
              "Staying on the beach instead? [Palmanova](@destination:palmanova) and [Magaluf](@destination:magaluf) are 20–25 minutes from the airport.",
            ] },
          ],
        },
      ],
      faqs: [
                { q: "Which bus goes from Palma Airport to the city centre?", a: "EMT line A1. It stops outside arrivals (ground floor) and departures (second floor)." },
        { q: "How much is a taxi from Palma Airport to the old town?", a: "About €20–22 on the meter under the latest official tariff, depending on the time and day." },
      ],
    },
    es: {
      slug: "aeropuerto-palma-al-centro",
      title: "Cómo ir del aeropuerto de Palma al centro: bus, taxi o traslado",
      description: "Cómo ir del aeropuerto de Palma al centro de la ciudad: bus A1 de la EMT, precio del taxi, traslado privado y tiempos de trayecto, con consejos prácticos.",
      h1: "Cómo ir del aeropuerto de Palma al centro: bus, taxi o traslado",
      excerpt: "Las tres formas de llegar del aeropuerto al centro de Palma, con tiempos, coste y para quién es mejor cada una.",
      answer:
        "El centro de Palma está a unos **11 km y 20 minutos por carretera** del aeropuerto. La opción más barata es el **bus A1 de la EMT**, que une el aeropuerto con el centro. El taxi cuesta unos **20–22 €** por taxímetro. Un [traslado privado a Palma](@destination:palma) te lleva hasta la puerta del alojamiento con precio cerrado, algo útil en el casco antiguo, donde muchas calles son peatonales.",
      seo: { primaryKeyword: "como ir del aeropuerto de palma al centro", secondaryKeywords: ["aeropuerto palma al centro", "aeropuerto palma centro", "taxi aeropuerto palma centro", "del aeropuerto de palma al centro"], note: "La página de destino se queda con «traslado aeropuerto palma centro» (transaccional); el artículo con «cómo ir» (informacional).", volume: 60, kd: 1, clusterVolume: 710, excelId: 2, source: "excel" },
      sections: [
        {
          id: "opciones",
          heading: "Las opciones de un vistazo",
          blocks: [
            { type: "table", caption: "Aeropuerto de Palma → centro de Palma", head: ["Opción", "Tiempo aprox.", "Coste aprox.", "Ideal para"], rows: [
              ["Bus EMT A1", "20–30 min + espera", "Billete sencillo; consulta EMT", "Viajeros solos con poco equipaje"],
              ["Taxi", "Unos 20 min", "20–22 € (taxímetro)", "1–4 personas, puerta a puerta"],
              ["Traslado privado", "Unos 20 min", "Precio cerrado por vehículo", "Familias, grupos, llegadas tarde y casco antiguo"],
            ], note: "Taxi estimado con la tarifa oficial y 11 km. Tiempos sin tráfico denso." },
          ],
        },
        {
          id: "bus",
          heading: "En autobús: línea A1 de la EMT",
          blocks: [
            { type: "p", text: "La línea A1 de la EMT, la empresa municipal de autobuses de Palma, une el aeropuerto con el centro. En el aeropuerto para en la **planta 0 (llegadas)** y en la **planta 2 (salidas)**. En los autobuses de la EMT se puede pagar con tarjeta bancaria contactless. Precios y horarios cambian según temporada, así que consulta la web o la app de la EMT antes de viajar." },
            { type: "p", text: "La línea A2 va en sentido contrario, hacia S'Arenal y la Playa de Palma. Todas las líneas en la guía del [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
            { type: "callout", tone: "info", text: "La gratuidad del transporte público en Mallorca es para residentes con la tarjeta intermodal. Los visitantes pagan la tarifa normal." },
          ],
        },
        {
          id: "taxi",
          heading: "En taxi",
          blocks: [
            { type: "p", text: "La parada está a la salida de llegadas, en la planta 0. Con la última tarifa oficial, ir al centro cuesta unos 20 € en laborable de día y unos 22 € en noches, fines de semana y festivos. En verano, la cola puede durar más que el trayecto. Tabla completa en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport)." },
          ],
        },
        {
          id: "traslado",
          heading: "En traslado privado",
          blocks: [
            { type: "p", text: "Con un traslado reservado, el conductor sigue tu vuelo, te espera en llegadas y te deja en el punto más cercano al que puede acceder un vehículo. El centro de Palma tiene calles estrechas y zonas de acceso restringido, así que indicar la dirección exacta ayuda a planificar la llegada." },
            { type: "p", text: "Es especialmente útil si llegas de noche, viajas con niños o tienes que encontrarte con el propietario del apartamento a una hora concreta. Mira el [traslado del aeropuerto al centro de Palma](@destination:palma) o los [traslados a hoteles y villas](@service:hotelVilla)." },
            { type: "cta", title: "Traslado al centro de Palma", text: "Precio cerrado por vehículo, visible antes de dar datos personales.", button: "Consultar precio", href: "@book?from=pmi&to=palma" },
          ],
        },
        {
          id: "despues",
          heading: "Una vez en Palma",
          blocks: [
            { type: "ul", items: [
              "El tren de Sóller sale junto a la plaza de España: guía del [tren de Sóller](@blog:soller-train).",
              "¿Embarcas en un crucero? Lee [puerto de Palma y terminal de cruceros](@blog:palma-cruise-port).",
              "¿Prefieres playa? [Palmanova](@destination:palmanova) y [Magaluf](@destination:magaluf) están a 20–25 minutos del aeropuerto.",
            ] },
          ],
        },
      ],
      faqs: [
                { q: "¿Qué autobús va del aeropuerto al centro de Palma?", a: "La línea A1 de la EMT. Para en la planta 0 (llegadas) y en la planta 2 (salidas)." },
        { q: "¿Cuánto cuesta el taxi del aeropuerto al centro de Palma?", a: "Unos 20–22 € por taxímetro con la última tarifa oficial, según el día y la hora." },
      ],
    },
  },
};
