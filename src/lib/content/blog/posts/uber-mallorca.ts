import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const uberMallorca: BlogPost = {
  id: "uber-mallorca",
  cluster: "getting-around",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
  services: ["private", "airport", "minibus"],
  routes: ["alcudia", "cala-dor", "puerto-pollensa", "cala-millor"],
  related: ["taxi-from-palma-airport", "palma-airport-bus", "palma-airport-guide", "soller-train"],
  booking: { from: "pmi" },
  sources: [SRC.uberTaxi, SRC.uberPmi, SRC.aenaVtc, SRC.aenaTaxi],
  locales: {
    en: {
      slug: "uber-mallorca",
      title: "Is There Uber in Mallorca? Uber, Bolt and the Alternatives",
      description: "Does Uber work in Mallorca? What Uber offers in Palma and at the airport, what about Bolt and Cabify, and the alternatives: taxis, buses and private transfers.",
      h1: "Is there Uber in Mallorca? Uber, Bolt and the alternatives",
      excerpt: "What you can book with Uber in Mallorca today, where it works best, and the alternatives for longer trips and groups.",
      answer:
        "**Yes, Uber works in Mallorca**, mainly in and around Palma. Through the app you can book **licensed taxis** and, at Palma Airport, VTC options such as UberX, Comfort, Black and Van. Aena lists Uber among the VTC operators with a pick-up point outside arrivals. Availability is lower outside Palma, especially in the north and east of the island. **Bolt and Cabify** do not appear on Aena's list for Palma Airport. For long routes, groups or a guaranteed pick-up, a pre-booked [private transfer](@service:private) is the reliable alternative.",
      seo: { primaryKeyword: "is there uber in mallorca", secondaryKeywords: ["uber mallorca", "uber palma", "uber palma airport", "bolt mallorca", "does uber work in mallorca", "does mallorca have uber", "does majorca have uber"], volume: 250, kd: 1, clusterVolume: 570, excelId: 11, source: "excel" },
      sections: [
        {
          id: "uber",
          heading: "What Uber offers in Mallorca",
          blocks: [
            { type: "ul", items: [
              "**Uber Taxi:** licensed Palma taxis booked through the app, day and night. Uber's own example is an average 17-minute taxi ride in Palma costing about €29.",
              "**At Palma Airport (PMI):** Uber lists UberX, Comfort, Black, Van and Van XL. Drivers pick up at the designated VTC area.",
              "**Coverage:** Uber's taxi page lists Palma and nearby municipalities such as Marratxí, Llucmajor, Calvià, Bunyola and Esporles. Beyond these, availability is not guaranteed.",
            ] },
            { type: "callout", tone: "info", text: "App prices are dynamic and can rise at busy times, such as summer weekends at the airport." },
          ],
        },
        {
          id: "airport",
          heading: "Uber at Palma Airport: where to meet the driver",
          blocks: [
            { type: "p", text: "Aena's page for VTC services at Palma Airport lists Uber together with other licensed operators. The pick-up point is **outside the terminal building on the ground floor (arrivals)**. The official taxi rank is in the same area." },
            { type: "p", text: "For the full picture of arrivals, see our [Palma Airport guide](@blog:palma-airport-guide)." },
          ],
        },
        {
          id: "how-to",
          heading: "How to use Uber at Palma Airport, step by step",
          blocks: [
            { type: "ol", items: [
              "**Collect your luggage first.** Request the ride once you have your bags, so the driver does not wait (and the price is not affected by waiting).",
              "**Open the app and set your destination.** Use the exact address of your accommodation; for villas, add the postcode or drop a pin.",
              "**Choose the product for your group.** UberX or Comfort for up to four people with normal luggage; Van or Van XL for more people or bags.",
              "**Go to the pick-up area outside arrivals (ground floor).** Follow the app's instructions to meet the driver.",
              "**Check the car and plate** shown in the app before getting in.",
            ] },
          ],
        },
        {
          id: "outside-palma",
          heading: "Does Uber work outside Palma?",
          blocks: [
            { type: "p", text: "Uber's taxi coverage page lists Palma and nearby municipalities such as Marratxí, Llucmajor, Calvià, Bunyola and Esporles. That covers the city and resorts like Palmanova and Magaluf, but not the north or east of the island." },
            { type: "p", text: "In practice, a ride **from** the airport to a resort far from Palma may be possible, but finding a car **back** from Alcúdia, Pollença or the east coast, or for a day trip between towns, is far less reliable. For those routes, use local taxi ranks or book transport in advance." },
          ],
        },
        {
          id: "bolt-cabify",
          heading: "What about Bolt and Cabify?",
          blocks: [
            { type: "p", text: "Neither Bolt nor Cabify appears on Aena's list of VTC operators at Palma Airport, checked on 14 December 2026. We could not confirm that either currently offers rides in Mallorca, so check the app before you rely on it." },
          ],
        },
        {
          id: "alternatives",
          heading: "The alternatives to Uber",
          blocks: [
            { type: "table", caption: "Uber and the alternatives", head: ["Option", "How you pay", "Best for"], rows: [
              ["Uber / VTC apps", "Price in the app, can be dynamic", "Short trips in and around Palma"],
              ["Taxi", "Regulated meter fare", "Short trips, rank at the airport and towns"],
              ["Public bus", "Contactless card or cash", "Travelling light on a budget"],
              ["Private transfer", "Fixed price per vehicle, booked in advance", "Long routes, families, groups, early or late flights"],
            ] },
            { type: "p", text: "Compare fares in our guide to the [taxi from Palma Airport](@blog:taxi-from-palma-airport) and bus options in the [Palma Airport bus guide](@blog:palma-airport-bus)." },
            { type: "cta", title: "Going north or east?", text: "Book a fixed-price transfer to Alcúdia, Pollença, Cala d'Or or Cala Millor.", button: "Get my transfer price", href: "@book?from=pmi" },
          ],
        },
        {
          id: "when-transfer",
          heading: "When a private transfer makes more sense",
          blocks: [
            { type: "ul", items: [
              "Long routes such as [Alcúdia](@destination:alcudia), [Port de Pollença](@destination:puerto-pollensa), [Cala d'Or](@destination:cala-dor) or [Cala Millor](@destination:cala-millor).",
              "Groups of five or more: one [minibus](@service:minibus) instead of several cars.",
              "Early-morning departures, when you need a guaranteed pick-up time.",
              "Children who need child seats, requested in advance.",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "Does Mallorca have Uber?", a: "Yes. Uber operates mainly in Palma and nearby municipalities, offering licensed taxis and, at the airport, VTC products such as UberX, Comfort, Black and Van." },
        { q: "Can I use Uber at Palma Airport?", a: "Yes. Uber offers pick-ups at Palma Airport, and Aena lists Uber among the VTC operators with a pick-up point outside arrivals." },
        { q: "Is Bolt available in Mallorca?", a: "We could not confirm it. Bolt does not appear on Aena's list of VTC operators at Palma Airport." },
        { q: "Is Uber cheaper than a taxi in Mallorca?", a: "It depends. Uber Taxi uses licensed taxis, and other app products have dynamic prices. Compare the quote in the app with the official taxi tariff." },
      ],
    },
    es: {
      slug: "uber-mallorca",
      title: "¿Hay Uber en Mallorca? Uber, Cabify, Bolt y alternativas",
      description: "¿Funciona Uber en Mallorca? Qué ofrece Uber en Palma y en el aeropuerto, qué pasa con Bolt y Cabify, y las alternativas: taxi, autobús y traslado privado.",
      h1: "¿Hay Uber en Mallorca? Uber, Cabify, Bolt y alternativas",
      excerpt: "Qué se puede pedir hoy con Uber en Mallorca, dónde funciona mejor y qué alternativas hay para trayectos largos y grupos.",
      answer:
        "**Sí, Uber funciona en Mallorca**, sobre todo en Palma y alrededores. Desde la app se pueden pedir **taxis con licencia** y, en el aeropuerto de Palma, opciones VTC como UberX, Comfort, Black y Van. Aena incluye a Uber entre los operadores VTC con punto de recogida a la salida de llegadas. Fuera de Palma la disponibilidad es menor, sobre todo en el norte y el este. **Bolt y Cabify** no aparecen en la lista de Aena para el aeropuerto de Palma. Para trayectos largos, grupos o una recogida garantizada, la alternativa fiable es un [transfer privado](@service:private) reservado.",
      seo: { primaryKeyword: "uber mallorca", secondaryKeywords: ["hay uber en mallorca", "uber palma de mallorca", "uber aeropuerto palma", "cabify mallorca", "bolt mallorca", "hay cabify en mallorca", "hay uber en palma de mallorca"], volume: 1400, kd: 0, clusterVolume: 2350, excelId: 11, source: "excel" },
      sections: [
        {
          id: "uber",
          heading: "Qué ofrece Uber en Mallorca",
          blocks: [
            { type: "ul", items: [
              "**Uber Taxi:** taxis con licencia de Palma pedidos desde la app, de día y de noche. Uber indica como ejemplo que un trayecto medio de 17 minutos en taxi en Palma cuesta unos 29 €.",
              "**En el aeropuerto de Palma (PMI):** Uber ofrece UberX, Comfort, Black, Van y Van XL, con recogida en la zona de VTC.",
              "**Cobertura:** la página de Uber Taxi cita Palma y municipios cercanos como Marratxí, Llucmajor, Calvià, Bunyola y Esporles. Fuera de ellos, la disponibilidad no está garantizada.",
            ] },
            { type: "callout", tone: "info", text: "Los precios en la app son dinámicos y pueden subir en momentos de mucha demanda, como los fines de semana de verano en el aeropuerto." },
          ],
        },
        {
          id: "aeropuerto",
          heading: "Uber en el aeropuerto de Palma: dónde se recoge",
          blocks: [
            { type: "p", text: "La página de Aena sobre VTC en el aeropuerto de Palma incluye a Uber junto a otros operadores autorizados. El punto de recogida está en el **exterior del edificio terminal, planta 0 (llegadas)**, la misma zona que la parada oficial de taxis." },
            { type: "p", text: "Todo sobre las llegadas en la [guía del aeropuerto de Palma](@blog:palma-airport-guide)." },
          ],
        },
        {
          id: "como-usar",
          heading: "Cómo pedir un Uber en el aeropuerto de Palma, paso a paso",
          blocks: [
            { type: "ol", items: [
              "**Recoge primero el equipaje.** Pide el coche cuando tengas las maletas, para que el conductor no tenga que esperar.",
              "**Abre la app e indica el destino.** Usa la dirección exacta del alojamiento; en villas, añade el código postal o marca el punto en el mapa.",
              "**Elige el producto según el grupo.** UberX o Comfort para hasta cuatro personas con equipaje normal; Van o Van XL si sois más o lleváis muchas maletas.",
              "**Ve a la zona de recogida en el exterior de llegadas (planta 0)** y sigue las indicaciones de la app.",
              "**Comprueba el coche y la matrícula** que muestra la app antes de subir.",
            ] },
          ],
        },
        {
          id: "fuera-palma",
          heading: "¿Funciona Uber fuera de Palma?",
          blocks: [
            { type: "p", text: "La página de cobertura de Uber Taxi cita Palma y municipios cercanos como Marratxí, Llucmajor, Calvià, Bunyola y Esporles. Eso incluye la ciudad y zonas como Palmanova o Magaluf, pero no el norte ni el este de la isla." },
            { type: "p", text: "En la práctica, un trayecto **desde** el aeropuerto a una zona alejada puede ser posible, pero encontrar coche **de vuelta** desde Alcúdia, Pollença o la costa este, o para moverse entre pueblos, es mucho menos fiable. Para esos trayectos, usa las paradas de taxi locales o reserva el transporte con antelación." },
          ],
        },
        {
          id: "cabify-bolt",
          heading: "¿Y Cabify y Bolt?",
          blocks: [
            { type: "p", text: "Ni Cabify ni Bolt aparecen en la lista de operadores VTC del aeropuerto de Palma publicada por Aena (consultada el 14 de diciembre de 2026). No hemos podido confirmar que ofrezcan servicio en Mallorca, así que compruébalo en la app antes de contar con ellos." },
          ],
        },
        {
          id: "alternativas",
          heading: "Alternativas a Uber",
          blocks: [
            { type: "table", caption: "Uber y alternativas", head: ["Opción", "Cómo se paga", "Ideal para"], rows: [
              ["Uber / apps VTC", "Precio en la app, puede ser dinámico", "Trayectos cortos en Palma y alrededores"],
              ["Taxi", "Taxímetro con tarifa regulada", "Trayectos cortos, paradas en aeropuerto y pueblos"],
              ["Autobús", "Tarjeta contactless o efectivo", "Viajar ligero y barato"],
              ["Traslado privado", "Precio cerrado por vehículo, reservado antes", "Trayectos largos, familias, grupos, vuelos a primera o última hora"],
            ] },
            { type: "p", text: "Compara precios en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport) y opciones de bus en el [bus del aeropuerto de Palma](@blog:palma-airport-bus)." },
            { type: "cta", title: "¿Vas al norte o al este?", text: "Reserva un traslado con precio cerrado a Alcúdia, Pollença, Cala d'Or o Cala Millor.", button: "Consultar precio", href: "@book?from=pmi" },
          ],
        },
        {
          id: "cuando-traslado",
          heading: "Cuándo compensa un traslado privado",
          blocks: [
            { type: "ul", items: [
              "Trayectos largos como [Alcúdia](@destination:alcudia), [Port de Pollença](@destination:puerto-pollensa), [Cala d'Or](@destination:cala-dor) o [Cala Millor](@destination:cala-millor).",
              "Grupos de cinco o más: un solo [minibús](@service:minibus) en lugar de varios coches.",
              "Salidas de madrugada, cuando necesitas una hora de recogida garantizada.",
              "Niños que necesitan silla infantil, solicitada con antelación.",
            ] },
          ],
        },
      ],
      faqs: [
        { q: "¿Hay Uber en Palma de Mallorca?", a: "Sí. Uber funciona sobre todo en Palma y municipios cercanos, con taxis con licencia y, en el aeropuerto, productos VTC como UberX, Comfort, Black y Van." },
        { q: "¿Se puede pedir Uber en el aeropuerto de Palma?", a: "Sí. Uber ofrece recogidas en el aeropuerto de Palma y Aena lo incluye entre los operadores VTC con punto de recogida a la salida de llegadas." },
        { q: "¿Hay Cabify en Mallorca?", a: "No hemos podido confirmarlo. Cabify no aparece en la lista de operadores VTC del aeropuerto de Palma publicada por Aena." },
        { q: "¿Es Uber más barato que el taxi en Mallorca?", a: "Depende. Uber Taxi usa taxis con licencia y el resto de productos tiene precios dinámicos. Compara el precio de la app con la tarifa oficial del taxi." },
      ],
    },
  },
};
