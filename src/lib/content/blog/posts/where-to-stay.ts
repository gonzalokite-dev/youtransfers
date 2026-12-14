import type { BlogPost } from "../types";
import { routeRows } from "../helpers";

const all = ["palma", "palmanova", "magaluf", "santa-ponsa", "port-andratx", "soller", "port-de-soller", "alcudia", "port-alcudia", "playa-de-muro", "can-picafort", "pollensa", "puerto-pollensa", "cala-millor", "cala-ratjada", "cala-dor", "calas-de-mallorca"];

export const whereToStay: BlogPost = {
  id: "where-to-stay-in-mallorca",
  cluster: "destinations",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
  services: ["airport", "hotelVilla", "group", "wedding"],
  routes: ["alcudia", "puerto-pollensa", "palmanova", "santa-ponsa", "cala-dor", "soller", "cala-millor", "palma"],
  related: ["closest-resorts-to-palma-airport", "palma-airport-guide", "soller-train", "airport-transfer-with-children"],
  booking: { from: "pmi" },
  sources: [],
  locales: {
    en: {
      slug: "where-to-stay-in-mallorca",
      title: "Where to Stay in Mallorca: Best Areas and Airport Times",
      description: "Where to stay in Mallorca for families, couples, nightlife, nature or a city break: the best areas compared, with transfer times from Palma Airport.",
      h1: "Where to stay in Mallorca: the best areas (and how to get there from the airport)",
      excerpt: "The main areas of Mallorca compared by type of trip (families, couples, quiet, nightlife, city, mountains) with the drive time from Palma Airport.",
      answer:
        "It depends on the trip you want. For **families**, the bay of Alcúdia (Alcúdia, Playa de Muro, Can Picafort) has long, shallow beaches, about 50 minutes from the airport; Palmanova is a closer alternative. For **couples and a quiet stay**, look at Port de Pollença, Port d'Andratx or Cala d'Or. For a **city break**, stay in **Palma**, 20 minutes away. For **nightlife**, Magaluf. For **mountains and walking**, Sóller in the Serra de Tramuntana. If you don't plan to hire a car, choose a resort with plenty of beach, restaurants and transport on your doorstep. Whichever you choose, a [private airport transfer](@service:airport) takes you straight there.",
      seo: { primaryKeyword: "where to stay in mallorca", secondaryKeywords: ["where to stay in majorca", "best area to stay in mallorca", "best resorts in majorca", "where to stay in majorca for couples", "quiet resorts in majorca", "best place to stay in mallorca for families"], volume: 600, kd: 3, clusterVolume: null, excelId: 26, source: "excel", note: "Artículo informacional: compara zonas y enlaza a cada página de destino (que conservan la intención transaccional «transfer to X»)." },
      sections: [
        {
          id: "quick",
          heading: "The quick answer by type of trip",
          blocks: [
            { type: "table", caption: "Best areas by type of trip", head: ["Trip", "Areas", "From the airport"], rows: [
              ["Families", "[Alcúdia](@destination:alcudia), [Playa de Muro](@destination:playa-de-muro), [Palmanova](@destination:palmanova)", "22–50 min"],
              ["Couples", "[Port de Pollença](@destination:puerto-pollensa), [Port d'Andratx](@destination:port-andratx), [Sóller](@destination:soller)", "35–55 min"],
              ["Quiet and relaxed", "[Cala d'Or](@destination:cala-dor), [Calas de Mallorca](@destination:calas-de-mallorca), [Pollença](@destination:pollensa)", "50–55 min"],
              ["City break", "[Palma](@destination:palma)", "About 20 min"],
              ["Nightlife", "[Magaluf](@destination:magaluf)", "About 25 min"],
              ["Mountains and walking", "[Sóller](@destination:soller), [Port de Sóller](@destination:port-de-soller)", "35–40 min"],
              ["Coves and snorkelling", "[Cala d'Or](@destination:cala-dor), [Calas de Mallorca](@destination:calas-de-mallorca), [Cala Ratjada](@destination:cala-ratjada)", "50–70 min"],
            ] },
          ],
        },
        {
          id: "how-to-choose",
          heading: "Four questions to choose your area",
          blocks: [
            { type: "ol", items: [
              "**Beach or base for exploring?** If you will spend most days on one beach, choose the resort with the beach you like. If you want to explore, Palma or a central base gives shorter drives.",
              "**Will you hire a car?** Without one, stay in a resort with everything within walking distance (Alcúdia, Palmanova, Cala Millor, Palma) and book transfers for the airport and day trips.",
              "**How long is the transfer worth to you?** On a long weekend, stay within 30 minutes of the airport. On a one- or two-week holiday, 50–60 minutes to the north or east is easily worth it.",
              "**When are you travelling?** In winter many beach resorts are very quiet and some hotels close. Palma, Sóller and Pollença keep more life all year.",
            ] },
          ],
        },
        {
          id: "south-west",
          heading: "Palma and the south-west: close to the airport",
          blocks: [
            { type: "p", text: "**[Palma](@destination:palma)** is the place for culture, restaurants and shopping, with the cathedral, the old town and the seafront. From here you can explore the island by train, bus or day trips." },
            { type: "p", text: "West of Palma, the bay of Calvià has resorts for every taste: **[Palmanova](@destination:palmanova)** for calm beaches and families, **[Magaluf](@destination:magaluf)** for big hotels and nightlife, **[Santa Ponsa](@destination:santa-ponsa)** for a wide sheltered bay, and **[Port d'Andratx](@destination:port-andratx)** or **[Andratx](@destination:andratx)** for a quieter, upmarket stay. All are within about 35 minutes of the airport: see the [closest resorts to Palma Airport](@blog:closest-resorts-to-palma-airport)." },
          ],
        },
        {
          id: "palma-areas",
          heading: "Where to stay in Palma",
          blocks: [
            { type: "ul", items: [
              "**Old town (Casc Antic):** around the cathedral; boutique hotels, narrow streets and everything within walking distance. Many streets have restricted vehicle access.",
              "**Santa Catalina:** a former fishermen's quarter with a market and many restaurants, next to the seafront.",
              "**Paseo Marítimo:** hotels facing the marina and the bay, practical for the cruise port.",
              "**Portixol and Ciutat Jardí:** seaside neighbourhoods east of the centre, closer to the airport and with city beaches.",
            ] },
            { type: "p", text: "For every way to get there from the airport, see [Palma Airport to Palma city centre](@blog:palma-airport-to-palma-city-centre)." },
          ],
        },
        {
          id: "north",
          heading: "The north: long beaches and family holidays",
          blocks: [
            { type: "p", text: "The bays of Alcúdia and Pollença are among Mallorca's favourite family areas. **[Alcúdia](@destination:alcudia)** combines a walled old town with **[Port d'Alcúdia](@destination:port-alcudia)**; **[Playa de Muro](@destination:playa-de-muro)** and **[Can Picafort](@destination:can-picafort)** continue the same long beach of fine sand and shallow water. Further north, **[Pollença](@destination:pollensa)** and **[Port de Pollença](@destination:puerto-pollensa)** are quieter and popular with couples and cyclists, with the Formentor peninsula nearby." },
            { type: "p", text: "The drive from the airport is about 50–55 minutes. With children and luggage, read our tips for an [airport transfer with children](@blog:airport-transfer-with-children)." },
          ],
        },
        {
          id: "east",
          heading: "The east coast: coves and calm",
          blocks: [
            { type: "p", text: "The east coast has small coves with clear water, ideal for snorkelling and a slower pace. **[Cala d'Or](@destination:cala-dor)** has a marina and several coves, **[Calas de Mallorca](@destination:calas-de-mallorca)** is a smaller resort on the cliffs, **[Cala Millor](@destination:cala-millor)** has a long beach and promenade, and **[Cala Ratjada](@destination:cala-ratjada)** sits at the north-eastern tip, the furthest from the airport at about 70 minutes." },
          ],
        },
        {
          id: "mountains",
          heading: "The Tramuntana: Sóller and the mountains",
          blocks: [
            { type: "p", text: "The Serra de Tramuntana, a UNESCO World Heritage cultural landscape, runs along the north-west coast. **[Sóller](@destination:soller)** and **[Port de Sóller](@destination:port-de-soller)** are the most popular bases, about 35–40 minutes from the airport through the tunnel. They suit couples, walkers and anyone who prefers villages to big resorts. Many visitors also come for the day on the historic [Sóller train](@blog:soller-train)." },
          ],
        },
        {
          id: "times",
          heading: "Transfer times from Palma Airport to every area",
          blocks: [
            { type: "table", caption: "Approximate road distance and time from PMI", head: ["Area", "Distance", "Time"], rows: routeRows(all, "en"), note: "Without heavy traffic. Each area links to its transfer page." },
            { type: "cta", title: "Chosen your area?", text: "See the fixed price for your vehicle from Palma Airport.", button: "Get my transfer price", href: "@book?from=pmi" },
            { type: "p", text: "Staying at a villa, organising a wedding or travelling as a large group? See our [hotel and villa transfers](@service:hotelVilla), [wedding transport](@service:wedding) and [group transfers](@service:group)." },
          ],
        },
      ],
      faqs: [
        { q: "What is the best area to stay in Mallorca for families?", a: "The bay of Alcúdia (Alcúdia, Port d'Alcúdia, Playa de Muro) is a classic choice thanks to its long, shallow beaches. Palmanova is a good option closer to the airport." },
        { q: "Where should couples stay in Mallorca?", a: "Port de Pollença, Sóller, Port d'Andratx and Cala d'Or are popular with couples for their quieter atmosphere. Palma suits couples who want restaurants and culture." },
        { q: "Is it better to stay in Palma or at a beach resort?", a: "Palma suits a city break with culture and restaurants. For a beach holiday, a resort such as Palmanova, Alcúdia or Cala d'Or puts you on the sand." },
        { q: "Can I stay in Mallorca without a car?", a: "Yes. Choose a resort where beaches, shops and restaurants are within walking distance, use buses or the train for day trips, and book transfers for the airport." },
        { q: "Which part of Mallorca is furthest from the airport?", a: "The north-east tip around Cala Ratjada, about 80 km and 70 minutes by road." },
      ],
    },
    es: {
      slug: "donde-alojarse-en-mallorca",
      title: "Dónde alojarse en Mallorca: mejores zonas y cómo llegar",
      description: "Dónde alojarse en Mallorca en familia, en pareja, para salir de fiesta, hacer senderismo o una escapada urbana: zonas comparadas y tiempo desde el aeropuerto.",
      h1: "Dónde alojarse en Mallorca: mejores zonas (y cómo llegar desde el aeropuerto)",
      excerpt: "Las principales zonas de Mallorca comparadas por tipo de viaje (familias, parejas, tranquilidad, fiesta, ciudad, montaña) con el tiempo de traslado desde el aeropuerto.",
      answer:
        "Depende del viaje que busques. Para **familias**, la bahía de Alcúdia (Alcúdia, Playa de Muro, Can Picafort) tiene playas largas y poco profundas, a unos 50 minutos del aeropuerto; Palmanova es una alternativa más cercana. Para **parejas y tranquilidad**, Port de Pollença, Port d'Andratx o Cala d'Or. Para una **escapada urbana**, **Palma**, a 20 minutos. Para **ocio nocturno**, Magaluf. Para **montaña y senderismo**, Sóller, en la Serra de Tramuntana. Si no vas a alquilar coche, elige una zona con playa, restaurantes y transporte a mano. Elijas la que elijas, un [traslado privado desde el aeropuerto](@service:airport) te lleva directo.",
      seo: { primaryKeyword: "donde alojarse en mallorca", secondaryKeywords: ["mejor zona para alojarse en mallorca", "donde dormir en mallorca", "mejores zonas de mallorca", "donde alojarse en mallorca con niños", "donde alojarse en palma de mallorca"], volume: 450, kd: 0, clusterVolume: 600, excelId: 31, source: "excel" },
      sections: [
        {
          id: "resumen",
          heading: "La respuesta rápida según tu viaje",
          blocks: [
            { type: "table", caption: "Mejores zonas por tipo de viaje", head: ["Viaje", "Zonas", "Desde el aeropuerto"], rows: [
              ["Familias", "[Alcúdia](@destination:alcudia), [Playa de Muro](@destination:playa-de-muro), [Palmanova](@destination:palmanova)", "22–50 min"],
              ["Parejas", "[Port de Pollença](@destination:puerto-pollensa), [Port d'Andratx](@destination:port-andratx), [Sóller](@destination:soller)", "35–55 min"],
              ["Tranquilidad", "[Cala d'Or](@destination:cala-dor), [Calas de Mallorca](@destination:calas-de-mallorca), [Pollença](@destination:pollensa)", "50–55 min"],
              ["Escapada urbana", "[Palma](@destination:palma)", "Unos 20 min"],
              ["Ocio nocturno", "[Magaluf](@destination:magaluf)", "Unos 25 min"],
              ["Montaña y senderismo", "[Sóller](@destination:soller), [Port de Sóller](@destination:port-de-soller)", "35–40 min"],
              ["Calas y snorkel", "[Cala d'Or](@destination:cala-dor), [Calas de Mallorca](@destination:calas-de-mallorca), [Cala Ratjada](@destination:cala-ratjada)", "50–70 min"],
            ] },
          ],
        },
        {
          id: "como-elegir",
          heading: "Cuatro preguntas para elegir zona",
          blocks: [
            { type: "ol", items: [
              "**¿Playa o base para recorrer la isla?** Si pasarás casi todos los días en la misma playa, elige la zona por su playa. Si quieres moverte, Palma o una base céntrica acortan los trayectos.",
              "**¿Vas a alquilar coche?** Si no, alójate en una zona con todo a mano (Alcúdia, Palmanova, Cala Millor, Palma) y reserva traslados para el aeropuerto y las excursiones.",
              "**¿Cuánto trayecto estás dispuesto a hacer?** En un fin de semana, mejor a menos de 30 minutos del aeropuerto. En una o dos semanas, 50–60 minutos al norte o al este compensan.",
              "**¿Cuándo viajas?** En invierno muchas zonas de playa están muy tranquilas y algunos hoteles cierran. Palma, Sóller y Pollença mantienen más vida todo el año.",
            ] },
          ],
        },
        {
          id: "suroeste",
          heading: "Palma y el suroeste: cerca del aeropuerto",
          blocks: [
            { type: "p", text: "**[Palma](@destination:palma)** es la opción para cultura, restaurantes y compras, con la catedral, el casco antiguo y el paseo marítimo. Desde aquí se recorre la isla en tren, bus o excursiones de un día." },
            { type: "p", text: "Al oeste, la bahía de Calvià tiene zonas para todos los gustos: **[Palmanova](@destination:palmanova)** para playas tranquilas y familias, **[Magaluf](@destination:magaluf)** para grandes hoteles y ocio nocturno, **[Santa Ponsa](@destination:santa-ponsa)** para una bahía amplia y resguardada, y **[Port d'Andratx](@destination:port-andratx)** o **[Andratx](@destination:andratx)** para algo más tranquilo y exclusivo. Todas están a menos de 35 minutos del aeropuerto: mira las [zonas más cercanas al aeropuerto](@blog:closest-resorts-to-palma-airport)." },
          ],
        },
        {
          id: "palma-barrios",
          heading: "Dónde alojarse en Palma de Mallorca",
          blocks: [
            { type: "ul", items: [
              "**Casco antiguo:** alrededor de la catedral; hoteles boutique, calles estrechas y todo a pie. Muchas calles tienen acceso restringido a vehículos.",
              "**Santa Catalina:** antiguo barrio de pescadores con mercado y mucha oferta gastronómica, junto al paseo marítimo.",
              "**Paseo Marítimo:** hoteles frente al puerto deportivo y la bahía, prácticos si vas en crucero.",
              "**Portixol y Ciutat Jardí:** barrios junto al mar al este del centro, más cerca del aeropuerto y con playas urbanas.",
            ] },
            { type: "p", text: "Todas las formas de llegar desde el aeropuerto en [cómo ir del aeropuerto de Palma al centro](@blog:palma-airport-to-palma-city-centre)." },
          ],
        },
        {
          id: "norte",
          heading: "El norte: playas largas y vacaciones en familia",
          blocks: [
            { type: "p", text: "Las bahías de Alcúdia y Pollença son de las zonas favoritas para familias. **[Alcúdia](@destination:alcudia)** combina el casco amurallado con **[Port d'Alcúdia](@destination:port-alcudia)**; **[Playa de Muro](@destination:playa-de-muro)** y **[Can Picafort](@destination:can-picafort)** continúan la misma playa de arena fina y agua poco profunda. Más al norte, **[Pollença](@destination:pollensa)** y **[Port de Pollença](@destination:puerto-pollensa)** son más tranquilos y populares entre parejas y ciclistas, con la península de Formentor cerca." },
            { type: "p", text: "Desde el aeropuerto son unos 50–55 minutos. Si viajas con niños, reserva las sillas infantiles al pedir el traslado." },
          ],
        },
        {
          id: "este",
          heading: "La costa este: calas y calma",
          blocks: [
            { type: "p", text: "La costa este tiene calas pequeñas de agua clara, ideales para snorkel y un ritmo más pausado. **[Cala d'Or](@destination:cala-dor)** tiene puerto deportivo y varias calas, **[Calas de Mallorca](@destination:calas-de-mallorca)** es una zona más pequeña sobre los acantilados, **[Cala Millor](@destination:cala-millor)** tiene una playa larga con paseo y **[Cala Ratjada](@destination:cala-ratjada)** está en el extremo noreste, la más alejada del aeropuerto, a unos 70 minutos." },
          ],
        },
        {
          id: "tramuntana",
          heading: "La Tramuntana: Sóller y la montaña",
          blocks: [
            { type: "p", text: "La Serra de Tramuntana, paisaje cultural Patrimonio Mundial de la UNESCO, recorre la costa noroeste. **[Sóller](@destination:soller)** y **[Port de Sóller](@destination:port-de-soller)** son las bases más populares, a unos 35–40 minutos del aeropuerto por el túnel. Encajan con parejas, senderistas y quien prefiere pueblos a grandes zonas turísticas. Muchos visitantes llegan en el histórico [tren de Sóller](@blog:soller-train)." },
          ],
        },
        {
          id: "tiempos",
          heading: "Tiempo de traslado desde el aeropuerto a cada zona",
          blocks: [
            { type: "table", caption: "Distancia y tiempo aproximados desde el aeropuerto", head: ["Zona", "Distancia", "Tiempo"], rows: routeRows(all, "es"), note: "Sin tráfico denso. Cada zona enlaza a su página de traslado." },
            { type: "cta", title: "¿Ya tienes zona?", text: "Consulta el precio cerrado de tu vehículo desde el aeropuerto de Palma.", button: "Consultar precio", href: "@book?from=pmi" },
            { type: "p", text: "¿Villa, boda o grupo grande? Mira los [traslados a hoteles y villas](@service:hotelVilla), el [transporte para bodas](@service:wedding) y los [traslados para grupos](@service:group)." },
          ],
        },
      ],
      faqs: [
        { q: "¿Cuál es la mejor zona de Mallorca para ir con niños?", a: "La bahía de Alcúdia (Alcúdia, Port d'Alcúdia, Playa de Muro) es la opción clásica por sus playas largas y poco profundas. Palmanova es buena alternativa más cerca del aeropuerto." },
        { q: "¿Dónde alojarse en Mallorca en pareja?", a: "Port de Pollença, Sóller, Port d'Andratx y Cala d'Or son muy elegidos por parejas por su ambiente tranquilo. Palma encaja si buscáis restaurantes y cultura." },
        { q: "¿Es mejor alojarse en Palma o en una zona de playa?", a: "Palma encaja con una escapada urbana de cultura y gastronomía. Para vacaciones de playa, zonas como Palmanova, Alcúdia o Cala d'Or te dejan junto al mar." },
        { q: "¿Se puede ir a Mallorca sin coche?", a: "Sí. Elige una zona con playa, tiendas y restaurantes a pie, usa el bus o el tren para excursiones y reserva traslados para el aeropuerto." },
        { q: "¿Qué zona de Mallorca está más lejos del aeropuerto?", a: "El extremo noreste, en torno a Cala Ratjada, a unos 80 km y 70 minutos por carretera." },
      ],
    },
  },
};
