import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const sollerTrain: BlogPost = {
  id: "soller-train",
  cluster: "getting-around",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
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
      excerpt: "Ticket prices, journey time, the tram to the port, the 2026–27 winter closure and tips for planning a day in Sóller.",
      answer:
        "The historic **Sóller train** runs between Palma (next to Plaça d'Espanya) and Sóller through the Serra de Tramuntana in **about one hour**. A one-way ticket Palma–Sóller costs **€23** and a return **€30**; the combined **train + tram return to Port de Sóller costs €40**. The train is **closed from 23 November 2026 to 1 February 2027**. Buy online in advance in high season. If you are staying in Sóller, a [private transfer from the airport to Sóller](@destination:soller) takes about 35 minutes.",
      seo: { primaryKeyword: "soller train", secondaryKeywords: ["soller train prices", "soller train timetable", "palma to soller train", "soller train tickets", "soller tram"], volume: null, kd: null, clusterVolume: null, excelId: 23, source: "excel" },
      sections: [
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
          ],
        },
        {
          id: "timetable",
          heading: "Timetable and the 2026–27 winter closure",
          blocks: [
            { type: "p", text: "The journey takes about an hour. The timetable changes by season and is published on the official website." },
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
          id: "plan",
          heading: "Planning your day trip",
          blocks: [
            { type: "p", text: "The Palma station is a short walk from Plaça d'Espanya. If you arrive by plane the same day, see [how to get from Palma Airport to the city centre](@blog:palma-airport-to-palma-city-centre)." },
            { type: "p", text: "A popular plan is the train one way and the tram down to the port. For groups, families with small children or anyone who prefers a flexible schedule, a [private transfer](@service:private) or a [minibus for groups](@service:minibus) can take you to [Sóller](@destination:soller) or [Port de Sóller](@destination:port-de-soller) and back at the times you choose." },
            { type: "cta", title: "Staying in Sóller?", text: "Book your transfer from Palma Airport to Sóller with a fixed price per vehicle.", button: "See my price", href: "@book?from=pmi&to=soller" },
          ],
        },
      ],
      faqs: [
        { q: "How much is the Sóller train?", a: "€23 one way and €30 return between Palma and Sóller. The train and tram return to Port de Sóller costs €40." },
        { q: "How long is the Sóller train journey?", a: "About one hour between Palma and Sóller." },
        { q: "Does the Sóller train run in winter?", a: "Not this winter: it is closed from 23 November 2026 to 1 February 2027, according to the operator." },
        { q: "Can I take a bike on the Sóller train?", a: "No. Bicycles and electric scooters are not allowed." },
      ],
    },
    es: {
      slug: "tren-de-soller",
      title: "Tren de Sóller 2026: horarios, precios y cómo ir desde Palma",
      description: "Tren de Sóller desde Palma: precios 2026, duración del trayecto, tranvía al Port de Sóller, cierre de invierno y consejos para familias y grupos.",
      h1: "Tren de Sóller: horarios, precios y cómo ir de Palma a Sóller",
      excerpt: "Precios, duración, el tranvía al puerto, el cierre de invierno 2026–27 y consejos para organizar el día en Sóller.",
      answer:
        "El histórico **tren de Sóller** une Palma (junto a la plaza de España) con Sóller atravesando la Serra de Tramuntana en **una hora aproximadamente**. El billete Palma–Sóller cuesta **23 € ida** y **30 € ida y vuelta**; el combinado **tren + tranvía ida y vuelta al Port de Sóller, 40 €**. El tren está **cerrado del 23 de noviembre de 2026 al 1 de febrero de 2027**. En temporada alta, compra online con antelación. Si te alojas en Sóller, un [traslado del aeropuerto a Sóller](@destination:soller) tarda unos 35 minutos.",
      seo: { primaryKeyword: "tren de soller", secondaryKeywords: ["tren de soller horarios", "tren de soller precio", "tren palma soller", "tranvia de soller"], volume: 2200, kd: 0, clusterVolume: 5020, excelId: 12, source: "excel" },
      sections: [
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
          ],
        },
        {
          id: "horarios",
          heading: "Horarios y cierre de invierno 2026–27",
          blocks: [
            { type: "p", text: "El trayecto dura una hora aproximadamente. Los horarios cambian según la temporada y se publican en la web oficial." },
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
          id: "plan",
          heading: "Cómo organizar la excursión",
          blocks: [
            { type: "p", text: "La estación de Palma está a pocos pasos de la plaza de España. Si llegas en avión ese mismo día, mira [cómo ir del aeropuerto de Palma al centro](@blog:palma-airport-to-palma-city-centre)." },
            { type: "p", text: "Un plan habitual es ir en tren y bajar en tranvía al puerto. Para grupos, familias con niños pequeños o si prefieres horarios flexibles, un [transfer privado](@service:private) o un [minibús para grupos](@service:minibus) te lleva a [Sóller](@destination:soller) o al [Port de Sóller](@destination:port-de-soller) y te recoge a la hora que elijas." },
            { type: "cta", title: "¿Te alojas en Sóller?", text: "Reserva el traslado del aeropuerto de Palma a Sóller con precio cerrado por vehículo.", button: "Consultar precio", href: "@book?from=pmi&to=soller" },
          ],
        },
      ],
      faqs: [
        { q: "¿Cuánto cuesta el tren de Sóller?", a: "23 € ida y 30 € ida y vuelta entre Palma y Sóller. El combinado tren + tranvía ida y vuelta al Port de Sóller cuesta 40 €." },
        { q: "¿Cuánto dura el trayecto en el tren de Sóller?", a: "Una hora aproximadamente entre Palma y Sóller." },
        { q: "¿Funciona el tren de Sóller en invierno?", a: "Este invierno no: está cerrado del 23 de noviembre de 2026 al 1 de febrero de 2027, según la compañía." },
        { q: "¿Se puede llevar bicicleta en el tren de Sóller?", a: "No. No se admiten bicicletas ni patinetes eléctricos." },
      ],
    },
  },
};
