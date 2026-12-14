import { SRC } from "../sources";
import type { BlogPost } from "../types";

export const eesPassportQueues: BlogPost = {
  id: "palma-airport-ees-passport-queues",
  cluster: "airport",
  status: "published",
  datePublished: "2026-12-14",
  dateModified: "2026-12-15",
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
      excerpt: "What the EU Entry/Exit System means for British travellers at PMI, what queues have been reported, how to check before you fly and how to plan around them.",
      answer:
        "Since the EU **Entry/Exit System (EES)** reached full operation in April 2026, non-EU travellers, including British passport holders, are registered with **fingerprints and a facial image** at the border instead of having their passport stamped. At Palma Airport this has caused long queues at peak times: in July 2026 Which? named PMI among the airports most often reported for long EES queues, and European airport and airline bodies say waits **routinely exceed two hours** at the busiest moments. There is no official live queue tracker for Palma, so plan for delays: allow extra time on departure and, on arrival, give your flight number when you book a transfer so the driver [waits for you in arrivals](@service:airport).",
      seo: { primaryKeyword: "palma airport border control delays", secondaryKeywords: ["palma airport ees", "palma airport ees system", "palma airport passport control", "palma airport queues", "palma airport queues today", "is palma airport busy", "ees mallorca"], volume: 400, kd: 0, clusterVolume: 2380, excelId: 4, source: "excel" },
      sections: [
        {
          id: "what",
          heading: "What is the EES and who does it affect?",
          blocks: [
            { type: "p", text: "The Entry/Exit System is the EU's digital border register for short stays. It replaces passport stamps with an electronic record of when you enter and leave the Schengen area. It started in phases on **12 October 2025** and became fully operational at all external borders on **10 April 2026**, according to the Majorca Daily Bulletin." },
            { type: "ul", items: [
              "**Who:** travellers from outside the EU on a short stay, including UK citizens.",
              "**What:** fingerprints and a facial image are taken, and every entry and exit is recorded.",
              "**Where in Mallorca:** at Palma Airport, on arrival and on departure, for flights to or from outside the Schengen area (for example, the UK).",
              "**Not affected:** EU citizens, and anyone on flights within the Schengen area, such as from mainland Spain or Germany.",
            ] },
            { type: "callout", tone: "info", text: "ETIAS, the EU's travel authorisation, is a separate scheme. Check the official EU travel website for its current status before you book." },
          ],
        },
        {
          id: "process",
          heading: "What happens at passport control",
          blocks: [
            { type: "p", text: "The first time you enter the Schengen area under EES, your biometric data is captured: you scan your passport, have your fingerprints and photo taken, and a border officer checks your documents. This first registration is what takes the most time. On later trips, the system mainly verifies that you are the same person, which should be quicker." },
            { type: "p", text: "Border officers may still ask about the purpose and length of your stay, where you are staying and your return flight, as they could before EES." },
          ],
        },
        {
          id: "queues",
          heading: "How long are the queues at Palma Airport?",
          blocks: [
            { type: "p", text: "There is no official live waiting-time figure for Palma. What has been reported:" },
            { type: "ul", items: [
              "**July 2026:** Which? included Palma in its list of airports most often named by travellers for long EES queues on departure. The cause given was bunching: several UK flights leaving at the same time, with one flight of close to 1,000 people able to build a queue quickly.",
              "**December 2026:** ACI EUROPE and Airlines for Europe said queues at busy times routinely exceed two hours, and the European Commission acknowledged long queues at some airports. More than 260 million entries and exits had been recorded since October 2025.",
            ] },
            { type: "p", text: "In practice, queues are longest on **summer weekends** and when several UK flights land or leave together. In winter, with far fewer flights, waits are usually shorter, although they can still build up when flights bunch." },
          ],
        },
        {
          id: "today",
          heading: "How to check the situation on the day",
          blocks: [
            { type: "ul", items: [
              "**Your airline's app and emails** are the most reliable source of advice on arrival time for your specific flight.",
              "**Aena's website and app** show flight status at Palma Airport, so you can see if your flight is on time.",
              "**Local news** such as the Majorca Daily Bulletin reports on major disruption at the airport.",
              "**Look at the departures board for your time slot:** if several UK flights leave within the same hour, expect a busier border.",
            ] },
          ],
        },
        {
          id: "tips",
          heading: "How to get through faster",
          blocks: [
            { type: "ol", items: [
              "**Have your passport ready** and follow the signs for non-EU passports.",
              "**Keep the group together**, including children, so you go through as one party.",
              "**Have your accommodation address and return date to hand** in case border officers ask.",
              "**On departure, follow your airline's advice** on arrival time and add margin at peak times: you face check-in, security and exit border control.",
              "**Remove obstacles:** pack liquids and electronics so security is quick, and use online check-in.",
            ] },
          ],
        },
        {
          id: "transfer",
          heading: "Planning your transfer around border queues",
          blocks: [
            { type: "p", text: "A long queue at passport control is the main reason travellers miss a fixed pick-up time. With a private transfer, the driver tracks your flight and waits in the arrivals hall. With a taxi, you join a second queue at the rank after the border, and with a bus you may miss the departure you had planned." },
            { type: "p", text: "For groups and families, one pre-booked vehicle also avoids splitting up into several taxis after a long wait. See our [group transfers](@service:group) and our tips for an [airport transfer with children](@blog:airport-transfer-with-children)." },
            { type: "cta", title: "Your driver waits while you clear the border", text: "Fixed price per vehicle, with your flight number on the booking.", button: "Book my airport transfer", href: "@book?from=pmi" },
            { type: "p", text: "On the way home, book your pick-up early enough to follow your airline's advice. Main routes from the airport: [Alcúdia](@destination:alcudia), [Magaluf](@destination:magaluf), [Palmanova](@destination:palmanova) and [Cala d'Or](@destination:cala-dor). For everything else about the terminal, see our [Palma Airport guide](@blog:palma-airport-guide), and for fares, the [taxi from Palma Airport](@blog:taxi-from-palma-airport)." },
          ],
        },
      ],
      faqs: [
        { q: "Does EES apply to British travellers going to Mallorca?", a: "Yes. UK citizens are non-EU travellers, so they are registered in the EES when entering and leaving the Schengen area." },
        { q: "Does EES apply to flights from mainland Spain?", a: "No. Flights within the Schengen area, such as from Madrid or Barcelona, have no passport control." },
        { q: "Is there a live queue time for Palma Airport passport control?", a: "We have not found an official live queue tracker for Palma. Check your airline's advice and Aena's flight information on the day." },
        { q: "Will my transfer driver wait if I am stuck at passport control?", a: "With youtransfers, the driver tracks your flight and waits in arrivals. Give your flight number when you book." },
      ],
    },
    es: {
      slug: "colas-control-pasaportes-aeropuerto-palma-ees",
      title: "EES en el aeropuerto de Palma: colas y control de pasaportes",
      description: "El Sistema de Entradas y Salidas (EES) en el aeropuerto de Palma: a quién afecta, colas registradas en control de pasaportes y cómo planificar tu traslado.",
      h1: "EES y colas en el control de pasaportes del aeropuerto de Palma",
      excerpt: "Qué supone el nuevo Sistema de Entradas y Salidas de la UE en el aeropuerto de Palma, qué colas se han registrado y cómo organizarte si recibes o acompañas a viajeros de fuera de la UE.",
      answer:
        "Desde que el **Sistema de Entradas y Salidas (EES)** de la UE funciona plenamente (abril de 2026), los viajeros de fuera de la UE, incluidos los británicos, se registran con **huellas dactilares e imagen facial** en la frontera, en lugar de sellar el pasaporte. En el aeropuerto de Palma esto ha provocado colas largas en horas punta: en julio de 2026 Which? lo incluyó entre los aeropuertos con más quejas por colas del EES, y las asociaciones europeas de aeropuertos y aerolíneas afirman que en los momentos de máxima afluencia las esperas **superan a menudo las dos horas**. Si recibes visitantes del Reino Unido, organizas un evento o viajas con ellos, reserva un [traslado con espera incluida](@service:airport).",
      seo: { primaryKeyword: "control de pasaportes aeropuerto palma", secondaryKeywords: ["ees aeropuerto palma", "colas aeropuerto palma", "sistema de entradas y salidas", "ees mallorca"], volume: null, kd: null, clusterVolume: null, excelId: null, source: "proposed", note: "Traducción del EN4 (sin ID propio en el Excel ES). Útil para residentes que reciben visitas, empresas y grupos." },
      sections: [
        {
          id: "que-es",
          heading: "Qué es el EES y a quién afecta",
          blocks: [
            { type: "p", text: "El Sistema de Entradas y Salidas es el registro digital de fronteras de la UE para estancias cortas. Sustituye el sellado del pasaporte por un registro electrónico de cada entrada y salida del espacio Schengen. Empezó de forma progresiva el **12 de octubre de 2025** y funciona plenamente en todas las fronteras exteriores desde el **10 de abril de 2026**, según el Majorca Daily Bulletin." },
            { type: "ul", items: [
              "**A quién:** viajeros de fuera de la UE en estancia corta, incluidos los ciudadanos del Reino Unido.",
              "**Qué se registra:** huellas dactilares, imagen facial y las fechas de entrada y salida.",
              "**Dónde:** en el aeropuerto de Palma, en llegadas y salidas de vuelos de fuera del espacio Schengen (por ejemplo, del Reino Unido).",
              "**A quién no:** ciudadanos de la UE y pasajeros de vuelos dentro de Schengen, como los de la Península o Alemania.",
            ] },
            { type: "callout", tone: "info", text: "ETIAS, la autorización de viaje de la UE, es un sistema distinto. Consulta su estado en la web oficial de la UE." },
          ],
        },
        {
          id: "proceso",
          heading: "Qué pasa en el control de pasaportes",
          blocks: [
            { type: "p", text: "La primera vez que un viajero entra en el espacio Schengen con el EES se registran sus datos biométricos: escanea el pasaporte, se toman huellas y foto, y un agente revisa la documentación. Ese primer registro es lo que más tiempo lleva. En los viajes siguientes el sistema básicamente comprueba la identidad, lo que debería ser más rápido." },
            { type: "p", text: "Los agentes pueden seguir preguntando por el motivo y la duración de la estancia, el alojamiento y el vuelo de vuelta, igual que antes del EES." },
          ],
        },
        {
          id: "colas",
          heading: "¿Cuánto duran las colas en el aeropuerto de Palma?",
          blocks: [
            { type: "p", text: "No hay un dato oficial en tiempo real para Palma. Lo que se ha publicado:" },
            { type: "ul", items: [
              "**Julio de 2026:** Which? incluyó Palma entre los aeropuertos más citados por los viajeros por colas largas del EES en las salidas, por la coincidencia de varios vuelos al Reino Unido a la misma hora; un solo vuelo de cerca de 1.000 personas puede formar cola rápidamente.",
              "**Diciembre de 2026:** ACI EUROPE y Airlines for Europe afirmaron que en momentos de máxima afluencia las colas superan a menudo las dos horas, y la Comisión Europea reconoció colas largas en algunos aeropuertos. Desde octubre de 2025 se habían registrado más de 260 millones de entradas y salidas.",
            ] },
            { type: "p", text: "Las colas son mayores los **fines de semana de verano** y cuando coinciden varios vuelos británicos. En invierno suelen ser más cortas, aunque pueden formarse cuando coinciden vuelos." },
          ],
        },
        {
          id: "hoy",
          heading: "Cómo consultar la situación el mismo día",
          blocks: [
            { type: "ul", items: [
              "**La app y los avisos de la aerolínea** son la fuente más fiable sobre con cuánta antelación llegar a tu vuelo.",
              "**La web y la app de Aena** muestran el estado de los vuelos en el aeropuerto de Palma.",
              "**La prensa local** informa de incidencias importantes en el aeropuerto.",
              "**Mira el panel de salidas de tu franja:** si salen varios vuelos al Reino Unido en la misma hora, espera más cola en frontera.",
            ] },
          ],
        },
        {
          id: "consejos",
          heading: "Consejos para pasar antes",
          blocks: [
            { type: "ol", items: [
              "**Ten el pasaporte a mano** y sigue las indicaciones para pasaportes de fuera de la UE.",
              "**Mantened el grupo junto**, con los niños, para pasar a la vez.",
              "**Lleva a mano la dirección del alojamiento y la fecha de vuelta** por si te la piden.",
              "**En la salida, sigue la recomendación de tu aerolínea** y añade margen en temporada alta: hay facturación, seguridad y control de frontera.",
              "**Agiliza el control de seguridad:** líquidos y electrónica preparados, y tarjeta de embarque online.",
            ] },
          ],
        },
        {
          id: "traslado",
          heading: "Cómo organizar el traslado con las colas de frontera",
          blocks: [
            { type: "p", text: "Una cola larga en el control de pasaportes es la principal causa de perder una recogida a hora fija. Con un traslado privado, el conductor sigue el vuelo y espera en llegadas. Con el taxi, después de la frontera toca otra cola en la parada, y en autobús puedes perder el que tenías previsto." },
            { type: "p", text: "Para grupos, empresas y bodas con invitados del Reino Unido, un solo vehículo reservado evita repartirse en varios taxis tras una espera larga. Mira nuestros [traslados para grupos](@service:group) y el [transporte corporativo](@service:corporate)." },
            { type: "cta", title: "El conductor te espera mientras pasas la frontera", text: "Precio cerrado por vehículo, con tu número de vuelo en la reserva.", button: "Reservar traslado", href: "@book?from=pmi" },
            { type: "p", text: "Rutas habituales desde el aeropuerto: [Alcúdia](@destination:alcudia), [Magaluf](@destination:magaluf), [Palmanova](@destination:palmanova) y [Cala d'Or](@destination:cala-dor). Todo sobre la terminal en la [guía del aeropuerto de Palma](@blog:palma-airport-guide), y tarifas en [precio del taxi en el aeropuerto de Palma](@blog:taxi-from-palma-airport)." },
          ],
        },
      ],
      faqs: [
        { q: "¿El EES afecta a los británicos que viajan a Mallorca?", a: "Sí. Los ciudadanos del Reino Unido son viajeros de fuera de la UE y se registran en el EES al entrar y salir del espacio Schengen." },
        { q: "¿Afecta el EES a los vuelos desde la Península?", a: "No. Los vuelos dentro del espacio Schengen, como los de Madrid o Barcelona, no pasan control de pasaportes." },
        { q: "¿Se puede ver en directo la cola del control de pasaportes?", a: "No hemos encontrado un dato oficial en tiempo real para Palma. Consulta las indicaciones de tu aerolínea y la información de vuelos de Aena." },
        { q: "¿El conductor espera si me retraso en el control de pasaportes?", a: "En youtransfers el conductor sigue el vuelo y espera en llegadas. Indica tu número de vuelo al reservar." },
      ],
    },
  },
};
