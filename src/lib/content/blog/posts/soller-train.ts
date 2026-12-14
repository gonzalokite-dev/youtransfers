import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const sollerTrain: BlogPost = {
  id: "soller-train",
  cluster: "getting-around",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
  services: ["private", "group", "minibus"],
  routes: ["soller", "port-de-soller", "palma"],
  related: ["where-to-stay-in-mallorca", "uber-mallorca", "palma-airport-to-palma-city-centre"],
  booking: { from: "pmi", to: "soller" },
  sources: [SRC.soller, SRC.sollerFaq],
  locales: {
    en: {
      slug: "soller-train",
      title: "Sóller Train 2026: Prices, Timetable and Tips from Palma",
      description: "The Sóller train from Palma: 2026 ticket prices, journey time, the tram to Port de Sóller, winter closure dates and tips for families and groups.",
      h1: "Sóller train: prices, timetable and how to get from Palma to Sóller",
      excerpt: "Ticket prices, journey time, the tram to the port, the classic train–tram–boat day trip, the 2026–27 winter closure and how to get to Sóller without the train.",
      answer:
        "The historic **Sóller train** runs between Palma (next to Plaça d'Espanya) and Sóller, crossing the Serra de Tramuntana in **about one hour**. A one-way ticket Palma–Sóller costs **€23** and a return **€30**; the combined **train + tram return to Port de Sóller costs €40**. This winter the train is **closed from 23 November 2026 to 1 February 2027**. In high season, buy online in advance and arrive 30 minutes before departure. It is a scenic day out rather than the fastest route: by road, Sóller is about 35 minutes from the airport through the tunnel, so if you are staying there, a [private transfer to Sóller](@destination:soller) is the practical way to arrive with luggage.",
      seo: { primaryKeyword: "soller train", secondaryKeywords: ["palma to soller train", "soller train prices", "soller train timetable", "soller train tickets", "soller tram"], volume: 1300, kd: 28, clusterVolume: null, excelId: 23, source: "excel" },
      sections: [
        {
          id: "what",
          heading: "What is the Sóller train?",
          blocks: [
            { type: "p", text: "The Ferrocarril de Sóller is a narrow-gauge railway with vintage wooden carriages that links Palma with the town of Sóller, on the other side of the Tramuntana mountains. The journey of about an hour climbs through the mountains via tunnels and viewpoints, with a stop at Bunyola, before dropping into the Sóller valley, known for its orange and lemon groves." },
            { type: "p", text: "From Sóller station, a vintage tram continues down to **Port de Sóller**, on the sea. Train and tram together make one of Mallorca's classic day trips." },
          ],
        },
        {
          id: "prices",
          heading: "Sóller train ticket prices",
          blocks: [
            { type: "table", caption: "Ferrocarril de Sóller fares", head: ["Journey", "One way", "Return"], rows: [
              ["Palma – Sóller", "€23", "€30"],
              ["Palma – Bunyola", "€11", "€19"],
              ["Bunyola – Sóller", "€11", "€19"],
              ["Tram Sóller – Port de Sóller", "€10", "—"],
              ["Train + tram Palma – Port de Sóller – Palma", "—", "€40"],
            ], note: "Prices published by Ferrocarril de Sóller, checked 14 December 2026." },
            { type: "p", text: "For a family of four doing the full train + tram return, that is €160. For groups, it is worth comparing with a [minibus](@service:minibus) that takes you to Sóller and the port and brings you back at the time you choose." },
          ],
        },
        {
          id: "timetable",
          heading: "Timetable and the 2026–27 winter closure",
          blocks: [
            { type: "p", text: "The journey takes about an hour. The timetable changes by season and is published on the official website; in high season there are several departures a day, and the morning trains are the busiest." },
            { type: "callout", tone: "warning", title: "Winter closure", text: "According to Ferrocarril de Sóller, the train does not run from 23 November 2026 to 1 February 2027. The tram is replaced by a bus from 23 November to 22 December 2026." },
          ],
        },
        {
          id: "tickets",
          heading: "How to buy tickets and practical rules",
          blocks: [
            { type: "ul", items: [
              "**Online:** buy on the official website; you receive a boarding card by email.",
              "**At the station:** ticket offices in Palma, Bunyola and Sóller. Other ticket types are sold on the day.",
              "**Arrive 30 minutes before departure**, as the company recommends.",
              "**No refunds** once issued. Date or time changes are allowed until 09:00 on the day of travel (not for the train part of the train + tram pack).",
              "**Not allowed:** bicycles and electric scooters. Animals only in an approved carrier, except guide dogs.",
            ] },
          ],
        },
        {
          id: "day-trip",
          heading: "The classic day trip: train, tram and boat",
          blocks: [
            { type: "p", text: "Many visitors combine the three: **train** from Palma to Sóller, **tram** down to Port de Sóller and, in season, a **boat trip** along the Tramuntana coast, for example to Sa Calobra. The boats are run by private companies with their own seasonal timetables and prices, so check them separately." },
            { type: "ol", items: [
              "Morning train from Palma to Sóller (about 1 hour).",
              "Walk around Sóller's main square and the church, then take the tram to the port.",
              "Lunch in Port de Sóller and, if you like, a boat trip.",
              "Tram back to Sóller and afternoon train to Palma, or road transport back to your hotel.",
            ] },
            { type: "p", text: "Staying outside Palma? Getting to the station in the morning and back from it in the evening is often the hardest part. A [private transfer](@service:private) can drop you at the Palma station and collect you in Sóller or Port de Sóller, or a [group transfer](@service:group) can do the whole day by road." },
          ],
        },
        {
          id: "by-road",
          heading: "How to get from Palma to Sóller without the train",
          blocks: [
            { type: "p", text: "By road, Sóller is reached through the tunnel under the Coll de Sóller. From the airport it takes about 35 minutes to [Sóller](@destination:soller) and 40 minutes to [Port de Sóller](@destination:port-de-soller). There is also a TIB bus between Palma and Sóller; check its timetable." },
            { type: "p", text: "During the train's winter closure, road transport is the only way. If you are staying in Sóller with luggage, a transfer from the airport is far simpler than the train, which leaves from central Palma. See [Palma Airport to Palma city centre](@blog:palma-airport-to-palma-city-centre) if you plan to combine the airport and the train." },
            { type: "cta", title: "Staying in Sóller?", text: "Book your transfer from Palma Airport to Sóller with a fixed price per vehicle.", button: "See my price", href: "@book?from=pmi&to=soller" },
          ],
        },
        {
          id: "worth-it",
          heading: "Is the Sóller train worth it?",
          blocks: [
            { type: "p", text: "Yes, if you see it as an experience: the vintage carriages and mountain scenery are the attraction. It is less convenient as pure transport: it costs more than the bus, the timetable is limited and it closes in winter. With small children, the hour-long ride plus the tram is usually fine; with a large group, compare the total cost with a private vehicle." },
            { type: "p", text: "Thinking of staying in the mountains? Read [where to stay in Mallorca](@blog:where-to-stay-in-mallorca)." },
          ],
        },
      ],
      faqs: [
        { q: "How much is the Sóller train?", a: "€23 one way and €30 return between Palma and Sóller. The train and tram return to Port de Sóller costs €40." },
        { q: "How long is the Sóller train journey?", a: "About one hour between Palma and Sóller." },
        { q: "Where does the Sóller train leave from in Palma?", a: "From its own station next to Plaça d'Espanya, in central Palma." },
        { q: "Does the Sóller train run in winter?", a: "Not this winter: it is closed from 23 November 2026 to 1 February 2027, according to the operator." },
        { q: "Can I take a bike on the Sóller train?", a: "No. Bicycles and electric scooters are not allowed." },
      ],
    },
    es: {
      slug: "tren-de-soller",
      title: "Tren de Sóller 2026: horarios, precios y cómo ir desde Palma",
      description: "Tren de Sóller desde Palma: precios 2026, duración del trayecto, tranvía al Port de Sóller, excursión con barco, cierre de invierno y cómo ir sin tren.",
      h1: "Tren de Sóller: horarios, precios y cómo ir de Palma a Sóller",
      excerpt: "Precios, duración, el tranvía al puerto, la excursión clásica tren–tranvía–barco, el cierre de invierno 2026–27 y cómo ir a Sóller sin tren.",
      answer:
        "El histórico **tren de Sóller** une Palma (junto a la plaza de España) con Sóller atravesando la Serra de Tramuntana en **una hora aproximadamente**. El billete Palma–Sóller cuesta **23 € ida** y **30 € ida y vuelta**; el combinado **tren + tranvía ida y vuelta al Port de Sóller, 40 €**. Este invierno el tren está **cerrado del 23 de noviembre de 2026 al 1 de febrero de 2027**. En temporada alta, compra online con antelación y llega 30 minutos antes. Es más una experiencia que la forma más rápida de llegar: por carretera, Sóller está a unos 35 minutos del aeropuerto por el túnel, así que si te alojas allí, un [traslado privado a Sóller](@destination:soller) es lo práctico para llegar con equipaje.",
      seo: { primaryKeyword: "tren de soller", secondaryKeywords: ["tren soller", "tren de soller precio", "tren de soller horarios", "tren palma soller", "tranvia de soller", "excursion soller tren tranvia barco", "como ir de palma a soller"], volume: 2200, kd: 0, clusterVolume: 5020, excelId: 12, source: "excel" },
      sections: [
        {
          id: "que-es",
          heading: "Qué es el tren de Sóller",
          blocks: [
            { type: "p", text: "El Ferrocarril de Sóller es una línea de vía estrecha con vagones de madera de época que une Palma con Sóller, al otro lado de la Serra de Tramuntana. El trayecto, de una hora aproximadamente, sube por la montaña entre túneles y miradores, con parada en Bunyola, y baja al valle de Sóller, famoso por sus naranjos y limoneros." },
            { type: "p", text: "Desde la estación de Sóller, un tranvía de época baja hasta el **Port de Sóller**, junto al mar. Tren y tranvía juntos forman una de las excursiones clásicas de Mallorca." },
          ],
        },
        {
          id: "precios",
          heading: "Precios del tren de Sóller",
          blocks: [
            { type: "table", caption: "Tarifas del Ferrocarril de Sóller", head: ["Trayecto", "Ida", "Ida y vuelta"], rows: [
              ["Palma – Sóller", "23 €", "30 €"],
              ["Palma – Bunyola", "11 €", "19 €"],
              ["Bunyola – Sóller", "11 €", "19 €"],
              ["Tranvía Sóller – Port de Sóller", "10 €", "—"],
              ["Tren + tranvía Palma – Port de Sóller – Palma", "—", "40 €"],
            ], note: "Precios publicados por el Ferrocarril de Sóller, consultados el 14 de diciembre de 2026." },
            { type: "p", text: "Para una familia de cuatro con el combinado tren + tranvía ida y vuelta son 160 €. Para grupos, conviene compararlo con un [minibús](@service:minibus) que os lleve a Sóller y al puerto y os recoja a la hora que elijáis." },
          ],
        },
        {
          id: "horarios",
          heading: "Horarios y cierre de invierno 2026–27",
          blocks: [
            { type: "p", text: "El trayecto dura una hora aproximadamente. Los horarios cambian según la temporada y se publican en la web oficial; en temporada alta hay varias salidas al día y los trenes de la mañana son los más llenos." },
            { type: "callout", tone: "warning", title: "Cierre de invierno", text: "Según el Ferrocarril de Sóller, el tren no circula del 23 de noviembre de 2026 al 1 de febrero de 2027. El tranvía se sustituye por autobús del 23 de noviembre al 22 de diciembre de 2026." },
          ],
        },
        {
          id: "billetes",
          heading: "Cómo comprar billetes y normas",
          blocks: [
            { type: "ul", items: [
              "**Online:** en la web oficial; recibes la tarjeta de embarque por email.",
              "**En la estación:** taquillas en Palma, Bunyola y Sóller. Otros billetes se venden el mismo día.",
              "**Llega 30 minutos antes de la salida**, como recomienda la compañía.",
              "**Sin devoluciones** una vez emitido. Se puede cambiar fecha u hora hasta las 09:00 del día del viaje (no en el tren del pack tren + tranvía).",
              "**No se admiten** bicicletas ni patinetes eléctricos. Animales solo en transportín homologado, salvo perros guía.",
            ] },
          ],
        },
        {
          id: "excursion",
          heading: "La excursión clásica: tren, tranvía y barco",
          blocks: [
            { type: "p", text: "Muchos visitantes combinan las tres cosas: **tren** de Palma a Sóller, **tranvía** hasta el Port de Sóller y, en temporada, una **excursión en barco** por la costa de la Tramuntana, por ejemplo hasta Sa Calobra. Los barcos los operan empresas privadas con sus propios horarios y precios de temporada, así que consúltalos aparte." },
            { type: "ol", items: [
              "Tren de la mañana de Palma a Sóller (una hora aproximadamente).",
              "Paseo por la plaza y la iglesia de Sóller y tranvía hasta el puerto.",
              "Comida en el Port de Sóller y, si quieres, salida en barco.",
              "Tranvía de vuelta a Sóller y tren de la tarde a Palma, o regreso por carretera al hotel.",
            ] },
            { type: "p", text: "¿Te alojas fuera de Palma? Llegar a la estación por la mañana y volver de ella por la tarde suele ser lo más complicado. Un [transfer privado](@service:private) puede dejarte en la estación de Palma y recogerte en Sóller o en el puerto, o un [traslado para grupos](@service:group) puede hacer toda la excursión por carretera." },
          ],
        },
        {
          id: "sin-tren",
          heading: "Cómo ir de Palma a Sóller sin tren",
          blocks: [
            { type: "p", text: "Por carretera se llega a Sóller por el túnel bajo el Coll de Sóller. Desde el aeropuerto son unos 35 minutos hasta [Sóller](@destination:soller) y 40 hasta el [Port de Sóller](@destination:port-de-soller). También hay autobús del TIB entre Palma y Sóller; consulta su horario." },
            { type: "p", text: "Durante el cierre de invierno del tren, la carretera es la única opción. Si te alojas en Sóller con equipaje, un traslado desde el aeropuerto es mucho más sencillo que el tren, que sale del centro de Palma. Si quieres combinar aeropuerto y tren, mira [cómo ir del aeropuerto de Palma al centro](@blog:palma-airport-to-palma-city-centre)." },
            { type: "cta", title: "¿Te alojas en Sóller?", text: "Reserva el traslado del aeropuerto de Palma a Sóller con precio cerrado por vehículo.", button: "Consultar precio", href: "@book?from=pmi&to=soller" },
          ],
        },
        {
          id: "merece-la-pena",
          heading: "¿Merece la pena el tren de Sóller?",
          blocks: [
            { type: "p", text: "Sí, si lo tomas como una experiencia: los vagones de época y el paisaje de montaña son el atractivo. Como transporte es menos práctico: cuesta más que el autobús, tiene pocos horarios y cierra en invierno. Con niños pequeños, la hora de trayecto más el tranvía suele ir bien; con un grupo grande, compara el coste total con un vehículo privado." },
            { type: "p", text: "¿Te planteas alojarte en la montaña? Lee [dónde alojarse en Mallorca](@blog:where-to-stay-in-mallorca)." },
          ],
        },
      ],
      faqs: [
        { q: "¿Cuánto cuesta el tren de Sóller?", a: "23 € ida y 30 € ida y vuelta entre Palma y Sóller. El combinado tren + tranvía ida y vuelta al Port de Sóller cuesta 40 €." },
        { q: "¿Cuánto dura el trayecto en el tren de Sóller?", a: "Una hora aproximadamente entre Palma y Sóller." },
        { q: "¿De dónde sale el tren de Sóller en Palma?", a: "De su propia estación junto a la plaza de España, en el centro de Palma." },
        { q: "¿Funciona el tren de Sóller en invierno?", a: "Este invierno no: está cerrado del 23 de noviembre de 2026 al 1 de febrero de 2027, según la compañía." },
        { q: "¿Se puede llevar bicicleta en el tren de Sóller?", a: "No. No se admiten bicicletas ni patinetes eléctricos." },
      ],
    },
  },
};
