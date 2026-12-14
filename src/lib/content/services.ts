import type { Localized } from "@/lib/i18n/locales";
import type { ServiceFlag } from "@/lib/config/business";
import type { LocalizedContent, SeoMapping } from "./types";

export type ServiceId =
  | "airport"
  | "private"
  | "minibus"
  | "group"
  | "wedding"
  | "hotelVilla"
  | "corporate"
  | "golf"
  | "cycling";

export interface Service {
  id: ServiceId;
  flag: ServiceFlag;
  slug: Localized<string>;
  icon: "plane" | "car" | "bus" | "users" | "heart" | "hotel" | "briefcase" | "flag" | "bike";
  /** booking = instant price widget; quote = group/event request form (plus widget link). */
  primaryAction: "booking" | "quote";
  card: Localized<{ title: string; text: string }>;
  seo: Localized<SeoMapping>;
  content: LocalizedContent;
}

export const services: Service[] = [
  {
    id: "airport",
    flag: "airport",
    slug: { en: "palma-airport-transfers", es: "traslados-aeropuerto-palma" },
    icon: "plane",
    primaryAction: "booking",
    card: {
      en: { title: "Airport transfers", text: "From Palma Airport (PMI) to any hotel, villa or town in Mallorca, and back." },
      es: { title: "Traslados al aeropuerto", text: "Del aeropuerto de Palma (PMI) a cualquier hotel, villa o pueblo de Mallorca, y vuelta." },
    },
    seo: {
      en: {
        cluster: "Palma Airport EN",
        clusterVolume: 2450,
        market: "UK",
        primaryKeyword: "palma airport transfer",
        secondaryKeywords: [
          "palma de mallorca airport transfer",
          "airport transfers palma mallorca",
          "transfer from palma airport",
          "airport transfer palma",
          "taxi from palma airport",
          "taxi palma airport",
          "palma airport taxi",
          "palma de mallorca airport transfers",
          "airport transfers palma de mallorca",
          "airport transfers palma majorca",
          "transfers majorca palma airport",
        ],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "Cluster de 2.450/mes. La nota del Excel pide cubrir 'taxi from palma airport': se trata con una sección comparativa (precio cerrado, punto de encuentro, tiempos) sin presentarnos como taxi.",
      },
      es: {
        cluster: "Aeropuerto Palma ES",
        clusterVolume: 530,
        market: "ES",
        primaryKeyword: "traslados aeropuerto palma de mallorca",
        secondaryKeywords: [
          "transfer aeropuerto palma de mallorca",
          "traslado aeropuerto palma de mallorca",
          "traslado desde el aeropuerto de palma de mallorca",
          "traslados en palma de mallorca",
          "traslados aeropuerto mallorca hotel",
        ],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification: "Página espejo de Palma Airport EN (hreflang), cluster ES de 530/mes.",
      },
    },
    content: {
      en: {
        copy: {
          title: "Palma Airport Transfers (PMI) | Private Minibus | youtransfers",
          description:
            "Private transfers from Palma de Mallorca Airport (PMI) to your hotel or villa. Fixed price per vehicle, shown before you book. Families and groups welcome.",
          h1: "Palma Airport Transfers",
          answer:
            "A Palma Airport transfer with youtransfers is a pre-booked private ride from Palma de Mallorca Airport (PMI) to your accommodation anywhere on the island. You see the full price for your vehicle before booking, and only your group travels in it.",
        },
        sections: [
          {
            heading: "How a private airport transfer works",
            paragraphs: [
              "You book online with your flight details, the address of your hotel, villa or apartment and the number of passengers and bags. The booking form shows the total price for the vehicle before asking for any personal details.",
              "On arrival, your driver meets you in the arrivals area and takes you straight to your accommodation, without stops at other hotels.",
            ],
            bullets: [
              "Price per vehicle, fixed when you book",
              "Only your group in the vehicle",
              "Door-to-door, to any address within our service area",
              "Return transfer to the airport in the same booking",
            ],
          },
          {
            heading: "Private transfer or taxi from Palma Airport?",
            paragraphs: [
              "Taxis at Palma Airport are available at the official rank outside arrivals and charge the regulated metered fare. A private transfer is booked in advance: the price is agreed before you travel and the vehicle is chosen for your group and luggage.",
              "For families with children, groups or travellers with a lot of luggage, booking a larger vehicle in advance avoids splitting into several taxis.",
            ],
          },
          {
            heading: "Arriving at Palma de Mallorca Airport",
            paragraphs: [
              "Palma de Mallorca Airport (PMI) is about 8 km east of Palma city. All passenger flights use one terminal building, with arrivals on the ground floor.",
              "After collecting your bags, go through the exit to the arrivals hall, where your driver will be waiting. The exact meeting point and contact number are included in your booking confirmation.",
            ],
          },
          {
            heading: "Popular airport routes",
            paragraphs: [
              "Most of our airport transfers go to the bay of Alcúdia, the south-west resorts of Calvià (Magaluf, Palma Nova, Santa Ponsa), the east coast and Palma city. Each route page shows the approximate distance and journey time.",
            ],
          },
        ],
        faqs: [
          {
            q: "How do I book a transfer from Palma Airport?",
            a: "Enter your pickup (Palma Airport), destination, date, time and passengers in the booking form. You will see the price for each suitable vehicle, choose one, add your details and pay securely online.",
          },
          {
            q: "What should I do if my flight is delayed?",
            a: "Add your flight number when you book so we have your arrival details. If your plans change, contact us using the details in your confirmation.",
          },
          {
            q: "Is the price per person?",
            a: "No. The price is for the whole vehicle and covers everyone travelling in it, within its seat and luggage capacity.",
          },
        ],
      },
      es: {
        copy: {
          title: "Traslados aeropuerto de Palma de Mallorca | Transfer | youtransfers",
          description:
            "Traslados privados desde el aeropuerto de Palma (PMI) a tu hotel o villa. Precio cerrado por vehículo antes de reservar. Familias y grupos.",
          h1: "Traslados desde el aeropuerto de Palma de Mallorca",
          answer:
            "Un traslado desde el aeropuerto de Palma con youtransfers es un servicio privado reservado con antelación desde el aeropuerto (PMI) hasta tu alojamiento en cualquier punto de la isla. Ves el precio total del vehículo antes de reservar y solo viaja tu grupo.",
        },
        sections: [
          {
            heading: "Cómo funciona un traslado privado desde el aeropuerto",
            paragraphs: [
              "Reservas online con los datos del vuelo, la dirección de tu hotel, villa o apartamento y el número de pasajeros y maletas. El formulario muestra el precio total del vehículo antes de pedirte datos personales.",
              "Al llegar, tu conductor te espera en la zona de llegadas y te lleva directo a tu alojamiento, sin paradas en otros hoteles.",
            ],
            bullets: [
              "Precio por vehículo, cerrado al reservar",
              "Solo tu grupo en el vehículo",
              "Puerta a puerta, a cualquier dirección de nuestra zona de servicio",
              "Vuelta al aeropuerto en la misma reserva",
            ],
          },
          {
            heading: "¿Traslado privado o taxi desde el aeropuerto?",
            paragraphs: [
              "Los taxis del aeropuerto de Palma están en la parada oficial junto a llegadas y cobran la tarifa regulada por taxímetro. Un traslado privado se reserva antes: el precio queda acordado antes de viajar y el vehículo se elige según tu grupo y equipaje.",
              "Para familias con niños, grupos o viajeros con mucho equipaje, reservar un vehículo grande evita repartirse en varios taxis.",
            ],
          },
          {
            heading: "Llegar al aeropuerto de Palma de Mallorca",
            paragraphs: [
              "El aeropuerto de Palma (PMI) está a unos 8 km al este de la ciudad. Todos los vuelos de pasajeros usan un único edificio terminal, con las llegadas en la planta baja.",
              "Tras recoger el equipaje, sal al vestíbulo de llegadas, donde te espera tu conductor. El punto de encuentro exacto y el teléfono de contacto figuran en tu confirmación.",
            ],
          },
          {
            heading: "Rutas más solicitadas",
            paragraphs: [
              "La mayoría de traslados van a la bahía de Alcúdia, a las zonas de Calvià (Magaluf, Palmanova, Santa Ponsa), a la costa este y a Palma. Cada página de ruta indica la distancia y el tiempo aproximados.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿Cómo reservo un traslado desde el aeropuerto de Palma?",
            a: "Introduce recogida (aeropuerto de Palma), destino, fecha, hora y pasajeros en el formulario. Verás el precio de cada vehículo adecuado, eliges uno, añades tus datos y pagas de forma segura.",
          },
          {
            q: "¿Qué pasa si mi vuelo se retrasa?",
            a: "Añade tu número de vuelo al reservar para que tengamos los datos de llegada. Si cambian tus planes, contacta con nosotros con los datos de tu confirmación.",
          },
          {
            q: "¿El precio es por persona?",
            a: "No. El precio es por el vehículo completo e incluye a todos los pasajeros dentro de su capacidad de plazas y equipaje.",
          },
        ],
      },
    },
  },
  {
    id: "private",
    flag: "private",
    slug: { en: "private-transfers", es: "transfer-privado-mallorca" },
    icon: "car",
    primaryAction: "booking",
    card: {
      en: { title: "Private transfers", text: "Point-to-point rides anywhere on the island, booked in advance at a fixed price." },
      es: { title: "Transfers privados", text: "Trayectos punto a punto por toda la isla, reservados con precio cerrado." },
    },
    seo: {
      en: {
        cluster: "Private EN",
        clusterVolume: 890,
        market: "UK",
        primaryKeyword: "mallorca private transfers",
        secondaryKeywords: ["majorca private transfers", "private transfer palma airport", "majorca taxi transfers", "mallorca private transfer"],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification: "Cluster de 890/mes con el CPC más alto del nicho (1,10 USD): señal de intención de compra.",
      },
      es: {
        cluster: "Privado / VTC ES",
        clusterVolume: 220,
        market: "ES",
        primaryKeyword: "transfer privado mallorca",
        secondaryKeywords: ["chofer privado mallorca"],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "Desviación: el Excel propone /es/transfer-privado-vtc-mallorca/ con 'vtc mallorca' como principal. Se usa /es/transfer-privado-mallorca/ (URL del brief) y no se usa 'VTC' hasta confirmar la autorización de transporte (brief §17). 'vtc mallorca' queda pendiente de activar.",
      },
    },
    content: {
      en: {
        copy: {
          title: "Mallorca Private Transfers | Fixed Price per Vehicle | youtransfers",
          description:
            "Private transfers across Mallorca (Majorca): airport, hotels, villas, ports and towns. One fixed price per vehicle and only your group on board.",
          h1: "Private Transfers in Mallorca",
          answer:
            "A private transfer in Mallorca is a pre-booked vehicle with a professional driver that takes only your group from one address to another. With youtransfers the price is fixed per vehicle when you book, wherever you travel on the island.",
        },
        sections: [
          {
            heading: "What is included",
            bullets: [
              "A vehicle for your group only, with a professional driver",
              "Door-to-door service between any two addresses in our service area",
              "A price fixed at the time of booking, for the whole vehicle",
              "Room for the luggage you declare when booking",
            ],
          },
          {
            heading: "Journeys we cover",
            paragraphs: [
              "Airport arrivals and departures, transfers between hotels and villas, trips to Palma's port, restaurants or event venues, and journeys between towns. If you need several journeys over a few days, you can book them separately or ask us for a combined quote.",
            ],
          },
          {
            heading: "Private, shared or taxi?",
            paragraphs: [
              "Shared shuttles are cheaper per seat but stop at several hotels. Taxis are available on the spot at regulated fares. A private transfer sits in between: booked in advance, direct, and with a vehicle sized for your group.",
            ],
          },
        ],
        faqs: [
          {
            q: "Can I book a private transfer that does not start at the airport?",
            a: "Yes. Enter any pickup and drop-off address within our service area in the booking form.",
          },
          {
            q: "How far in advance should I book?",
            a: "As early as you can, especially in July and August. The booking form shows real availability for your date.",
          },
        ],
      },
      es: {
        copy: {
          title: "Transfer privado en Mallorca | Precio por vehículo | youtransfers",
          description:
            "Transfers privados por toda Mallorca: aeropuerto, hoteles, villas, puertos y pueblos. Un precio cerrado por vehículo y solo tu grupo a bordo.",
          h1: "Transfer privado en Mallorca",
          answer:
            "Un transfer privado en Mallorca es un vehículo con conductor profesional, reservado con antelación, que lleva solo a tu grupo de una dirección a otra. Con youtransfers el precio queda cerrado por vehículo al reservar, vayas donde vayas en la isla.",
        },
        sections: [
          {
            heading: "Qué incluye",
            bullets: [
              "Un vehículo solo para tu grupo, con conductor profesional",
              "Servicio puerta a puerta entre dos direcciones de nuestra zona de servicio",
              "Precio cerrado al reservar, por vehículo",
              "Espacio para el equipaje que indiques al reservar",
            ],
          },
          {
            heading: "Trayectos que cubrimos",
            paragraphs: [
              "Llegadas y salidas del aeropuerto, traslados entre hoteles y villas, viajes al puerto de Palma, restaurantes o fincas de eventos y trayectos entre pueblos. Si necesitas varios trayectos en distintos días, puedes reservarlos por separado o pedirnos un presupuesto conjunto.",
            ],
          },
          {
            heading: "¿Privado, compartido o taxi?",
            paragraphs: [
              "El shuttle compartido es más barato por plaza pero para en varios hoteles. El taxi se toma en el momento con tarifa regulada. El transfer privado se reserva antes, va directo y el vehículo se ajusta a tu grupo.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿Puedo reservar un transfer que no empiece en el aeropuerto?",
            a: "Sí. Introduce cualquier dirección de recogida y destino dentro de nuestra zona de servicio.",
          },
          {
            q: "¿Con cuánta antelación debo reservar?",
            a: "Cuanto antes, sobre todo en julio y agosto. El formulario muestra la disponibilidad real para tu fecha.",
          },
        ],
      },
    },
  },
  {
    id: "minibus",
    flag: "minibus",
    slug: { en: "minibus-mallorca", es: "minibus-autobus-grupos-mallorca" },
    icon: "bus",
    primaryAction: "booking",
    card: {
      en: { title: "Minibus transfers", text: "Spacious minibuses for families and groups, with room for luggage." },
      es: { title: "Minibús con conductor", text: "Minibuses amplios para familias y grupos, con espacio para el equipaje." },
    },
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "minibus transfer mallorca",
        secondaryKeywords: ["minibus hire with driver mallorca", "palma airport minibus transfer"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification:
          "Sin keyword EN medida en el Excel. Página de producto (flota de minibuses) que apoya el cluster 'Home EN' con el término 'minibus' del title del brief.",
      },
      es: {
        cluster: "Grupos y eventos ES",
        clusterVolume: 240,
        market: "ES",
        primaryKeyword: "minibus mallorca",
        secondaryKeywords: ["minibús con conductor mallorca", "alquiler minibús con conductor mallorca"],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "URL del Excel para el cluster 'Grupos y eventos ES' (240/mes). 'alquiler autobus boda mallorca' se traslada a la página de bodas, más específica, y 'traslados eventos/incentivos' a grupos, para evitar canibalización.",
      },
    },
    content: {
      en: {
        copy: {
          title: "Minibus Transfers in Mallorca with Driver | youtransfers",
          description:
            "Book a minibus with a professional driver in Mallorca for airport transfers, families and groups. Seats and luggage space checked before you pay.",
          h1: "Minibus Transfers in Mallorca",
          answer:
            "youtransfers operates minibuses with professional drivers for airport transfers and journeys across Mallorca. Each booking checks seats and luggage space before you pay, so your whole group and its bags travel together.",
        },
        sections: [
          {
            heading: "Why a minibus",
            paragraphs: [
              "When a group is larger than a standard car, a minibus keeps everyone together and avoids splitting suitcases across several taxis. You pay one price for the vehicle.",
            ],
            bullets: ["Everyone arrives at the same time", "Room for suitcases, pushchairs and sports equipment", "One booking, one driver, one price"],
          },
          {
            heading: "Our fleet",
            paragraphs: [
              "Our fleet page lists each vehicle category with its seats and luggage capacity. The booking form only offers vehicles that fit your group and are available for your date.",
            ],
          },
        ],
        faqs: [
          {
            q: "How many passengers fit in a minibus?",
            a: "It depends on the vehicle category. Seats and luggage capacity are shown for each vehicle in the booking form and on our fleet page.",
          },
          {
            q: "What if our group does not fit in one minibus?",
            a: "If more than one vehicle is needed and available, the booking form shows the total price for all of them. For large groups you can also request a quote.",
          },
        ],
      },
      es: {
        copy: {
          title: "Minibús con conductor en Mallorca | Grupos y familias | youtransfers",
          description:
            "Alquila un minibús con conductor en Mallorca para traslados al aeropuerto, familias y grupos. Plazas y equipaje comprobados antes de pagar.",
          h1: "Minibús con conductor en Mallorca",
          answer:
            "youtransfers opera minibuses con conductor profesional para traslados al aeropuerto y trayectos por toda Mallorca. Cada reserva comprueba plazas y espacio de equipaje antes del pago, para que todo el grupo viaje junto.",
        },
        sections: [
          {
            heading: "Por qué un minibús",
            paragraphs: [
              "Cuando el grupo no cabe en un coche, el minibús mantiene a todos juntos y evita repartir maletas entre varios taxis. Pagas un único precio por el vehículo.",
            ],
            bullets: ["Llegáis todos a la vez", "Espacio para maletas, carritos y material deportivo", "Una reserva, un conductor, un precio"],
          },
          {
            heading: "Nuestra flota",
            paragraphs: [
              "En la página de flota verás cada categoría de vehículo con sus plazas y capacidad de equipaje. El formulario solo ofrece vehículos que se ajustan a tu grupo y están disponibles en tu fecha.",
            ],
          },
          {
            heading: "Eventos, incentivos y bodas",
            paragraphs: [
              "Para varios vehículos o servicios encadenados (congresos, incentivos, bodas), solicita un presupuesto y coordinamos todo con un único interlocutor.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿Cuántas personas caben en un minibús?",
            a: "Depende de la categoría. Las plazas y el equipaje de cada vehículo aparecen en el formulario de reserva y en la página de flota.",
          },
          {
            q: "¿Y si el grupo no cabe en un minibús?",
            a: "Si hacen falta varios vehículos y están disponibles, el formulario muestra el precio total. Para grupos grandes puedes pedir presupuesto.",
          },
        ],
      },
    },
  },
  {
    id: "group",
    flag: "group",
    slug: { en: "group-transfers-mallorca", es: "traslados-grupos-mallorca" },
    icon: "users",
    primaryAction: "quote",
    card: {
      en: { title: "Group transfers", text: "Coordinated transport for groups, incentives and events, with one point of contact." },
      es: { title: "Traslados para grupos", text: "Transporte coordinado para grupos, incentivos y eventos, con un único interlocutor." },
    },
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "group transfers mallorca",
        secondaryKeywords: ["group airport transfer palma", "large group transport mallorca"],
        intent: "Comercial",
        priority: "Media",
        source: "proposed",
        justification: "Sin dato en el Excel. Línea de negocio del brief con ticket alto (brandbook: 'Grupos y eventos').",
      },
      es: {
        cluster: "Grupos y eventos ES",
        clusterVolume: null,
        market: "ES",
        primaryKeyword: "traslados grupos mallorca",
        secondaryKeywords: ["traslados eventos mallorca", "servicio de transfer para incentivos en mallorca"],
        intent: "Transaccional",
        priority: "Media",
        source: "excel",
        justification:
          "Recoge 'traslados eventos mallorca' (20) y 'servicio de transfer para incentivos en mallorca' (20) del cluster Grupos y eventos ES, separándolos de la página de minibús.",
      },
    },
    content: {
      en: {
        copy: {
          title: "Group Transfers in Mallorca | Events & Incentives | youtransfers",
          description:
            "Transport for groups in Mallorca: airport arrivals, incentives, conferences and events. Several vehicles coordinated by one team. Request a group quote.",
          h1: "Group Transfers in Mallorca",
          answer:
            "youtransfers organises transport for groups in Mallorca, from a family reunion arriving on several flights to incentive trips and conferences. We plan the vehicles, timings and pickups, and you deal with one point of contact.",
        },
        sections: [
          {
            heading: "How we plan group transport",
            bullets: [
              "Arrival lists with several flights grouped into sensible pickups",
              "Vehicles assigned by passenger and luggage numbers",
              "Fixed schedule for venue, hotel and airport runs",
              "One contact person before and during the event",
            ],
          },
          {
            heading: "Request a quote",
            paragraphs: [
              "Tell us the dates, approximate number of people, pickup and drop-off points and any special requirements. We reply with a written quote. For simple groups that fit in one or two vehicles, you can also book online straight away.",
            ],
          },
        ],
        faqs: [
          {
            q: "Can you handle guests arriving on different flights?",
            a: "Yes. Send us the arrival list and we group pickups by time, or arrange separate vehicles when needed.",
          },
          {
            q: "How far in advance should we book group transport?",
            a: "As early as possible, especially for summer dates and events with many guests.",
          },
        ],
      },
      es: {
        copy: {
          title: "Traslados para grupos en Mallorca | Eventos | youtransfers",
          description:
            "Transporte para grupos en Mallorca: llegadas al aeropuerto, incentivos, congresos y eventos. Varios vehículos coordinados. Solicita presupuesto.",
          h1: "Traslados para grupos en Mallorca",
          answer:
            "youtransfers organiza el transporte de grupos en Mallorca, desde una familia que llega en varios vuelos hasta viajes de incentivo y congresos. Planificamos vehículos, horarios y recogidas con un único interlocutor.",
        },
        sections: [
          {
            heading: "Cómo planificamos el transporte de grupos",
            bullets: [
              "Listas de llegadas con varios vuelos agrupadas en recogidas lógicas",
              "Vehículos asignados según pasajeros y equipaje",
              "Horario cerrado para traslados a fincas, hoteles y aeropuerto",
              "Una persona de contacto antes y durante el evento",
            ],
          },
          {
            heading: "Solicita presupuesto",
            paragraphs: [
              "Indícanos fechas, número aproximado de personas, puntos de recogida y destino y cualquier necesidad especial. Te respondemos con un presupuesto por escrito. Si el grupo cabe en uno o dos vehículos, también puedes reservar online.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿Gestionáis invitados que llegan en vuelos distintos?",
            a: "Sí. Envíanos la lista de llegadas y agrupamos recogidas por horario o asignamos vehículos separados.",
          },
          {
            q: "¿Con cuánta antelación hay que reservar?",
            a: "Lo antes posible, sobre todo para fechas de verano y eventos con muchos invitados.",
          },
        ],
      },
    },
  },
  {
    id: "wedding",
    flag: "wedding",
    slug: { en: "wedding-transfers-mallorca", es: "transporte-bodas-mallorca" },
    icon: "heart",
    primaryAction: "quote",
    card: {
      en: { title: "Wedding & event transport", text: "Guest shuttles between hotels, ceremony and venue, planned to the minute." },
      es: { title: "Bodas y eventos", text: "Traslados de invitados entre hoteles, ceremonia y finca, planificados al minuto." },
    },
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "wedding transport mallorca",
        secondaryKeywords: ["wedding guest transfers mallorca", "wedding minibus mallorca"],
        intent: "Comercial",
        priority: "Media",
        source: "proposed",
        justification: "Sin dato EN en el Excel. Mercado de bodas de destino británico; ticket alto.",
      },
      es: {
        cluster: "Grupos y eventos ES",
        clusterVolume: null,
        market: "ES",
        primaryKeyword: "alquiler autobus boda mallorca",
        secondaryKeywords: ["transporte invitados boda mallorca", "minibús boda mallorca"],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "Desviación justificada: 'alquiler autobus boda mallorca' (100/mes, prioridad Alta) está en el cluster Grupos y eventos ES; se asigna a esta URL específica de bodas para responder mejor la intención.",
      },
    },
    content: {
      en: {
        copy: {
          title: "Wedding Transport in Mallorca | Guest Transfers | youtransfers",
          description:
            "Wedding transport in Mallorca: guest transfers between hotels, ceremony and venue, plus airport arrivals. One coordinator, clear schedule. Request a quote.",
          h1: "Wedding Transport in Mallorca",
          answer:
            "youtransfers provides wedding transport in Mallorca: guest shuttles between hotels, the ceremony and the venue, plus airport arrivals for your guests. We build the schedule with you or your wedding planner and stay on the same phone line on the day.",
        },
        sections: [
          {
            heading: "What we coordinate",
            bullets: [
              "Airport arrivals for guests on different flights",
              "Shuttles from hotels to the ceremony and on to the venue",
              "Late-night return runs at fixed times",
              "A shared schedule for you, your planner and the venue",
            ],
          },
          {
            heading: "Working with wedding planners",
            paragraphs: [
              "If you work with a planner, we coordinate directly with them so timings match the ceremony and venue. Rural fincas often have narrow access roads; we check access before confirming the vehicle.",
            ],
          },
        ],
        faqs: [
          {
            q: "Can a minibus wait at the venue during the celebration?",
            a: "Waiting time and return runs are planned in the quote, so you know the schedule and cost in advance.",
          },
          {
            q: "Do you check access to rural venues?",
            a: "Yes. Some fincas have narrow lanes, so we confirm vehicle access before the wedding.",
          },
        ],
      },
      es: {
        copy: {
          title: "Transporte para bodas en Mallorca | Minibús | youtransfers",
          description:
            "Transporte para bodas en Mallorca: traslados de invitados entre hoteles, ceremonia y finca, y llegadas al aeropuerto. Un coordinador. Pide presupuesto.",
          h1: "Transporte para bodas en Mallorca",
          answer:
            "youtransfers organiza el transporte de bodas en Mallorca: traslados de invitados entre hoteles, ceremonia y finca, y llegadas al aeropuerto. Preparamos el horario contigo o con tu wedding planner y el día de la boda hay un único teléfono.",
        },
        sections: [
          {
            heading: "Qué coordinamos",
            bullets: [
              "Llegadas de invitados en vuelos distintos",
              "Traslados de hoteles a la ceremonia y después a la finca",
              "Regresos nocturnos con horarios fijos",
              "Un horario compartido contigo, tu planner y la finca",
            ],
          },
          {
            heading: "Con wedding planners",
            paragraphs: [
              "Si trabajas con una wedding planner, nos coordinamos con ella para encajar los tiempos con la ceremonia y la finca. Muchas fincas rurales tienen accesos estrechos: lo comprobamos antes de confirmar el vehículo.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿El minibús puede esperar en la finca?",
            a: "Las esperas y los regresos se planifican en el presupuesto, así conoces el horario y el coste por adelantado.",
          },
          {
            q: "¿Comprobáis el acceso a fincas rurales?",
            a: "Sí. Algunas fincas tienen caminos estrechos y confirmamos el acceso antes de la boda.",
          },
        ],
      },
    },
  },
  {
    id: "hotelVilla",
    flag: "hotelVilla",
    slug: { en: "hotel-villa-transfers", es: "traslados-hoteles-villas" },
    icon: "hotel",
    primaryAction: "booking",
    card: {
      en: { title: "Hotel & villa transfers", text: "Door-to-door to hotels, holiday rentals and private villas across the island." },
      es: { title: "Hoteles y villas", text: "Puerta a puerta a hoteles, alquileres vacacionales y villas de toda la isla." },
    },
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "villa transfers mallorca",
        secondaryKeywords: ["hotel transfers mallorca", "airport to villa transfer mallorca", "resort transfers majorca"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification:
          "'resort transfers majorca' (150/mes) pertenece al cluster Home EN; aquí solo como secundaria de apoyo. Villa transfers: oportunidad propuesta.",
      },
      es: {
        cluster: null,
        clusterVolume: null,
        market: "ES",
        primaryKeyword: "traslados hoteles villas mallorca",
        secondaryKeywords: ["traslado aeropuerto villa mallorca"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification:
          "'traslados aeropuerto mallorca hotel' (30/mes) se mantiene en la página del aeropuerto según el Excel; esta URL cubre villas y alojamientos rurales.",
      },
    },
    content: {
      en: {
        copy: {
          title: "Hotel & Villa Transfers in Mallorca | youtransfers",
          description:
            "Private transfers to hotels, villas and holiday rentals in Mallorca. Door-to-door, with access notes for rural fincas. Fixed price per vehicle.",
          h1: "Hotel and Villa Transfers in Mallorca",
          answer:
            "youtransfers takes you door-to-door between Palma Airport and your hotel, villa or holiday rental anywhere in Mallorca. For rural villas we use your access notes so the driver finds the gate first time.",
        },
        sections: [
          {
            heading: "Villas and rural fincas",
            paragraphs: [
              "Many villas are reached by country lanes without street numbers. Add a map pin, gate code or directions when you book and we share them with your driver.",
            ],
          },
          {
            heading: "For hotels and property managers",
            paragraphs: [
              "Hotels, villa managers and holiday rental companies can work with us as partners to offer transfers to their guests. See our partners page.",
            ],
          },
        ],
        faqs: [
          {
            q: "What if my villa has no street address?",
            a: "Add a map link or directions in the notes. The driver receives them with the booking.",
          },
        ],
      },
      es: {
        copy: {
          title: "Traslados a hoteles y villas en Mallorca | youtransfers",
          description:
            "Traslados privados a hoteles, villas y alquileres vacacionales en Mallorca. Puerta a puerta, con indicaciones para fincas rurales. Precio por vehículo.",
          h1: "Traslados a hoteles y villas en Mallorca",
          answer:
            "youtransfers te lleva puerta a puerta entre el aeropuerto de Palma y tu hotel, villa o alquiler vacacional en cualquier punto de Mallorca. En villas rurales usamos tus indicaciones para encontrar la entrada a la primera.",
        },
        sections: [
          {
            heading: "Villas y fincas rurales",
            paragraphs: [
              "Muchas villas están en caminos sin número. Añade una ubicación, el código de la cancela o indicaciones al reservar y se las pasamos a tu conductor.",
            ],
          },
          {
            heading: "Para hoteles y gestores de villas",
            paragraphs: ["Hoteles, gestores de villas y empresas de alquiler vacacional pueden colaborar con nosotros para ofrecer traslados a sus huéspedes. Consulta la página de colaboradores."],
          },
        ],
        faqs: [
          {
            q: "¿Y si mi villa no tiene dirección postal?",
            a: "Añade un enlace de mapa o indicaciones en las observaciones. El conductor las recibe con la reserva.",
          },
        ],
      },
    },
  },
  {
    id: "corporate",
    flag: "corporate",
    slug: { en: "corporate-transfers-mallorca", es: "transporte-corporativo-mallorca" },
    icon: "briefcase",
    primaryAction: "quote",
    card: {
      en: { title: "Corporate transport", text: "Punctual transfers for business travellers, teams and conferences, with invoices." },
      es: { title: "Transporte corporativo", text: "Traslados puntuales para viajeros de empresa, equipos y congresos, con factura." },
    },
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "corporate transfers mallorca",
        secondaryKeywords: ["business transfers palma", "conference transport mallorca"],
        intent: "Comercial",
        priority: "Baja",
        source: "proposed",
        justification: "Sin dato en el Excel. Segmento 'Viajeros de negocios' del brandbook.",
      },
      es: {
        cluster: null,
        clusterVolume: null,
        market: "ES",
        primaryKeyword: "transporte corporativo mallorca",
        secondaryKeywords: ["traslados empresas mallorca", "transporte congresos mallorca"],
        intent: "Comercial",
        priority: "Baja",
        source: "proposed",
        justification: "Sin dato en el Excel. Segmento B2B del brandbook.",
      },
    },
    content: {
      en: {
        copy: {
          title: "Corporate Transfers in Mallorca | Business Travel | youtransfers",
          description:
            "Corporate transport in Mallorca for business travellers, teams and conferences. Punctual pickups, clear invoices and one account contact.",
          h1: "Corporate Transfers in Mallorca",
          answer:
            "youtransfers provides corporate transport in Mallorca for business travellers, visiting teams and conferences. Pickups are planned around flights and meeting times, and every journey comes with a clear invoice.",
        },
        sections: [
          {
            heading: "For companies",
            bullets: ["Invoices with your company details", "Recurring and multi-leg journeys", "Passenger lists for conferences and incentives", "One contact for bookings and changes"],
          },
        ],
        faqs: [
          {
            q: "Can we receive a single monthly invoice?",
            a: "Account billing for regular corporate clients can be agreed. Contact us with your expected volume.",
          },
        ],
      },
      es: {
        copy: {
          title: "Transporte corporativo en Mallorca | Empresas | youtransfers",
          description:
            "Transporte corporativo en Mallorca para viajeros de empresa, equipos y congresos. Recogidas puntuales, facturas claras y un contacto de cuenta.",
          h1: "Transporte corporativo en Mallorca",
          answer:
            "youtransfers ofrece transporte corporativo en Mallorca para viajeros de empresa, equipos y congresos. Planificamos las recogidas según vuelos y reuniones y cada trayecto lleva su factura.",
        },
        sections: [
          {
            heading: "Para empresas",
            bullets: ["Facturas con los datos de tu empresa", "Trayectos recurrentes y encadenados", "Listas de pasajeros para congresos e incentivos", "Un contacto para reservas y cambios"],
          },
        ],
        faqs: [
          {
            q: "¿Podemos recibir una factura mensual?",
            a: "La facturación por cuenta para clientes recurrentes se puede acordar. Contacta con nosotros indicando el volumen previsto.",
          },
        ],
      },
    },
  },
  {
    id: "golf",
    flag: "golf",
    slug: { en: "golf-transfers-mallorca", es: "traslados-golf-mallorca" },
    icon: "flag",
    primaryAction: "booking",
    card: {
      en: { title: "Golf transfers", text: "Transfers with room for golf bags." },
      es: { title: "Traslados de golf", text: "Traslados con espacio para bolsas de golf." },
    },
    seo: {
      en: {
        cluster: null, clusterVolume: null, market: "UK", primaryKeyword: "golf transfers mallorca", secondaryKeywords: [],
        intent: "Transaccional", priority: "Baja", source: "proposed",
        justification: "Servicio NO publicado hasta confirmar disponibilidad operativa (brief §2).",
      },
      es: {
        cluster: null, clusterVolume: null, market: "ES", primaryKeyword: "traslados golf mallorca", secondaryKeywords: [],
        intent: "Transaccional", priority: "Baja", source: "proposed",
        justification: "Servicio NO publicado hasta confirmar disponibilidad operativa (brief §2).",
      },
    },
    content: {
      en: { copy: { title: "Golf Transfers in Mallorca | youtransfers", description: "Golf transfers in Mallorca.", h1: "Golf Transfers in Mallorca" }, sections: [] },
      es: { copy: { title: "Traslados de golf en Mallorca | youtransfers", description: "Traslados de golf en Mallorca.", h1: "Traslados de golf en Mallorca" }, sections: [] },
    },
  },
  {
    id: "cycling",
    flag: "cycling",
    slug: { en: "cycling-transfers-mallorca", es: "traslados-ciclistas-mallorca" },
    icon: "bike",
    primaryAction: "booking",
    card: {
      en: { title: "Cycling transfers", text: "Transfers for cyclists and bikes." },
      es: { title: "Traslados para ciclistas", text: "Traslados para ciclistas y bicicletas." },
    },
    seo: {
      en: {
        cluster: null, clusterVolume: null, market: "UK", primaryKeyword: "cycling transfers mallorca", secondaryKeywords: [],
        intent: "Transaccional", priority: "Baja", source: "proposed",
        justification: "Servicio NO publicado hasta confirmar disponibilidad operativa (brief §2).",
      },
      es: {
        cluster: null, clusterVolume: null, market: "ES", primaryKeyword: "traslados ciclistas mallorca", secondaryKeywords: [],
        intent: "Transaccional", priority: "Baja", source: "proposed",
        justification: "Servicio NO publicado hasta confirmar disponibilidad operativa (brief §2).",
      },
    },
    content: {
      en: { copy: { title: "Cycling Transfers in Mallorca | youtransfers", description: "Cycling transfers in Mallorca.", h1: "Cycling Transfers in Mallorca" }, sections: [] },
      es: { copy: { title: "Traslados para ciclistas en Mallorca | youtransfers", description: "Traslados para ciclistas en Mallorca.", h1: "Traslados para ciclistas en Mallorca" }, sections: [] },
    },
  },
];

export const serviceById = new Map(services.map((s) => [s.id, s]));
