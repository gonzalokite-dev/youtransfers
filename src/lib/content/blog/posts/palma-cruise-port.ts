import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const palmaCruisePort: BlogPost = {
  id: "palma-cruise-port",
  cluster: "ports",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
  services: ["private", "group", "minibus", "airport"],
  routes: ["palma", "alcudia", "magaluf", "palmanova"],
  related: ["palma-airport-guide", "taxi-from-palma-airport", "palma-airport-to-palma-city-centre"],
  booking: { from: "palma-port", to: "pmi" },
  sources: [SRC.port, SRC.taxiTariff, SRC.aenaHome],
  locales: {
    en: {
      slug: "palma-cruise-port",
      title: "Palma Cruise Port: Terminals and Getting to the Airport",
      description: "Palma cruise port explained: where ships dock, how to get between the cruise terminal, the airport, the city centre and your hotel, and tips for groups.",
      h1: "Palma cruise port: terminals and how to get there",
      excerpt: "Where cruise ships dock in Palma, how to get between the port, the airport, the city and your hotel, and how to plan embarkation and disembarkation days.",
      answer:
        "Cruise ships in Palma dock on the **western side of the port**: along the **Poniente (Ponent) quays**, closer to the city, or at the **Dique del Oeste** (western breakwater), further out. Your cruise line confirms the berth. The port is about **12 km and 15–20 minutes by road from Palma Airport**; a taxi costs around €22–24 including the €4.65 port or airport supplement. On turnaround days thousands of passengers leave the ships within a few hours, so taxi queues build up fast. For families and groups with luggage, a [private transfer between the port and the airport](@service:airport) with a fixed price per vehicle is the stress-free option.",
      seo: { primaryKeyword: "palma cruise port", secondaryKeywords: ["palma cruise terminal", "palma cruise port to airport", "palma cruise port to city centre", "mallorca cruise port"], volume: 150, kd: 0, clusterVolume: null, excelId: 24, source: "excel" },
      sections: [
        {
          id: "where",
          heading: "Where cruise ships dock in Palma",
          blocks: [
            { type: "p", text: "The Port of Palma, run by the Balearic Ports Authority, is divided into four areas: the commercial docks, the Poniente quays, the marinas and the Dique del Oeste. Cruise ships use the western side of the bay; smaller ships usually berth closer to the city, while the largest ships often use the Dique del Oeste, further from the centre." },
            { type: "callout", tone: "info", text: "The exact terminal depends on your ship and the day. Check your cruise documents or the cruise line app before booking onward transport, and give the berth or ship name when you book a transfer." },
          ],
        },
        {
          id: "airport",
          heading: "Palma cruise port to the airport",
          blocks: [
            { type: "table", caption: "Port ↔ airport options", head: ["Option", "Approx. time", "Notes"], rows: [
              ["Private transfer", "15–20 min", "Fixed price per vehicle, driver at the agreed meeting point"],
              ["Taxi", "15–20 min", "Meter fare plus the €4.65 port or airport supplement; around €22–24 by our estimate"],
              ["Public bus", "Longer, with a change", "Not practical with cruise luggage"],
            ], note: "Taxi estimate based on the latest official tariff and about 12 km. Times without heavy traffic." },
            { type: "p", text: "See our [Palma Airport guide](@blog:palma-airport-guide) for what to expect at the terminal, and our [taxi fares from Palma Airport](@blog:taxi-from-palma-airport) for how the meter works." },
            { type: "cta", title: "Port to airport, fixed price", text: "One vehicle for your whole party and all your luggage.", button: "Get my transfer price", href: "@book?from=palma-port&to=pmi" },
          ],
        },
        {
          id: "turnaround",
          heading: "Planning embarkation and disembarkation days",
          blocks: [
            { type: "h3", text: "Embarkation (airport → ship)" },
            { type: "ul", items: [
              "Check the boarding window in your cruise documents; arriving before it opens usually means waiting outside.",
              "If you land the same day, leave a generous margin for flight delays, baggage reclaim and, from the UK, passport control.",
              "Give your flight number and ship name when booking a transfer, so the driver tracks your flight and takes you to the right terminal.",
            ] },
            { type: "h3", text: "Disembarkation (ship → airport)" },
            { type: "ul", items: [
              "Disembarkation happens in groups during the morning; your cruise line gives you a time.",
              "Avoid booking a very early flight: leave time for disembarking, collecting luggage, the drive and airport check-in.",
              "Agree a meeting point with your transfer in advance, as the area around the ships is busy on turnaround days.",
            ] },
          ],
        },
        {
          id: "city",
          heading: "Palma cruise port to the city centre",
          blocks: [
            { type: "p", text: "From the Poniente quays you can walk along the seafront promenade towards the cathedral, though it is a long walk. From the Dique del Oeste the distance is greater, so most passengers use a shuttle, a taxi or pre-booked transport. Check whether your cruise line runs a shuttle." },
            { type: "p", text: "A taxi between the port and the centre is a short meter fare plus the €4.65 port supplement; we estimate around €12–15 for a 3–5 km trip under the official tariff. If you are spending a few days in Palma before or after the cruise, see our [transfers to Palma](@destination:palma) and [where to stay in Palma](@blog:where-to-stay-in-mallorca)." },
          ],
        },
        {
          id: "groups",
          heading: "Groups and pre- or post-cruise stays",
          blocks: [
            { type: "ul", items: [
              "Families and groups: one [minibus](@service:minibus) for everyone, booked with your ship's arrival time.",
              "Staying at a resort before boarding? We cover routes such as [Palmanova](@destination:palmanova), [Magaluf](@destination:magaluf) and [Alcúdia](@destination:alcudia).",
              "Group events or incentive trips: see our [group transfers](@service:group).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "How far is Palma cruise port from the airport?", a: "About 12 km by road, around 15–20 minutes without heavy traffic." },
        { q: "Can I walk from the cruise port to Palma cathedral?", a: "From the Poniente quays it is a long walk along the seafront. From the Dique del Oeste it is further, so most passengers use a shuttle or taxi." },
        { q: "Is there a taxi supplement from Palma port?", a: "Yes. The official tariff includes a €4.65 airport or port supplement, applied once per trip." },
        { q: "How early should I book a flight after a cruise ends in Palma?", a: "Leave time for disembarkation, the 15–20 minute drive and airport check-in. Avoid early-morning flights on disembarkation day." },
      ],
    },
    es: {
      slug: "puerto-de-palma-cruceros",
      title: "Puerto de Palma y terminal de cruceros: cómo llegar y moverse",
      description: "Puerto de Palma para cruceros y ferris: dónde atracan los barcos, cómo ir al aeropuerto, al centro o al hotel, precio del taxi y consejos para grupos.",
      h1: "Puerto de Palma y terminal de cruceros: cómo llegar y moverse",
      excerpt: "Dónde atracan cruceros y ferris en Palma, cómo moverse entre el puerto, el aeropuerto, el centro y el hotel, y cómo organizar el día de embarque y desembarque.",
      answer:
        "Los cruceros en Palma atracan en la **zona oeste del puerto**: en los **muelles de Poniente**, más cerca de la ciudad, o en el **Dique del Oeste**, más alejado. Tu naviera confirma el muelle. El puerto está a unos **12 km y 15–20 minutos por carretera del aeropuerto**; el taxi cuesta unos 22–24 € con el suplemento de puerto o aeropuerto de 4,65 €. Los días de cambio de pasaje desembarcan miles de personas en pocas horas y se forman colas de taxis. Para familias y grupos con equipaje, un [traslado privado entre el puerto y el aeropuerto](@service:airport) con precio cerrado por vehículo es la opción sin estrés.",
      seo: { primaryKeyword: "puerto de palma", secondaryKeywords: ["puerto de palma de mallorca", "terminal de cruceros palma", "puerto de palma cruceros", "cruceros palma de mallorca", "puerto de palma como llegar", "precio taxi puerto palma centro"], volume: 300, kd: 2, clusterVolume: 1500, excelId: 17, source: "excel" },
      sections: [
        {
          id: "donde",
          heading: "Dónde atracan los cruceros en Palma",
          blocks: [
            { type: "p", text: "El puerto de Palma, gestionado por la Autoridad Portuaria de Baleares, se divide en cuatro zonas: los muelles comerciales, los muelles de Poniente, las dársenas deportivas y el Dique del Oeste. Los cruceros usan la parte oeste de la bahía; los barcos más pequeños suelen atracar más cerca de la ciudad y los más grandes, a menudo en el Dique del Oeste, más alejado del centro." },
            { type: "callout", tone: "info", text: "La terminal exacta depende del barco y del día. Consulta la documentación o la app de tu naviera antes de reservar el transporte e indica el muelle o el nombre del barco al reservar un traslado." },
          ],
        },
        {
          id: "ferris",
          heading: "Ferris en el puerto de Palma",
          blocks: [
            { type: "p", text: "Los ferris de línea, a la Península y a las otras islas, operan en la zona de muelles comerciales del puerto, distinta de la de los cruceros. La terminal concreta depende de la naviera y del trayecto: compruébala en tu billete." },
            { type: "p", text: "Si llegas en ferry con equipaje y no traes coche, un traslado reservado te recoge en la terminal y te lleva directo al alojamiento, en cualquier zona de la isla." },
          ],
        },
        {
          id: "aeropuerto",
          heading: "Del puerto de Palma al aeropuerto",
          blocks: [
            { type: "table", caption: "Opciones puerto ↔ aeropuerto", head: ["Opción", "Tiempo aprox.", "Notas"], rows: [
              ["Traslado privado", "15–20 min", "Precio cerrado por vehículo, conductor en el punto acordado"],
              ["Taxi", "15–20 min", "Taxímetro más suplemento de puerto o aeropuerto de 4,65 €; unos 22–24 € según nuestra estimación"],
              ["Autobús", "Más largo, con transbordo", "Poco práctico con equipaje de crucero"],
            ], note: "Taxi estimado con la última tarifa oficial y unos 12 km. Tiempos sin tráfico denso." },
            { type: "p", text: "Más información sobre la terminal en la [guía del aeropuerto de Palma](@blog:palma-airport-guide) y sobre cómo funciona el taxímetro en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport)." },
            { type: "cta", title: "Del puerto al aeropuerto, precio cerrado", text: "Un solo vehículo para todo el grupo y el equipaje.", button: "Consultar precio", href: "@book?from=palma-port&to=pmi" },
          ],
        },
        {
          id: "embarque",
          heading: "Cómo organizar el día de embarque y desembarque",
          blocks: [
            { type: "h3", text: "Embarque (aeropuerto → barco)" },
            { type: "ul", items: [
              "Consulta la franja de embarque en la documentación de la naviera; llegar antes suele significar esperar fuera.",
              "Si aterrizas el mismo día, deja margen para retrasos, recogida de equipaje y, si vienes del Reino Unido, control de pasaportes.",
              "Indica número de vuelo y nombre del barco al reservar el traslado, para que el conductor siga el vuelo y te lleve a la terminal correcta.",
            ] },
            { type: "h3", text: "Desembarque (barco → aeropuerto)" },
            { type: "ul", items: [
              "El desembarque se hace por grupos durante la mañana; la naviera te asigna una hora.",
              "Evita vuelos muy tempranos: cuenta el desembarque, la recogida de maletas, el trayecto y la facturación.",
              "Acuerda el punto de encuentro con antelación: los días de cambio de pasaje la zona de los barcos está muy concurrida.",
            ] },
          ],
        },
        {
          id: "centro",
          heading: "Del puerto al centro de Palma: andando, lanzadera o taxi",
          blocks: [
            { type: "p", text: "Desde los muelles de Poniente se puede ir caminando por el paseo marítimo hacia la catedral, aunque es un paseo largo. Desde el Dique del Oeste la distancia es mayor, así que la mayoría usa lanzadera, taxi o transporte reservado. Consulta si tu naviera ofrece lanzadera." },
            { type: "p", text: "El taxi entre el puerto y el centro es una carrera corta por taxímetro más el suplemento de puerto de 4,65 €: según nuestra estimación con la tarifa oficial, unos 12–15 € para 3–5 km. Si pasas unos días en Palma antes o después del crucero, mira nuestros [traslados al centro de Palma](@destination:palma) y [dónde alojarse en Palma](@blog:where-to-stay-in-mallorca)." },
          ],
        },
        {
          id: "grupos",
          heading: "Grupos y estancias antes o después del crucero",
          blocks: [
            { type: "ul", items: [
              "Familias y grupos: un [minibús](@service:minibus) para todos, reservado con la hora de llegada del barco.",
              "¿Te alojas en otra zona antes de embarcar? Cubrimos rutas como [Palmanova](@destination:palmanova), [Magaluf](@destination:magaluf) y [Alcúdia](@destination:alcudia).",
              "Eventos e incentivos de grupo: mira nuestros [traslados para grupos](@service:group).",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "¿A qué distancia está el puerto de Palma del aeropuerto?", a: "A unos 12 km por carretera, unos 15–20 minutos sin tráfico denso." },
        { q: "¿Cuánto cuesta un taxi del puerto de Palma al centro?", a: "Según nuestra estimación con la tarifa oficial, unos 12–15 € para 3–5 km, suplemento de puerto de 4,65 € incluido." },
        { q: "¿Se puede ir andando del puerto de cruceros a la catedral?", a: "Desde los muelles de Poniente es un paseo largo por el paseo marítimo. Desde el Dique del Oeste es más lejos, así que la mayoría usa lanzadera o taxi." },
        { q: "¿El taxi cobra suplemento desde el puerto?", a: "Sí. La tarifa oficial incluye un suplemento de aeropuerto o puerto de 4,65 €, que se aplica una vez por servicio." },
      ],
    },
  },
};
