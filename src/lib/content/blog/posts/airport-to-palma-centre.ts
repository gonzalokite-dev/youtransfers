import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const airportToPalmaCentre: BlogPost = {
  id: "palma-airport-to-palma-city-centre",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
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
      excerpt: "The three ways to get from PMI to central Palma (and back), with journey times, what each costs and which suits you best.",
      answer:
        "Palma city centre is about **11 km and 15–20 minutes by road** from the airport, along the Ma-19 motorway. You have three options: **EMT bus A1**, the cheapest, which runs between the airport and the centre; a **taxi**, which costs around **€20–22** on the meter; or a **private transfer**, which takes you to the door of your hotel or apartment at a fixed price. If you travel light and alone, the bus is fine. With children, luggage or a late flight, a taxi or a [private transfer to Palma](@destination:palma) saves time and hassle, especially in the old town, where many streets are pedestrianised.",
      seo: { primaryKeyword: "palma airport to palma city centre", secondaryKeywords: ["palma airport to city centre", "palma airport to palma city", "bus from palma airport to palma", "bus from palma airport to city centre", "how to get from palma airport to palma", "taxi palma airport to palma"], volume: 200, kd: 4, clusterVolume: 690, excelId: 9, source: "excel", note: "La página de destino /palma-airport-to-palma/ se queda solo con la intención transaccional (transfer); este artículo con la informacional (bus/taxi/opciones)." },
      sections: [
        {
          id: "options",
          heading: "Your options at a glance",
          blocks: [
            { type: "table", caption: "Palma Airport → Palma city centre", head: ["Option", "Approx. time", "Approx. cost", "Best for"], rows: [
              ["EMT bus A1", "20–30 min + waiting", "Single fare; check EMT", "Solo travellers with light luggage"],
              ["Taxi", "15–20 min", "€20–22 (meter)", "1–4 people, door to door"],
              ["Private transfer", "15–20 min", "Fixed price per vehicle", "Families, groups, late arrivals, old town addresses"],
            ], note: "Taxi estimate based on the official tariff and 11 km. Times without heavy traffic." },
          ],
        },
        {
          id: "bus",
          heading: "By bus: EMT line A1",
          blocks: [
            { type: "p", text: "Line A1, run by Palma's municipal bus company EMT, connects the airport with the city centre. At the airport it stops on the **ground floor (arrivals)** and on the **second floor (departures)**, so you can use it in both directions." },
            { type: "ul", items: [
              "**Paying:** you can pay by contactless bank card on EMT buses, which avoids needing cash.",
              "**Luggage:** there is space for suitcases, but in summer the bus can be full of people with luggage.",
              "**Timetable and stops:** they change by season. Check the EMT website or app for the current timetable and the stop nearest your hotel.",
              "**Free travel:** only for residents with the intermodal card. Visitors pay the normal fare.",
            ] },
            { type: "p", text: "Line A2 goes the other way, to S'Arenal and Playa de Palma. For every airport line, including the TIB buses to the resorts, see our [Palma Airport bus guide](@blog:palma-airport-bus)." },
          ],
        },
        {
          id: "taxi",
          heading: "By taxi",
          blocks: [
            { type: "p", text: "The taxi rank is outside arrivals on the ground floor. Using the latest official tariff, a trip to the centre costs roughly **€20 on weekdays during the day and €22 at night, at weekends and on holidays**, including the €4.65 airport supplement. Taxis take up to four passengers and luggage is free." },
            { type: "p", text: "The catch is the queue: in summer, especially when several flights land together, you can spend longer at the rank than in the car. See the full fare table in our guide to the [taxi from Palma Airport](@blog:taxi-from-palma-airport)." },
          ],
        },
        {
          id: "transfer",
          heading: "By private transfer",
          blocks: [
            { type: "p", text: "With a pre-booked transfer the driver tracks your flight, waits in arrivals and takes you to the closest point a vehicle can reach. Central Palma has narrow streets and restricted-access areas, so giving your exact address when booking helps us plan the drop-off and tell you where you will be set down." },
            { type: "p", text: "It is especially useful if you arrive late at night, travel with children, or are staying in a rented apartment where you need to meet the owner at a set time. See [Palma Airport to Palma transfers](@destination:palma) or our [hotel and villa transfers](@service:hotelVilla)." },
            { type: "cta", title: "Transfer to central Palma", text: "Fixed price for the vehicle, shown before you enter any personal details.", button: "See my price", href: "@book?from=pmi&to=palma" },
          ],
        },
        {
          id: "which",
          heading: "Which option is best for you?",
          blocks: [
            { type: "ul", items: [
              "**Travelling alone with a backpack or cabin bag:** the A1 bus is the cheapest and works well.",
              "**A couple with two suitcases, daytime arrival:** taxi or transfer; the taxi is quick if the queue is short.",
              "**A family with children:** a transfer with child seats requested in advance, so no one waits at the rank with tired kids.",
              "**A group of five or more:** one vehicle for everyone is simpler than two taxis.",
              "**Late-night or very early flight:** a pre-booked transfer guarantees someone is there, whatever the time.",
              "**Staying in the old town:** a transfer lets us plan the nearest permitted drop-off point.",
            ] },
          ],
        },
        {
          id: "to-airport",
          heading: "The other way: from Palma to the airport",
          blocks: [
            { type: "p", text: "The same three options work in reverse. The A1 bus drops you at the departures level (second floor), which is handy for check-in. A taxi from the centre costs a similar meter fare, without the airport minimum. If your flight is early in the morning, book a transfer the day before: finding a free taxi at 05:00 is not always easy, especially in summer." },
            { type: "p", text: "Allow the time your airline recommends before departure, plus margin for traffic on the Ma-19 at rush hour and for security queues in summer." },
          ],
        },
        {
          id: "next",
          heading: "Once you are in Palma",
          blocks: [
            { type: "ul", items: [
              "The Sóller train leaves from next to Plaça d'Espanya: see our [Sóller train guide](@blog:soller-train).",
              "Arriving for a cruise? Read [Palma cruise port: how to get there](@blog:palma-cruise-port).",
              "Prefer the beach? [Palmanova](@destination:palmanova) and [Magaluf](@destination:magaluf) are 20–25 minutes from the airport.",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "Which bus goes from Palma Airport to the city centre?", a: "EMT line A1. It stops outside arrivals (ground floor) and departures (second floor)." },
        { q: "How much is a taxi from Palma Airport to the old town?", a: "About €20–22 on the meter under the latest official tariff, depending on the time and day." },
        { q: "Can I pay by card on the A1 bus?", a: "Yes. EMT buses accept contactless bank cards." },
        { q: "Is it better to take the bus or a taxi to Palma centre?", a: "The bus is cheaper for one person with light luggage. For two or more people with suitcases, a taxi or transfer is only slightly more per person and much quicker." },
      ],
    },
    es: {
      slug: "aeropuerto-palma-al-centro",
      title: "Cómo ir del aeropuerto de Palma al centro: bus, taxi o traslado",
      description: "Cómo ir del aeropuerto de Palma al centro de la ciudad y al revés: bus A1 de la EMT, precio del taxi, traslado privado y tiempos de trayecto, con consejos.",
      h1: "Cómo ir del aeropuerto de Palma al centro: bus, taxi o traslado",
      excerpt: "Las tres formas de ir del aeropuerto al centro de Palma (y del centro al aeropuerto), con tiempos, coste y para quién es mejor cada una.",
      answer:
        "El centro de Palma está a unos **11 km y 15–20 minutos por carretera** del aeropuerto, por la autopista Ma-19. Hay tres opciones: el **bus A1 de la EMT**, la más barata; el **taxi**, que cuesta unos **20–22 €** por taxímetro; y un **traslado privado**, que te deja en la puerta del alojamiento con precio cerrado. Si viajas solo y con poco equipaje, el bus funciona bien. Con niños, maletas o un vuelo de madrugada, el taxi o un [traslado privado al centro de Palma](@destination:palma) ahorran tiempo, sobre todo en el casco antiguo, donde muchas calles son peatonales. Las mismas opciones sirven para ir del centro al aeropuerto.",
      seo: { primaryKeyword: "como ir del aeropuerto de palma al centro", secondaryKeywords: ["aeropuerto palma al centro", "aeropuerto palma centro", "taxi aeropuerto palma centro", "del aeropuerto de palma al centro", "como llegar al aeropuerto de palma", "transporte aeropuerto palma de mallorca", "ir al aeropuerto de palma"], volume: 60, kd: 1, clusterVolume: 710, excelId: 2, source: "excel", note: "La página de destino se queda con «traslado aeropuerto palma centro» (transaccional); el artículo con «cómo ir/cómo llegar» (informacional)." },
      sections: [
        {
          id: "opciones",
          heading: "Las opciones de un vistazo",
          blocks: [
            { type: "table", caption: "Aeropuerto de Palma → centro de Palma", head: ["Opción", "Tiempo aprox.", "Coste aprox.", "Ideal para"], rows: [
              ["Bus EMT A1", "20–30 min + espera", "Billete sencillo; consulta EMT", "Viajeros solos con poco equipaje"],
              ["Taxi", "15–20 min", "20–22 € (taxímetro)", "1–4 personas, puerta a puerta"],
              ["Traslado privado", "15–20 min", "Precio cerrado por vehículo", "Familias, grupos, llegadas tarde y casco antiguo"],
            ], note: "Taxi estimado con la tarifa oficial y 11 km. Tiempos sin tráfico denso." },
          ],
        },
        {
          id: "bus",
          heading: "En autobús: línea A1 de la EMT",
          blocks: [
            { type: "p", text: "La línea A1 de la EMT, la empresa municipal de autobuses de Palma, une el aeropuerto con el centro. En el aeropuerto para en la **planta 0 (llegadas)** y en la **planta 2 (salidas)**, así que sirve en los dos sentidos." },
            { type: "ul", items: [
              "**Pago:** en los autobuses de la EMT se puede pagar con tarjeta bancaria contactless.",
              "**Equipaje:** hay espacio para maletas, pero en verano el bus puede ir lleno de viajeros con equipaje.",
              "**Horarios y paradas:** cambian según la temporada. Consulta la web o la app de la EMT para el horario vigente y la parada más cercana a tu alojamiento.",
              "**Gratuidad:** solo para residentes con la tarjeta intermodal. Los visitantes pagan la tarifa normal.",
            ] },
            { type: "p", text: "La línea A2 va en sentido contrario, hacia S'Arenal y la Playa de Palma. Todas las líneas, incluidas las del TIB a las zonas turísticas, en la guía del [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
          ],
        },
        {
          id: "taxi",
          heading: "En taxi",
          blocks: [
            { type: "p", text: "La parada está a la salida de llegadas, en la planta 0. Con la última tarifa oficial, ir al centro cuesta unos **20 € en laborable de día y unos 22 € en noches, fines de semana y festivos**, con el suplemento de aeropuerto de 4,65 € incluido. Llevan hasta cuatro pasajeros y el equipaje no se cobra." },
            { type: "p", text: "El inconveniente es la cola: en verano, cuando aterrizan varios vuelos a la vez, puede durar más que el trayecto. Tabla completa en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport)." },
          ],
        },
        {
          id: "traslado",
          heading: "En traslado privado",
          blocks: [
            { type: "p", text: "Con un traslado reservado, el conductor sigue tu vuelo, te espera en llegadas y te deja en el punto más cercano al que puede acceder un vehículo. El centro de Palma tiene calles estrechas y zonas de acceso restringido, así que indicar la dirección exacta al reservar nos permite planificar la llegada y decirte dónde te dejaremos." },
            { type: "p", text: "Es especialmente útil si llegas de noche, viajas con niños o tienes que encontrarte con el propietario del apartamento a una hora concreta. Mira el [traslado del aeropuerto al centro de Palma](@destination:palma) o los [traslados a hoteles y villas](@service:hotelVilla)." },
            { type: "cta", title: "Traslado al centro de Palma", text: "Precio cerrado por vehículo, visible antes de dar datos personales.", button: "Consultar precio", href: "@book?from=pmi&to=palma" },
          ],
        },
        {
          id: "cual",
          heading: "¿Qué opción te conviene?",
          blocks: [
            { type: "ul", items: [
              "**Viajas solo con mochila o equipaje de mano:** el bus A1 es lo más barato y funciona bien.",
              "**Pareja con dos maletas y llegada de día:** taxi o traslado; el taxi es rápido si no hay cola.",
              "**Familia con niños:** traslado con sillas infantiles reservadas, para no esperar en la parada con niños cansados.",
              "**Grupo de cinco o más:** un solo vehículo es más sencillo que dos taxis.",
              "**Vuelo de madrugada o muy tarde:** un traslado reservado garantiza que alguien estará allí, sea la hora que sea.",
              "**Alojamiento en el casco antiguo:** con traslado planificamos el punto de llegada permitido más cercano.",
            ] },
          ],
        },
        {
          id: "al-aeropuerto",
          heading: "Cómo llegar al aeropuerto de Palma desde el centro",
          blocks: [
            { type: "p", text: "Las mismas tres opciones sirven a la inversa. El bus A1 te deja en la planta de salidas (planta 2), justo en la zona de facturación. El taxi desde el centro cuesta un importe similar por taxímetro, sin la carrera mínima del aeropuerto. Si tu vuelo sale a primera hora, reserva el traslado el día anterior: encontrar taxi libre a las 05:00 no siempre es fácil, y menos en verano." },
            { type: "p", text: "Calcula el tiempo que recomienda tu aerolínea antes de la salida y añade margen por el tráfico de la Ma-19 en hora punta y por las colas del control de seguridad en verano." },
            { type: "p", text: "Si vienes desde otra zona de la isla, consulta los tiempos de trayecto en la [guía del aeropuerto de Palma](@blog:palma-airport-guide)." },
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
        { q: "¿Se puede pagar con tarjeta en el bus A1?", a: "Sí. Los autobuses de la EMT aceptan tarjeta bancaria contactless." },
        { q: "¿Cómo llego al aeropuerto de Palma desde el centro?", a: "En el bus A1, que para en la planta de salidas, en taxi o con un traslado reservado. Para vuelos a primera hora, reserva con antelación." },
      ],
    },
  },
};
