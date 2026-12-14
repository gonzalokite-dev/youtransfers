import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const eesPassportQueues: BlogPost = {
  id: "palma-airport-ees-passport-queues",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  services: ["airport", "group"],
  routes: ["alcudia", "magaluf", "palmanova", "cala-dor"],
  related: ["palma-airport-guide", "airport-transfer-with-children", "taxi-from-palma-airport"],
  booking: { from: "pmi" },
  sources: [SRC.mdbWhich, SRC.mdbEes, SRC.aenaHome],
  locales: {
    en: {
      slug: "palma-airport-ees-passport-queues",
      title: "Palma Airport EES & Passport Queues: How Long Will You Wait?",
      description: "The EU Entry/Exit System at Palma Airport explained for UK travellers: what happens at the border, reported queue times and how to plan your transfer.",
      h1: "Palma Airport EES and passport control queues: how long will you wait?",
      excerpt: "What the EU Entry/Exit System means for British travellers at PMI, what queues have been reported and how to plan around them.",
      answer:
        "Since the EU **Entry/Exit System (EES)** reached full operation in April 2026, non-EU travellers, including British passport holders, are registered with **fingerprints and a facial image** at the border. At Palma Airport this has led to long queues at peak times: in July 2026 Which? named PMI among the airports most often reported for long EES queues, and European airport bodies say waits **routinely exceed two hours** at busy periods. Allow extra time, and if you have a transfer booked, give your flight number so the driver [waits for you in arrivals](@service:airport).",
      seo: { primaryKeyword: "palma airport border control delays", secondaryKeywords: ["palma airport ees", "palma airport passport control", "palma airport queues", "ees mallorca", "entry exit system palma"], volume: 400, kd: 0, clusterVolume: 2380, excelId: 4, source: "excel" },
      sections: [
        {
          id: "what",
          heading: "What is the EES and who does it affect?",
          blocks: [
            { type: "p", text: "The Entry/Exit System is the EU's digital border register for short stays. It started in phases on **12 October 2025** and became fully operational at all external borders on **10 April 2026**, according to the Majorca Daily Bulletin." },
            { type: "ul", items: [
              "**Who:** travellers from outside the EU on a short stay, including UK citizens.",
              "**What:** fingerprints and a facial image are taken, and your entries and exits are recorded.",
              "**Where in Mallorca:** at Palma Airport, on arrival and departure for flights from outside the Schengen area.",
              "**Not affected:** EU citizens and travellers on flights from within the Schengen area, such as from mainland Spain.",
            ] },
            { type: "callout", tone: "info", text: "ETIAS, the EU's travel authorisation, is a separate scheme. Check the official EU travel website for its current status before you book." },
          ],
        },
        {
          id: "queues",
          heading: "How long are the queues at Palma Airport?",
          blocks: [
            { type: "p", text: "There is no official live waiting-time figure for Palma. What has been reported:" },
            { type: "ul", items: [
              "**July 2026:** Which? included Palma in its list of airports most often named by travellers for long EES queues on departure. The cause given was bunching: several UK flights leaving at the same time.",
              "**December 2026:** ACI EUROPE and Airlines for Europe said queues at busy times routinely exceed two hours, and the European Commission acknowledged long queues at some airports.",
            ] },
            { type: "p", text: "In practice, queues are longest on summer weekends and when several UK flights land or leave together. In winter, with fewer flights, the wait is usually shorter, but it can still build up when flights bunch." },
          ],
        },
        {
          id: "tips",
          heading: "How to get through faster",
          blocks: [
            { type: "ol", items: [
              "**Have your passport ready** and follow the signs for non-EU passports.",
              "**On departure, follow your airline's advice** on arrival time and add margin at peak times.",
              "**Keep the group together**, including children, so you go through as one party.",
              "**Have your accommodation address** and return date to hand in case border officers ask.",
            ] },
          ],
        },
        {
          id: "transfer",
          heading: "Planning your transfer around border queues",
          blocks: [
            { type: "p", text: "A long queue at passport control is the main reason travellers miss a fixed pick-up time. With a private transfer, the driver tracks your flight and waits in the arrivals hall. With a taxi, you join a second queue at the rank after the border." },
            { type: "p", text: "For groups and families, one pre-booked vehicle also avoids splitting up into several taxis after a long wait. See our [group transfers](@service:group) and [family tips](@blog:airport-transfer-with-children)." },
            { type: "cta", title: "Your driver waits while you clear the border", text: "Fixed price per vehicle, with your flight number on the booking.", button: "Book my airport transfer", href: "@book?from=pmi" },
            { type: "p", text: "Main routes from the airport: [Alcúdia](@destination:alcudia), [Magaluf](@destination:magaluf), [Palmanova](@destination:palmanova) and [Cala d'Or](@destination:cala-dor). For everything else about the terminal, see our [Palma Airport guide](@blog:palma-airport-guide)." },
          ],
        },
      ],
      faqs: [
        { q: "Does EES apply to British travellers going to Mallorca?", a: "Yes. UK citizens are non-EU travellers, so they are registered in the EES when entering and leaving the Schengen area." },
        { q: "Does EES apply to flights from mainland Spain?", a: "No. Flights within the Schengen area, such as from Madrid or Barcelona, have no passport control." },
        { q: "Will my transfer driver wait if I am stuck at passport control?", a: "With youtransfers, the driver tracks your flight and waits in arrivals. Give your flight number when you book." },
      ],
    },
    es: {
      slug: "colas-control-pasaportes-aeropuerto-palma-ees",
      title: "EES en el aeropuerto de Palma: colas y control de pasaportes",
      description: "El Sistema de Entradas y Salidas (EES) en el aeropuerto de Palma: a quién afecta, colas registradas en control de pasaportes y cómo planificar tu traslado.",
      h1: "EES y colas en el control de pasaportes del aeropuerto de Palma",
      excerpt: "Qué supone el nuevo Sistema de Entradas y Salidas de la UE en el aeropuerto de Palma, qué colas se han registrado y cómo organizarte.",
      answer:
        "Desde que el **Sistema de Entradas y Salidas (EES)** de la UE funciona plenamente (abril de 2026), los viajeros de fuera de la UE, incluidos los británicos, se registran con **huellas dactilares e imagen facial** en la frontera. En el aeropuerto de Palma ha provocado colas largas en horas punta: en julio de 2026 Which? lo incluyó entre los aeropuertos con más quejas por colas del EES, y las asociaciones de aeropuertos europeos afirman que en momentos de máxima afluencia las esperas **superan a menudo las dos horas**. Si recibes visitantes del Reino Unido o viajas con ellos, reserva un [traslado con espera incluida](@service:airport).",
      seo: { primaryKeyword: "control de pasaportes aeropuerto palma", secondaryKeywords: ["ees aeropuerto palma", "colas aeropuerto palma", "sistema de entradas y salidas", "ees mallorca"], volume: null, kd: null, clusterVolume: null, excelId: null, source: "proposed", note: "Traducción del EN4 (sin ID propio en el Excel ES). Útil para residentes que reciben visitas, empresas y grupos." },
      sections: [
        {
          id: "que-es",
          heading: "Qué es el EES y a quién afecta",
          blocks: [
            { type: "p", text: "El Sistema de Entradas y Salidas es el registro digital de fronteras de la UE para estancias cortas. Empezó de forma progresiva el **12 de octubre de 2025** y funciona plenamente en todas las fronteras exteriores desde el **10 de abril de 2026**, según el Majorca Daily Bulletin." },
            { type: "ul", items: [
              "**A quién:** viajeros de fuera de la UE en estancia corta, incluidos los ciudadanos del Reino Unido.",
              "**Qué se registra:** huellas dactilares, imagen facial y las fechas de entrada y salida.",
              "**Dónde:** en el aeropuerto de Palma, en llegadas y salidas de vuelos de fuera del espacio Schengen.",
              "**A quién no:** ciudadanos de la UE y pasajeros de vuelos dentro de Schengen, como los de la Península.",
            ] },
            { type: "callout", tone: "info", text: "ETIAS, la autorización de viaje de la UE, es un sistema distinto. Consulta su estado en la web oficial de la UE." },
          ],
        },
        {
          id: "colas",
          heading: "¿Cuánto duran las colas en el aeropuerto de Palma?",
          blocks: [
            { type: "p", text: "No hay un dato oficial en tiempo real para Palma. Lo que se ha publicado:" },
            { type: "ul", items: [
              "**Julio de 2026:** Which? incluyó Palma entre los aeropuertos más citados por los viajeros por colas largas del EES en las salidas, por la coincidencia de varios vuelos al Reino Unido a la misma hora.",
              "**Diciembre de 2026:** ACI EUROPE y Airlines for Europe afirmaron que en momentos de máxima afluencia las colas superan a menudo las dos horas, y la Comisión Europea reconoció colas largas en algunos aeropuertos.",
            ] },
            { type: "p", text: "Las colas son mayores los fines de semana de verano y cuando coinciden varios vuelos británicos. En invierno suelen ser más cortas, aunque pueden formarse cuando coinciden vuelos." },
          ],
        },
        {
          id: "consejos",
          heading: "Consejos para pasar antes",
          blocks: [
            { type: "ol", items: [
              "**Ten el pasaporte a mano** y sigue las indicaciones para pasaportes de fuera de la UE.",
              "**En la salida, sigue la recomendación de tu aerolínea** sobre la hora de llegada y añade margen en temporada alta.",
              "**Mantened el grupo junto**, con los niños, para pasar a la vez.",
              "**Lleva a mano la dirección del alojamiento** y la fecha de vuelta por si te la piden.",
            ] },
          ],
        },
        {
          id: "traslado",
          heading: "Cómo organizar el traslado con las colas de frontera",
          blocks: [
            { type: "p", text: "Una cola larga en el control de pasaportes es la principal causa de perder una recogida a hora fija. Con un traslado privado, el conductor sigue el vuelo y espera en llegadas. Con el taxi, después de la frontera toca otra cola en la parada." },
            { type: "p", text: "Para grupos, empresas y eventos con invitados del Reino Unido, un solo vehículo reservado evita repartirse en varios taxis tras una espera larga. Mira nuestros [traslados para grupos](@service:group) y el [transporte corporativo](@service:corporate)." },
            { type: "cta", title: "El conductor te espera mientras pasas la frontera", text: "Precio cerrado por vehículo, con tu número de vuelo en la reserva.", button: "Reservar traslado", href: "@book?from=pmi" },
            { type: "p", text: "Rutas habituales desde el aeropuerto: [Alcúdia](@destination:alcudia), [Magaluf](@destination:magaluf), [Palmanova](@destination:palmanova) y [Cala d'Or](@destination:cala-dor). Todo sobre la terminal en la [guía del aeropuerto de Palma](@blog:palma-airport-guide)." },
          ],
        },
      ],
      faqs: [
        { q: "¿El EES afecta a los británicos que viajan a Mallorca?", a: "Sí. Los ciudadanos del Reino Unido son viajeros de fuera de la UE y se registran en el EES al entrar y salir del espacio Schengen." },
        { q: "¿Afecta el EES a los vuelos desde la Península?", a: "No. Los vuelos dentro del espacio Schengen, como los de Madrid o Barcelona, no pasan control de pasaportes." },
        { q: "¿El conductor espera si me retraso en el control de pasaportes?", a: "En youtransfers el conductor sigue el vuelo y espera en llegadas. Indica tu número de vuelo al reservar." },
      ],
    },
  },
};
