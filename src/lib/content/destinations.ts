import type { Localized } from "@/lib/i18n/locales";
import type { Faq, SeoMapping } from "./types";

/**
 * Route landing pages: Palma de Mallorca Airport (PMI) → destination.
 *
 * Distances and times are ESTIMATES (routeDataStatus: "estimate") based on the usual motorway
 * route in normal traffic. They are shown as "approx." and must be verified with the routing
 * provider before launch (scripts/verify-routes.ts, docs/LAUNCH_CHECKLIST.md).
 * Prices are never written here: "from" prices come only from the live pricing engine.
 */

export interface DestinationCopy {
  name: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  about: string[];
  journey: string;
  tips: string[];
  faqs: Faq[];
  cardText: string;
}

export interface Destination {
  id: string;
  priority: 1 | 2;
  slug: Localized<string>;
  coords: { lat: number; lng: number };
  approxKm: number;
  approxMinutes: number;
  routeDataStatus: "estimate" | "verified";
  homeCard: boolean;
  nearby: string[];
  /** Matches the place id in the gazetteer used to preselect the booking widget. */
  placeId: string;
  seo: Localized<SeoMapping>;
  copy: Localized<DestinationCopy>;
}

export const PMI = { lat: 39.5517, lng: 2.7388 };

const proposedEs = (kw: string, secondary: string[], justification: string): SeoMapping => ({
  cluster: null,
  clusterVolume: null,
  market: "ES",
  primaryKeyword: kw,
  secondaryKeywords: secondary,
  intent: "Transaccional",
  priority: "Media",
  source: "proposed",
  justification,
});

const ES_JUSTIFICATION =
  "Equivalente hreflang de la landing inglesa. El Excel no recoge volumen ES por destino: oportunidad propuesta, no validada.";

export const destinations: Destination[] = [
  // ───────────────────────────── PRIORITY 1 ─────────────────────────────
  {
    id: "alcudia",
    priority: 1,
    slug: { en: "palma-airport-to-alcudia", es: "traslado-aeropuerto-palma-alcudia" },
    coords: { lat: 39.8533, lng: 3.1214 },
    approxKm: 60,
    approxMinutes: 50,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["port-alcudia", "playa-de-muro", "puerto-pollensa", "can-picafort"],
    placeId: "alcudia",
    seo: {
      en: {
        cluster: "Alcudia EN",
        clusterVolume: 990,
        market: "UK",
        primaryKeyword: "taxi from palma airport to alcudia",
        secondaryKeywords: [
          "transfer from palma airport to alcudia",
          "how much is a taxi from palma airport to alcudia",
          "palma airport to alcudia transfer time",
          "palma to alcudia transfer time",
          "transfer from palma to alcudia",
          "alcudia transfer",
        ],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "Destino n.º 1 del estudio (990 búsquedas/mes en el cluster). Intención mixta precio + tiempo: la página responde ambas en la primera pantalla.",
      },
      es: proposedEs("traslado aeropuerto palma alcudia", ["transfer aeropuerto palma alcudia", "taxi aeropuerto palma alcudia"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Alcudia",
        title: "Palma Airport to Alcudia Transfer | Private Minibus | youtransfers",
        description:
          "Private transfers from Palma Airport (PMI) to Alcudia and Port d'Alcudia. About 60 km, around 50 minutes. Fixed price per vehicle, families and groups welcome.",
        h1: "Private Transfers from Palma Airport to Alcudia",
        answer:
          "youtransfers provides private minibus transfers from Palma de Mallorca Airport (PMI) to Alcudia, including Port d'Alcudia and nearby accommodation. The drive is about 60 km and usually takes around 50 minutes. You book one vehicle for your family or group and travel directly to your door.",
        about: [
          "Alcudia sits on Mallorca's north coast, between the bays of Pollença and Alcúdia. The walled old town has medieval gates, narrow streets and the remains of the Roman city of Pollentia just outside the walls.",
          "Most hotels and apartments are a few kilometres away along the bay of Alcúdia, where a long sandy beach with shallow water makes it one of the island's most popular areas for families.",
        ],
        journey:
          "From the airport the route takes the Ma-19 and then the Ma-13 motorway north through the centre of the island, past Inca, before reaching the coast. It is motorway for most of the way, so the journey is usually smooth. Summer Saturdays and arrival peaks can add time.",
        tips: [
          "Tell us your exact hotel or villa address: Alcudia covers the old town, the port and the hotel strip along the bay.",
          "Travelling with a pushchair or extra suitcases? Add them when you book so we assign a vehicle with enough space.",
          "The old town hosts a popular market on Tuesday and Sunday mornings, so traffic around the walls is busier then.",
        ],
        faqs: [
          {
            q: "How long is the transfer from Palma Airport to Alcudia?",
            a: "The drive is about 60 km and usually takes around 50 minutes in normal traffic. Peak arrival times on summer weekends can add 10–15 minutes.",
          },
          {
            q: "How much is a transfer from Palma Airport to Alcudia?",
            a: "The price depends on the vehicle, the number of passengers and the date. Enter your journey in the booking form to see the total price for your vehicle before you give any personal details.",
          },
          {
            q: "Do you drop off in Port d'Alcudia and Playa de Muro too?",
            a: "Yes. We take you to the exact address of your hotel, apartment or villa anywhere in the Alcudia area, including Port d'Alcudia and Playa de Muro.",
          },
        ],
        cardText: "Old town walls, Roman ruins and a long family beach on the north coast.",
      },
      es: {
        name: "Alcúdia",
        title: "Traslado aeropuerto Palma a Alcúdia | Transfer privado | youtransfers",
        description:
          "Traslados privados desde el aeropuerto de Palma (PMI) a Alcúdia y Port d'Alcúdia. Unos 60 km, alrededor de 50 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Alcúdia",
        answer:
          "youtransfers ofrece traslados privados en minibús desde el aeropuerto de Palma (PMI) a Alcúdia, Port d'Alcúdia y alojamientos cercanos. Son unos 60 km y el trayecto suele durar unos 50 minutos. Reservas un vehículo para tu familia o grupo y vas directo a tu alojamiento.",
        about: [
          "Alcúdia está en la costa norte, entre las bahías de Pollença y Alcúdia. Su casco antiguo amurallado conserva puertas medievales, calles estrechas y, justo fuera de la muralla, los restos de la ciudad romana de Pollentia.",
          "La mayoría de hoteles y apartamentos están a pocos kilómetros, a lo largo de la bahía de Alcúdia: una playa larga de arena y aguas poco profundas, muy elegida por familias.",
        ],
        journey:
          "Desde el aeropuerto se toma la Ma-19 y después la autopista Ma-13 hacia el norte, por el centro de la isla y pasando por Inca. Casi todo el recorrido es autopista. Los sábados de verano y las horas punta de llegadas pueden alargarlo.",
        tips: [
          "Indica la dirección exacta: Alcúdia incluye el casco antiguo, el puerto y la zona hotelera de la bahía.",
          "¿Viajas con carrito o maletas extra? Añádelos al reservar para asignar un vehículo con espacio suficiente.",
          "Los martes y domingos por la mañana hay mercado junto a la muralla y el tráfico es más lento.",
        ],
        faqs: [
          {
            q: "¿Cuánto se tarda del aeropuerto de Palma a Alcúdia?",
            a: "Son unos 60 km y unos 50 minutos con tráfico normal. En horas punta de verano puede tardarse entre 10 y 15 minutos más.",
          },
          {
            q: "¿Cuánto cuesta el traslado del aeropuerto de Palma a Alcúdia?",
            a: "Depende del vehículo, del número de pasajeros y de la fecha. Introduce tu trayecto en el formulario y verás el precio total del vehículo antes de dar tus datos personales.",
          },
          {
            q: "¿Lleváis también a Port d'Alcúdia y Playa de Muro?",
            a: "Sí. Te llevamos a la dirección exacta de tu hotel, apartamento o villa en toda la zona de Alcúdia, incluidos Port d'Alcúdia y Playa de Muro.",
          },
        ],
        cardText: "Murallas, ruinas romanas y una playa larga para familias en el norte.",
      },
    },
  },
  {
    id: "magaluf",
    priority: 1,
    slug: { en: "palma-airport-to-magaluf", es: "traslado-aeropuerto-palma-magaluf" },
    coords: { lat: 39.5065, lng: 2.5353 },
    approxKm: 26,
    approxMinutes: 25,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["palmanova", "santa-ponsa", "palma", "andratx"],
    placeId: "magaluf",
    seo: {
      en: {
        cluster: "Magaluf EN",
        clusterVolume: 500,
        market: "UK",
        primaryKeyword: "how much is a taxi from palma airport to magaluf",
        secondaryKeywords: ["taxi price from palma airport to magaluf", "transfer from palma airport to magaluf"],
        intent: "Informacional (precio)",
        priority: "Alta",
        source: "excel",
        justification:
          "Cluster de 500/mes con intención de precio. La nota del Excel pide mostrar el precio en la primera pantalla: el widget preconfigurado calcula el precio real sin pedir datos personales.",
      },
      es: proposedEs("traslado aeropuerto palma magaluf", ["transfer aeropuerto magaluf", "taxi aeropuerto palma magaluf"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Magaluf",
        title: "Palma Airport to Magaluf Transfer | Fixed Price | youtransfers",
        description:
          "Private transfer from Palma Airport to Magaluf: about 26 km, around 25 minutes. See your fixed price per vehicle instantly. Minibuses for families and groups.",
        h1: "Private Transfers from Palma Airport to Magaluf",
        answer:
          "A private transfer from Palma de Mallorca Airport (PMI) to Magaluf covers about 26 km and usually takes around 25 minutes along the Ma-1 motorway. With youtransfers you see the fixed price for your whole vehicle before booking, with no per-person charges.",
        about: [
          "Magaluf is in the municipality of Calvià, on the south-west coast. It has a wide sandy beach, a busy seafront and a large choice of hotels, from family resorts to adults-only stays.",
          "It is a short drive from Palmanova, Portals Nous and Santa Ponsa, so it works well as a base for exploring the south-west.",
        ],
        journey:
          "The route skirts Palma on the Ma-20 ring road and continues west on the Ma-1 motorway. It is one of the shortest resort transfers on the island. In July and August, traffic on the ring road can add a few minutes at peak times.",
        tips: [
          "Groups of friends: one minibus usually costs less per head than several taxis, and you all arrive together.",
          "If your hotel has a specific entrance or drop-off point, add it in the notes.",
          "Book your return transfer at the same time so your ride to the airport is planned from day one.",
        ],
        faqs: [
          {
            q: "How long does it take from Palma Airport to Magaluf?",
            a: "About 25 minutes in normal traffic for roughly 26 km. Allow a little more at summer peak times.",
          },
          {
            q: "How much is a taxi or transfer from Palma Airport to Magaluf?",
            a: "With youtransfers the price is per vehicle and fixed when you book. Enter your date and number of passengers in the form above to see the exact total.",
          },
          {
            q: "Can a group of 10 travel together to Magaluf?",
            a: "Yes, as long as a vehicle with enough seats and luggage space is available for your date. The booking form checks capacity and availability before showing the price.",
          },
        ],
        cardText: "South-west resort with a wide beach, about 25 minutes from the airport.",
      },
      es: {
        name: "Magaluf",
        title: "Traslado aeropuerto de Palma a Magaluf | Precio cerrado | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Magaluf: unos 26 km, unos 25 minutos. Consulta al instante el precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Magaluf",
        answer:
          "Un traslado privado del aeropuerto de Palma (PMI) a Magaluf recorre unos 26 km y suele durar unos 25 minutos por la autopista Ma-1. Con youtransfers ves el precio cerrado del vehículo completo antes de reservar, sin cobros por persona.",
        about: [
          "Magaluf pertenece a Calvià, en la costa suroeste. Tiene una playa amplia de arena, un paseo animado y mucha oferta hotelera, desde hoteles familiares hasta alojamientos solo para adultos.",
          "Está a pocos minutos de Palmanova, Portals Nous y Santa Ponsa, una buena base para recorrer el suroeste.",
        ],
        journey:
          "El trayecto rodea Palma por la Ma-20 y sigue hacia el oeste por la autopista Ma-1. Es uno de los traslados más cortos de la isla. En julio y agosto la vía de cintura puede sumar unos minutos en horas punta.",
        tips: [
          "Grupos de amigos: un minibús suele salir más barato por persona que varios taxis y llegáis juntos.",
          "Si tu hotel tiene una entrada concreta, indícala en las observaciones.",
          "Reserva también la vuelta y deja planificado el regreso al aeropuerto desde el primer día.",
        ],
        faqs: [
          {
            q: "¿Cuánto se tarda del aeropuerto de Palma a Magaluf?",
            a: "Unos 25 minutos con tráfico normal para unos 26 km. En verano, en horas punta, puede tardarse algo más.",
          },
          {
            q: "¿Cuánto cuesta el traslado del aeropuerto a Magaluf?",
            a: "El precio es por vehículo y queda cerrado al reservar. Introduce fecha y pasajeros en el formulario para ver el total exacto.",
          },
          {
            q: "¿Puede viajar junto un grupo de 10 personas?",
            a: "Sí, siempre que haya un vehículo con plazas y espacio de equipaje suficientes para tu fecha. El formulario comprueba capacidad y disponibilidad antes de mostrar el precio.",
          },
        ],
        cardText: "Playa amplia en el suroeste, a unos 25 minutos del aeropuerto.",
      },
    },
  },
  {
    id: "palmanova",
    priority: 1,
    slug: { en: "palma-airport-to-palmanova", es: "traslado-aeropuerto-palma-palmanova" },
    coords: { lat: 39.5235, lng: 2.5395 },
    approxKm: 24,
    approxMinutes: 22,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["magaluf", "santa-ponsa", "palma"],
    placeId: "palmanova",
    seo: {
      en: {
        cluster: "Palma Nova EN",
        clusterVolume: 500,
        market: "UK",
        primaryKeyword: "transfer from palma airport to palma nova",
        secondaryKeywords: ["taxi from palma airport to palma nova", "cost of taxi from palma airport to palma nova"],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "Cluster de 500/mes. Los usuarios escriben 'Palma Nova' (separado): se usa esa forma en title/H1 junto a la oficial 'Palmanova'.",
      },
      es: proposedEs("traslado aeropuerto palma palmanova", ["transfer aeropuerto palmanova", "taxi aeropuerto palmanova"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Palma Nova",
        title: "Palma Airport to Palma Nova Transfer | Private | youtransfers",
        description:
          "Private transfer from Palma Airport to Palma Nova (Palmanova): about 24 km, around 22 minutes. Fixed price per vehicle, ideal for families and groups.",
        h1: "Private Transfers from Palma Airport to Palma Nova",
        answer:
          "youtransfers runs private transfers from Palma de Mallorca Airport (PMI) to Palma Nova (Palmanova). The journey is about 24 km and usually takes around 22 minutes. You pay one fixed price for the whole vehicle, whether you are two people or a group.",
        about: [
          "Palma Nova is a resort in Calvià with three sheltered sandy beaches and a long promenade. Calm water and a compact centre make it a favourite with families.",
          "It sits right next to Magaluf, and Palma's old town is about 20 minutes away by road.",
        ],
        journey:
          "The route follows the Ma-20 ring road around Palma and then the Ma-1 motorway west. Palma Nova is one of the first exits after Portals Nous, so the drive is short and simple.",
        tips: [
          "Palma Nova and Magaluf share streets: give us the full hotel name and address to avoid any confusion.",
          "Child seats: tell us the age and weight of each child when you book.",
          "Late arrival? Add your flight number so we can plan around your landing time.",
        ],
        faqs: [
          {
            q: "How far is Palma Nova from Palma Airport?",
            a: "About 24 km by road, usually around 22 minutes in normal traffic.",
          },
          {
            q: "What is the cost of a transfer from Palma Airport to Palma Nova?",
            a: "The price is fixed per vehicle and depends on the vehicle size and date. You see the full total in the booking form before entering personal details.",
          },
          {
            q: "Is Palma Nova the same as Palmanova?",
            a: "Yes. The official name is Palmanova; many visitors write it as Palma Nova. Both refer to the resort in Calvià, west of Palma.",
          },
        ],
        cardText: "Three sheltered beaches and a family promenade in Calvià.",
      },
      es: {
        name: "Palmanova",
        title: "Traslado aeropuerto Palma–Palmanova | Transfer privado | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Palmanova: unos 24 km, unos 22 minutos. Precio cerrado por vehículo, ideal para familias y grupos.",
        h1: "Traslados privados del aeropuerto de Palma a Palmanova",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) a Palmanova. Son unos 24 km y unos 22 minutos. Pagas un precio cerrado por el vehículo completo, seáis dos personas o un grupo.",
        about: [
          "Palmanova es una zona turística de Calvià con tres playas de arena resguardadas y un paseo marítimo largo. Sus aguas tranquilas la hacen muy familiar.",
          "Está junto a Magaluf y a unos 20 minutos del casco antiguo de Palma.",
        ],
        journey:
          "Se rodea Palma por la Ma-20 y se sigue por la autopista Ma-1 hacia el oeste. Palmanova es de las primeras salidas tras Portals Nous: un trayecto corto y sencillo.",
        tips: [
          "Palmanova y Magaluf comparten calles: indica el nombre completo y la dirección del hotel.",
          "Sillas infantiles: indica la edad y el peso de cada niño al reservar.",
          "¿Llegas tarde? Añade tu número de vuelo para planificar la recogida.",
        ],
        faqs: [
          {
            q: "¿A qué distancia está Palmanova del aeropuerto?",
            a: "A unos 24 km por carretera, unos 22 minutos con tráfico normal.",
          },
          {
            q: "¿Cuánto cuesta el traslado a Palmanova?",
            a: "El precio es cerrado por vehículo y depende del tamaño y la fecha. Verás el total en el formulario antes de dar tus datos.",
          },
          {
            q: "¿Palma Nova y Palmanova son lo mismo?",
            a: "Sí. El nombre oficial es Palmanova; muchos visitantes lo escriben separado. Es la zona de Calvià al oeste de Palma.",
          },
        ],
        cardText: "Tres playas resguardadas y un paseo familiar en Calvià.",
      },
    },
  },
  {
    id: "santa-ponsa",
    priority: 1,
    slug: { en: "palma-airport-to-santa-ponsa", es: "traslado-aeropuerto-palma-santa-ponsa" },
    coords: { lat: 39.5103, lng: 2.4777 },
    approxKm: 31,
    approxMinutes: 28,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["magaluf", "palmanova", "andratx", "port-andratx"],
    placeId: "santa-ponsa",
    seo: {
      en: {
        cluster: "Santa Ponsa EN",
        clusterVolume: 150,
        market: "UK",
        primaryKeyword: "taxi from palma airport to santa ponsa",
        secondaryKeywords: ["transfer palma airport to santa ponsa", "santa ponsa transfer"],
        intent: "Transaccional",
        priority: "Media",
        source: "excel",
        justification:
          "Cluster 150/mes; el término 'ponsa' suma 640/mes según el Excel. Se trabajan variantes 'transfer' como secundarias (propuestas).",
      },
      es: proposedEs("traslado aeropuerto palma santa ponsa", ["transfer aeropuerto santa ponsa"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Santa Ponsa",
        title: "Palma Airport to Santa Ponsa Transfer | Private | youtransfers",
        description:
          "Private transfers from Palma Airport to Santa Ponsa: about 31 km, around 28 minutes. Fixed price per vehicle, minibuses for families and groups.",
        h1: "Private Transfers from Palma Airport to Santa Ponsa",
        answer:
          "youtransfers offers private transfers from Palma de Mallorca Airport (PMI) to Santa Ponsa. The drive is about 31 km and usually takes around 28 minutes via the Ma-1 motorway. One fixed price covers the whole vehicle.",
        about: [
          "Santa Ponsa lies on a wide bay in the west of Calvià, with a sandy beach, a marina and several golf courses nearby. It is especially popular with British families.",
          "History fans will find the cross that marks where King James I of Aragon landed in 1229 before taking the island.",
        ],
        journey:
          "The route follows the Ma-20 around Palma and the Ma-1 west, leaving the motorway at the Santa Ponsa exits. Most of the way is motorway.",
        tips: [
          "Travelling with golf clubs? Tell us when you book so we can check space for special luggage.",
          "Villas in the hills above the bay may have narrow access roads: add any access notes for the driver.",
          "Book the return at the same time to keep both journeys in one booking.",
        ],
        faqs: [
          {
            q: "How long is the journey from Palma Airport to Santa Ponsa?",
            a: "About 28 minutes in normal traffic, for roughly 31 km.",
          },
          {
            q: "Can I take golf bags in the vehicle?",
            a: "Add them as special luggage when you book. The booking form checks that the vehicle has room for them.",
          },
          {
            q: "Is the price per person or per vehicle?",
            a: "Per vehicle. The total covers everyone travelling in it, up to the vehicle's seat and luggage capacity.",
          },
        ],
        cardText: "A wide bay, a marina and golf courses in the west of Calvià.",
      },
      es: {
        name: "Santa Ponsa",
        title: "Traslado aeropuerto de Palma a Santa Ponsa | Privado | youtransfers",
        description:
          "Traslados privados del aeropuerto de Palma a Santa Ponsa: unos 31 km, unos 28 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Santa Ponsa",
        answer:
          "youtransfers ofrece traslados privados del aeropuerto de Palma (PMI) a Santa Ponsa. Son unos 31 km y unos 28 minutos por la autopista Ma-1. Un precio cerrado cubre el vehículo completo.",
        about: [
          "Santa Ponsa se abre a una bahía amplia en el oeste de Calvià, con playa de arena, puerto deportivo y varios campos de golf cerca.",
          "En la costa se conserva la cruz que recuerda el desembarco de Jaime I en 1229, antes de la conquista de la isla.",
        ],
        journey:
          "Se rodea Palma por la Ma-20 y se sigue por la Ma-1 hasta las salidas de Santa Ponsa. Casi todo el recorrido es autopista.",
        tips: [
          "¿Viajas con palos de golf? Indícalo al reservar como equipaje especial.",
          "Algunas villas de la zona alta tienen accesos estrechos: añade indicaciones para el conductor.",
          "Reserva la vuelta en la misma reserva.",
        ],
        faqs: [
          {
            q: "¿Cuánto se tarda del aeropuerto a Santa Ponsa?",
            a: "Unos 28 minutos con tráfico normal, para unos 31 km.",
          },
          {
            q: "¿Puedo llevar bolsas de golf?",
            a: "Añádelas como equipaje especial al reservar. El formulario comprueba que el vehículo tenga espacio.",
          },
          {
            q: "¿El precio es por persona o por vehículo?",
            a: "Por vehículo. El total cubre a todos los pasajeros dentro de la capacidad de plazas y equipaje.",
          },
        ],
        cardText: "Bahía amplia, puerto deportivo y golf en el oeste de Calvià.",
      },
    },
  },
  {
    id: "calas-de-mallorca",
    priority: 1,
    slug: { en: "palma-airport-to-calas-de-mallorca", es: "traslado-aeropuerto-palma-calas-de-mallorca" },
    coords: { lat: 39.4935, lng: 3.2705 },
    approxKm: 65,
    approxMinutes: 55,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["cala-dor", "cala-millor"],
    placeId: "calas-de-mallorca",
    seo: {
      en: {
        cluster: "Calas de Mallorca EN",
        clusterVolume: 300,
        market: "UK",
        primaryKeyword: "transfers from palma airport to calas de mallorca",
        secondaryKeywords: ["taxi from palma airport to calas de mallorca"],
        intent: "Transaccional",
        priority: "Media",
        source: "excel",
        justification: "Cluster 300/mes, competencia baja. Resort concentrado en pocos hoteles: contenido práctico de llegada.",
      },
      es: proposedEs("traslado aeropuerto palma calas de mallorca", ["transfer calas de mallorca"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Calas de Mallorca",
        title: "Palma Airport to Calas de Mallorca Transfer | youtransfers",
        description:
          "Private transfers from Palma Airport to Calas de Mallorca on the east coast: about 65 km, around 55 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Calas de Mallorca",
        answer:
          "youtransfers provides private transfers from Palma de Mallorca Airport (PMI) to Calas de Mallorca, on the east coast near Manacor. The journey is about 65 km and usually takes around 55 minutes. You travel straight to your hotel, with no stops at other resorts.",
        about: [
          "Calas de Mallorca is a quiet resort built on low cliffs above a string of small coves on the east coast, in the municipality of Manacor.",
          "It is mostly made up of large hotels and apartments, which makes it popular for relaxed family holidays.",
        ],
        journey:
          "The route crosses the island south-east through the countryside of the Migjorn. Roads are good, but the last part is on regional roads rather than motorway, so the drive takes a little under an hour.",
        tips: [
          "Shared shuttles often stop at several east-coast resorts on the way. A private transfer goes direct.",
          "Calas de Mallorca has several hotels with similar names: include the full name when you book.",
          "If you arrive late at night, add your flight number so the pickup follows your landing time.",
        ],
        faqs: [
          {
            q: "How far is Calas de Mallorca from Palma Airport?",
            a: "About 65 km by road, usually around 55 minutes.",
          },
          {
            q: "Is a private transfer faster than the shuttle?",
            a: "Usually yes, because a private transfer goes straight to your accommodation without stopping at other hotels.",
          },
          {
            q: "Can I book a return transfer from Calas de Mallorca to the airport?",
            a: "Yes. Choose 'Return' in the booking form and add your departure date and time.",
          },
        ],
        cardText: "A quiet clifftop resort above small coves on the east coast.",
      },
      es: {
        name: "Calas de Mallorca",
        title: "Traslado aeropuerto de Palma a Calas de Mallorca | youtransfers",
        description:
          "Traslados privados del aeropuerto de Palma a Calas de Mallorca: unos 65 km, unos 55 minutos. Precio cerrado por vehículo, sin paradas.",
        h1: "Traslados privados del aeropuerto de Palma a Calas de Mallorca",
        answer:
          "youtransfers ofrece traslados privados desde el aeropuerto de Palma (PMI) a Calas de Mallorca, en la costa este, cerca de Manacor. Son unos 65 km y unos 55 minutos. Vas directo a tu hotel, sin paradas en otras zonas.",
        about: [
          "Calas de Mallorca es una zona tranquila construida sobre acantilados bajos, junto a varias calas pequeñas de la costa este, en el término de Manacor.",
          "Está formada sobre todo por hoteles y apartamentos grandes, muy elegidos para vacaciones familiares.",
        ],
        journey:
          "El trayecto cruza la isla hacia el sureste por el Migjorn. Las carreteras son buenas, pero el último tramo no es autopista, así que se tarda algo menos de una hora.",
        tips: [
          "Los shuttles compartidos suelen parar en varias zonas de la costa este. El traslado privado va directo.",
          "Hay hoteles con nombres parecidos: indica el nombre completo al reservar.",
          "Si llegas de noche, añade tu número de vuelo.",
        ],
        faqs: [
          {
            q: "¿A qué distancia está Calas de Mallorca del aeropuerto?",
            a: "A unos 65 km por carretera, unos 55 minutos.",
          },
          {
            q: "¿Es más rápido que el shuttle?",
            a: "Normalmente sí, porque el traslado privado va directo a tu alojamiento sin parar en otros hoteles.",
          },
          {
            q: "¿Puedo reservar también la vuelta?",
            a: "Sí. Elige «Ida y vuelta» en el formulario e indica la fecha y hora de regreso.",
          },
        ],
        cardText: "Zona tranquila sobre calas pequeñas en la costa este.",
      },
    },
  },

  // ───────────────────────────── PRIORITY 2 ─────────────────────────────
  {
    id: "puerto-pollensa",
    priority: 2,
    slug: { en: "palma-airport-to-puerto-pollensa", es: "traslado-aeropuerto-palma-port-de-pollenca" },
    coords: { lat: 39.9058, lng: 3.0836 },
    approxKm: 66,
    approxMinutes: 55,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["pollensa", "alcudia", "port-alcudia"],
    placeId: "puerto-pollensa",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to puerto pollensa transfer",
        secondaryKeywords: ["taxi palma airport to puerto pollensa", "puerto pollensa transfer"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification: "Nota del Excel: el término 'puerto' suma 470/mes en UK. Página propuesta (sin keyword exacta medida).",
      },
      es: proposedEs("traslado aeropuerto palma port de pollença", ["transfer puerto pollensa"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Puerto Pollensa",
        title: "Palma Airport to Puerto Pollensa Transfer | youtransfers",
        description:
          "Private transfer from Palma Airport to Puerto Pollensa (Port de Pollença): about 66 km, around 55 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Puerto Pollensa",
        answer:
          "youtransfers runs private transfers from Palma de Mallorca Airport (PMI) to Puerto Pollensa (Port de Pollença) in the north of the island. The drive is about 66 km and takes around 55 minutes.",
        about: [
          "Puerto Pollensa sits on a calm, sheltered bay with a pine-lined seafront walk. It is the gateway to the Formentor peninsula and a favourite with walkers, cyclists and families.",
        ],
        journey: "The route follows the Ma-13 motorway north to the Alcúdia area, then a short coastal road to the port.",
        tips: [
          "Staying in a villa between Pollença and the port? Send us the exact location or a map pin.",
          "Bikes and other special luggage must be declared when you book.",
        ],
        faqs: [
          { q: "How long does it take to get from Palma Airport to Puerto Pollensa?", a: "Around 55 minutes for about 66 km in normal traffic." },
          { q: "Is Puerto Pollensa the same as Port de Pollença?", a: "Yes. Port de Pollença is the Catalan name; many visitors call it Puerto Pollensa." },
        ],
        cardText: "A sheltered northern bay, gateway to the Formentor peninsula.",
      },
      es: {
        name: "Port de Pollença",
        title: "Traslado aeropuerto de Palma a Port de Pollença | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Port de Pollença (Puerto Pollensa): unos 66 km, unos 55 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Port de Pollença",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) a Port de Pollença, en el norte de la isla. Son unos 66 km y unos 55 minutos.",
        about: [
          "Port de Pollença se abre a una bahía tranquila con un paseo marítimo entre pinos. Es la puerta de la península de Formentor y muy elegido por senderistas, ciclistas y familias.",
        ],
        journey: "Se sigue la autopista Ma-13 hacia el norte hasta la zona de Alcúdia y después una carretera costera corta hasta el puerto.",
        tips: [
          "¿Te alojas en una villa entre Pollença y el puerto? Envíanos la ubicación exacta.",
          "Las bicicletas y otro equipaje especial deben indicarse al reservar.",
        ],
        faqs: [
          { q: "¿Cuánto se tarda del aeropuerto a Port de Pollença?", a: "Unos 55 minutos para unos 66 km con tráfico normal." },
          { q: "¿Puerto Pollensa y Port de Pollença son lo mismo?", a: "Sí. Port de Pollença es el nombre en catalán; muchos visitantes lo llaman Puerto Pollensa." },
        ],
        cardText: "Bahía resguardada en el norte, puerta de Formentor.",
      },
    },
  },
  {
    id: "pollensa",
    priority: 2,
    slug: { en: "palma-airport-to-pollensa", es: "traslado-aeropuerto-palma-pollenca" },
    coords: { lat: 39.8772, lng: 3.0163 },
    approxKm: 58,
    approxMinutes: 50,
    routeDataStatus: "estimate",
    homeCard: false,
    nearby: ["puerto-pollensa", "alcudia"],
    placeId: "pollensa",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to pollensa transfer",
        secondaryKeywords: ["taxi palma airport to pollensa"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification:
          "Nota del Excel: 'pollensa' suma 520/mes. Se diferencia de Puerto Pollensa (pueblo interior vs. puerto) para evitar canibalización.",
      },
      es: proposedEs("traslado aeropuerto palma pollença", ["transfer pollensa"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Pollensa",
        title: "Palma Airport to Pollensa Town Transfer | youtransfers",
        description:
          "Private transfer from Palma Airport to Pollensa (Pollença) old town and nearby villas: about 58 km, around 50 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Pollensa Town",
        answer:
          "youtransfers offers private transfers from Palma de Mallorca Airport (PMI) to the town of Pollensa (Pollença) and the country villas around it. The journey is about 58 km and takes around 50 minutes.",
        about: [
          "Pollensa is a historic inland town at the foot of the Tramuntana mountains, known for the Calvari steps, its Sunday market and the stone villas in the surrounding valleys. The port is about 6 km away on the coast.",
        ],
        journey: "Motorway Ma-13 north, then a short regional road to the town. Villa access roads can be narrow, so share any access details.",
        tips: ["Many villas are outside the town centre: send us the exact address or map pin.", "If your accommodation is in Port de Pollença, use our Puerto Pollensa page."],
        faqs: [
          { q: "How far is Pollensa town from Palma Airport?", a: "About 58 km, usually around 50 minutes by road." },
          { q: "Can you drive to rural villas near Pollensa?", a: "Yes, wherever the access road is suitable for the vehicle. Add access notes when you book." },
        ],
        cardText: "Historic town at the foot of the Tramuntana, with stone country villas.",
      },
      es: {
        name: "Pollença",
        title: "Traslado aeropuerto de Palma a Pollença | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Pollença y sus villas: unos 58 km, unos 50 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Pollença",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) al pueblo de Pollença y a las villas de los alrededores. Son unos 58 km y unos 50 minutos.",
        about: [
          "Pollença es un pueblo histórico al pie de la Tramuntana, conocido por la escalinata del Calvari, su mercado de los domingos y las casas de piedra de sus valles. El puerto está a unos 6 km.",
        ],
        journey: "Autopista Ma-13 hacia el norte y una carretera comarcal corta hasta el pueblo. Algunos accesos a villas son estrechos.",
        tips: ["Muchas villas están fuera del casco urbano: envía la dirección exacta.", "Si te alojas en el puerto, consulta la página de Port de Pollença."],
        faqs: [
          { q: "¿A qué distancia está Pollença del aeropuerto?", a: "A unos 58 km, unos 50 minutos por carretera." },
          { q: "¿Llegáis a villas rurales?", a: "Sí, siempre que el acceso sea apto para el vehículo. Añade indicaciones al reservar." },
        ],
        cardText: "Pueblo histórico al pie de la Tramuntana y villas de piedra.",
      },
    },
  },
  {
    id: "playa-de-muro",
    priority: 2,
    slug: { en: "palma-airport-to-playa-de-muro", es: "traslado-aeropuerto-palma-playa-de-muro" },
    coords: { lat: 39.8045, lng: 3.1185 },
    approxKm: 58,
    approxMinutes: 50,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["port-alcudia", "alcudia", "can-picafort"],
    placeId: "playa-de-muro",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to playa de muro transfer",
        secondaryKeywords: ["taxi palma airport to playa de muro"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification: "Destino prioritario del brief sin dato en el Excel. Zona hotelera diferenciada de Alcudia.",
      },
      es: proposedEs("traslado aeropuerto palma playa de muro", ["transfer playa de muro"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Playa de Muro",
        title: "Palma Airport to Playa de Muro Transfer | youtransfers",
        description:
          "Private transfer from Palma Airport to Playa de Muro: about 58 km, around 50 minutes. Fixed price per vehicle for families and groups.",
        h1: "Private Transfers from Palma Airport to Playa de Muro",
        answer:
          "youtransfers provides private transfers from Palma de Mallorca Airport (PMI) to the hotels of Playa de Muro, on the bay of Alcúdia. The drive is about 58 km and takes around 50 minutes.",
        about: [
          "Playa de Muro is a long stretch of fine sand between Port d'Alcúdia and Can Picafort, backed by pine woods and the S'Albufera wetland nature park, a well-known spot for birdwatching.",
        ],
        journey: "The route follows the Ma-13 motorway north and then the coast road along the bay of Alcúdia.",
        tips: ["Hotels along the bay are spread over several kilometres: include the full hotel name.", "Add child seats and pushchairs when you book."],
        faqs: [
          { q: "How long is the transfer to Playa de Muro?", a: "About 50 minutes for roughly 58 km in normal traffic." },
          { q: "Do you stop at other hotels on the way?", a: "No. A private transfer takes only your group, straight to your accommodation." },
        ],
        cardText: "Fine sand and pine woods beside the S'Albufera nature park.",
      },
      es: {
        name: "Playa de Muro",
        title: "Traslado aeropuerto de Palma a Playa de Muro | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Playa de Muro: unos 58 km, unos 50 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Playa de Muro",
        answer:
          "youtransfers ofrece traslados privados desde el aeropuerto de Palma (PMI) a los hoteles de Playa de Muro, en la bahía de Alcúdia. Son unos 58 km y unos 50 minutos.",
        about: [
          "Playa de Muro es un arenal largo entre Port d'Alcúdia y Can Picafort, con pinar y el parque natural de S'Albufera detrás, conocido por la observación de aves.",
        ],
        journey: "Autopista Ma-13 hacia el norte y después la carretera de la bahía de Alcúdia.",
        tips: ["Los hoteles se reparten a lo largo de varios kilómetros: indica el nombre completo.", "Añade sillas infantiles y carritos al reservar."],
        faqs: [
          { q: "¿Cuánto dura el traslado a Playa de Muro?", a: "Unos 50 minutos para unos 58 km con tráfico normal." },
          { q: "¿Paráis en otros hoteles?", a: "No. El traslado privado lleva solo a tu grupo, directo a tu alojamiento." },
        ],
        cardText: "Arena fina y pinar junto al parque natural de S'Albufera.",
      },
    },
  },
  {
    id: "port-alcudia",
    priority: 2,
    slug: { en: "palma-airport-to-port-alcudia", es: "traslado-aeropuerto-palma-port-alcudia" },
    coords: { lat: 39.8425, lng: 3.1343 },
    approxKm: 62,
    approxMinutes: 52,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["alcudia", "playa-de-muro", "puerto-pollensa"],
    placeId: "port-alcudia",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to port alcudia transfer",
        secondaryKeywords: ["taxi palma airport to puerto alcudia", "puerto alcudia transfer"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification:
          "Riesgo de canibalización con /palma-airport-to-alcudia/: esta URL se limita a variantes 'port/puerto' y al puerto (ferry, marina); la de Alcudia mantiene el cluster validado.",
      },
      es: proposedEs("traslado aeropuerto palma port d'alcúdia", ["transfer puerto de alcudia"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Port d'Alcudia",
        title: "Palma Airport to Port d'Alcudia Transfer | youtransfers",
        description:
          "Private transfer from Palma Airport to Port d'Alcudia (Puerto Alcudia): about 62 km, around 52 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Port d'Alcudia",
        answer:
          "youtransfers offers private transfers from Palma de Mallorca Airport (PMI) to Port d'Alcudia (Puerto Alcudia), including the marina and the ferry port. The drive is about 62 km and takes around 52 minutes.",
        about: [
          "Port d'Alcudia is the lively harbour area of Alcudia, with a marina, restaurants on the seafront and the ferry terminal for crossings to Menorca. The beach runs south along the bay towards Playa de Muro.",
        ],
        journey: "Motorway Ma-13 to the north, then the bay road into the port area.",
        tips: ["Catching a ferry? Tell us the departure time and we will plan the pickup accordingly.", "Give us the hotel name: the port area has many hotels with similar names."],
        faqs: [
          { q: "Can you take us from Palma Airport to the Alcudia ferry terminal?", a: "Yes. Choose Port d'Alcudia as the destination and add your ferry time in the notes." },
          { q: "How long does the transfer take?", a: "Around 52 minutes for about 62 km in normal traffic." },
        ],
        cardText: "Marina, seafront restaurants and the ferry port to Menorca.",
      },
      es: {
        name: "Port d'Alcúdia",
        title: "Traslado aeropuerto de Palma a Port d'Alcúdia | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Port d'Alcúdia: unos 62 km, unos 52 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Port d'Alcúdia",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) a Port d'Alcúdia, incluidos el puerto deportivo y la estación marítima. Son unos 62 km y unos 52 minutos.",
        about: [
          "Port d'Alcúdia es la zona portuaria de Alcúdia, con puerto deportivo, restaurantes en el paseo y la estación de ferris hacia Menorca. La playa se extiende hacia Playa de Muro.",
        ],
        journey: "Autopista Ma-13 hacia el norte y la carretera de la bahía hasta el puerto.",
        tips: ["¿Coges un ferry? Indica la hora de salida para planificar la recogida.", "Indica el nombre del hotel: hay muchos con nombres parecidos."],
        faqs: [
          { q: "¿Lleváis del aeropuerto a la estación marítima de Alcúdia?", a: "Sí. Elige Port d'Alcúdia como destino y añade la hora del ferry en observaciones." },
          { q: "¿Cuánto se tarda?", a: "Unos 52 minutos para unos 62 km con tráfico normal." },
        ],
        cardText: "Puerto deportivo, paseo y ferris a Menorca.",
      },
    },
  },
  {
    id: "cala-dor",
    priority: 2,
    slug: { en: "palma-airport-to-cala-dor", es: "traslado-aeropuerto-palma-cala-dor" },
    coords: { lat: 39.3726, lng: 3.2309 },
    approxKm: 62,
    approxMinutes: 50,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["calas-de-mallorca", "cala-millor"],
    placeId: "cala-dor",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to cala d'or transfer",
        secondaryKeywords: ["taxi palma airport to cala d'or", "cala dor transfer"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification: "Nota del Excel: el término 'cala d'or' suma 360/mes en UK.",
      },
      es: proposedEs("traslado aeropuerto palma cala d'or", ["transfer cala d'or"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Cala d'Or",
        title: "Palma Airport to Cala d'Or Transfer | Private | youtransfers",
        description:
          "Private transfer from Palma Airport to Cala d'Or: about 62 km, around 50 minutes. Fixed price per vehicle, families and groups welcome.",
        h1: "Private Transfers from Palma Airport to Cala d'Or",
        answer:
          "youtransfers runs private transfers from Palma de Mallorca Airport (PMI) to Cala d'Or on the south-east coast. The drive is about 62 km and usually takes around 50 minutes.",
        about: [
          "Cala d'Or, in the municipality of Santanyí, is known for its white low-rise buildings, a marina and a series of small coves with clear water.",
        ],
        journey: "The route follows the Ma-19 motorway towards Llucmajor and continues on regional roads through Campos and Santanyí.",
        tips: ["Cala d'Or is spread around several coves: give the full address of your hotel or villa.", "Book the return together to keep both trips in one place."],
        faqs: [
          { q: "How long is the drive from Palma Airport to Cala d'Or?", a: "Around 50 minutes for about 62 km in normal traffic." },
          { q: "Can you take us to a villa outside Cala d'Or?", a: "Yes. Enter the villa address in the booking form; we cover the whole island." },
        ],
        cardText: "White houses, a marina and small clear-water coves in the south-east.",
      },
      es: {
        name: "Cala d'Or",
        title: "Traslado aeropuerto de Palma a Cala d'Or | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Cala d'Or: unos 62 km, unos 50 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Cala d'Or",
        answer:
          "youtransfers ofrece traslados privados desde el aeropuerto de Palma (PMI) a Cala d'Or, en la costa sureste. Son unos 62 km y unos 50 minutos.",
        about: ["Cala d'Or, en Santanyí, es conocida por sus casas blancas bajas, su puerto deportivo y una sucesión de calas pequeñas de agua clara."],
        journey: "Se sigue la autopista Ma-19 hacia Llucmajor y después carreteras comarcales por Campos y Santanyí.",
        tips: ["Cala d'Or se reparte entre varias calas: indica la dirección completa.", "Reserva la vuelta en la misma reserva."],
        faqs: [
          { q: "¿Cuánto se tarda del aeropuerto a Cala d'Or?", a: "Unos 50 minutos para unos 62 km con tráfico normal." },
          { q: "¿Lleváis a villas fuera de Cala d'Or?", a: "Sí. Introduce la dirección de la villa; cubrimos toda la isla." },
        ],
        cardText: "Casas blancas, puerto deportivo y calas de agua clara en el sureste.",
      },
    },
  },
  {
    id: "can-picafort",
    priority: 2,
    slug: { en: "palma-airport-to-can-picafort", es: "traslado-aeropuerto-palma-can-picafort" },
    coords: { lat: 39.7661, lng: 3.1552 },
    approxKm: 62,
    approxMinutes: 52,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["playa-de-muro", "alcudia", "port-alcudia"],
    placeId: "can-picafort",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to can picafort transfer",
        secondaryKeywords: ["taxi palma airport to can picafort"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification: "Nota del Excel: 'can picafort' suma 240/mes en UK.",
      },
      es: proposedEs("traslado aeropuerto palma can picafort", ["transfer can picafort"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Can Picafort",
        title: "Palma Airport to Can Picafort Transfer | youtransfers",
        description:
          "Private transfer from Palma Airport to Can Picafort: about 62 km, around 52 minutes. Fixed price per vehicle for families and groups.",
        h1: "Private Transfers from Palma Airport to Can Picafort",
        answer:
          "youtransfers offers private transfers from Palma de Mallorca Airport (PMI) to Can Picafort, at the southern end of the bay of Alcúdia. The drive is about 62 km and takes around 52 minutes.",
        about: ["Can Picafort is a relaxed seaside resort in Santa Margalida with a sandy beach, a seafront promenade and easy access to the S'Albufera nature park."],
        journey: "The route follows the Ma-13 motorway north and then regional roads towards the coast.",
        tips: ["Include your full hotel name: several resorts sit along the same bay.", "Add special luggage such as bikes when you book."],
        faqs: [
          { q: "How far is Can Picafort from Palma Airport?", a: "About 62 km, usually around 52 minutes." },
          { q: "Is the price per vehicle?", a: "Yes. One fixed price covers everyone travelling in the vehicle." },
        ],
        cardText: "A relaxed seaside resort at the southern end of the bay of Alcúdia.",
      },
      es: {
        name: "Can Picafort",
        title: "Traslado aeropuerto de Palma a Can Picafort | youtransfers",
        description: "Traslado privado del aeropuerto de Palma a Can Picafort: unos 62 km, unos 52 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Can Picafort",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) a Can Picafort, al sur de la bahía de Alcúdia. Son unos 62 km y unos 52 minutos.",
        about: ["Can Picafort es una zona de playa tranquila en Santa Margalida, con arenal, paseo marítimo y acceso fácil al parque natural de S'Albufera."],
        journey: "Autopista Ma-13 hacia el norte y carreteras comarcales hasta la costa.",
        tips: ["Indica el nombre completo del hotel.", "Añade el equipaje especial, como bicicletas, al reservar."],
        faqs: [
          { q: "¿A qué distancia está Can Picafort del aeropuerto?", a: "A unos 62 km, unos 52 minutos." },
          { q: "¿El precio es por vehículo?", a: "Sí. Un precio cerrado cubre a todos los pasajeros del vehículo." },
        ],
        cardText: "Playa tranquila al sur de la bahía de Alcúdia.",
      },
    },
  },
  {
    id: "soller",
    priority: 2,
    slug: { en: "palma-airport-to-soller", es: "traslado-aeropuerto-palma-soller" },
    coords: { lat: 39.7667, lng: 2.7153 },
    approxKm: 36,
    approxMinutes: 35,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["port-de-soller", "palma"],
    placeId: "soller",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to soller transfer",
        secondaryKeywords: ["taxi palma airport to soller"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification: "Nota del Excel: 'sóller' suma 190/mes en UK. Diferenciada de Port de Sóller (pueblo vs. puerto).",
      },
      es: proposedEs("traslado aeropuerto palma sóller", ["transfer sóller"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Sóller",
        title: "Palma Airport to Sóller Transfer | Private | youtransfers",
        description:
          "Private transfer from Palma Airport to Sóller in the Tramuntana mountains: about 36 km, around 35 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Sóller",
        answer:
          "youtransfers provides private transfers from Palma de Mallorca Airport (PMI) to Sóller, in the Serra de Tramuntana. The drive is about 36 km and usually takes around 35 minutes through the Sóller tunnel.",
        about: [
          "Sóller lies in a valley of orange and olive groves surrounded by the Serra de Tramuntana, a UNESCO World Heritage cultural landscape. Its main square, historic train to Palma and tram to the port make it one of the island's most loved towns.",
        ],
        journey: "The route crosses Palma and heads north on the Ma-11 through the Sóller tunnel, avoiding the mountain pass.",
        tips: ["Many fincas around Sóller have steep, narrow access: add directions for the driver.", "Walkers: tell us about large backpacks or walking poles as luggage."],
        faqs: [
          { q: "How long is the transfer from Palma Airport to Sóller?", a: "Around 35 minutes for roughly 36 km via the tunnel, in normal traffic." },
          { q: "Can you reach fincas in the Sóller valley?", a: "Where the access road is suitable for the vehicle, yes. Share the location when you book." },
        ],
        cardText: "Orange groves in a Tramuntana valley, with a historic train and tram.",
      },
      es: {
        name: "Sóller",
        title: "Traslado aeropuerto de Palma a Sóller | youtransfers",
        description:
          "Traslado privado del aeropuerto de Palma a Sóller, en la Tramuntana: unos 36 km, unos 35 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Sóller",
        answer:
          "youtransfers ofrece traslados privados desde el aeropuerto de Palma (PMI) a Sóller, en la Serra de Tramuntana. Son unos 36 km y unos 35 minutos por el túnel de Sóller.",
        about: [
          "Sóller ocupa un valle de naranjos y olivos rodeado por la Serra de Tramuntana, paisaje cultural Patrimonio Mundial de la UNESCO. Su plaza, el tren histórico a Palma y el tranvía al puerto lo hacen muy querido.",
        ],
        journey: "Se cruza Palma y se sube por la Ma-11 a través del túnel de Sóller, sin pasar por el puerto de montaña.",
        tips: ["Muchas fincas tienen accesos estrechos y empinados: añade indicaciones.", "Senderistas: indica mochilas grandes o bastones como equipaje."],
        faqs: [
          { q: "¿Cuánto se tarda del aeropuerto a Sóller?", a: "Unos 35 minutos para unos 36 km por el túnel, con tráfico normal." },
          { q: "¿Llegáis a fincas del valle?", a: "Sí, si el acceso es apto para el vehículo. Comparte la ubicación al reservar." },
        ],
        cardText: "Naranjos en un valle de la Tramuntana, con tren y tranvía históricos.",
      },
    },
  },
  {
    id: "port-de-soller",
    priority: 2,
    slug: { en: "palma-airport-to-port-de-soller", es: "traslado-aeropuerto-palma-port-de-soller" },
    coords: { lat: 39.7956, lng: 2.6949 },
    approxKm: 40,
    approxMinutes: 40,
    routeDataStatus: "estimate",
    homeCard: false,
    nearby: ["soller", "palma"],
    placeId: "port-de-soller",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to port de soller transfer",
        secondaryKeywords: ["taxi palma airport to port de soller", "puerto de soller transfer"],
        intent: "Transaccional",
        priority: "Baja",
        source: "proposed",
        justification: "Ruta del brief (prioridad 2) sin volumen propio en el Excel; comparte el término 'sóller' (190/mes).",
      },
      es: proposedEs("traslado aeropuerto palma port de sóller", ["transfer puerto de sóller"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Port de Sóller",
        title: "Palma Airport to Port de Sóller Transfer | youtransfers",
        description:
          "Private transfer from Palma Airport to Port de Sóller: about 40 km, around 40 minutes. Fixed price per vehicle, direct to your hotel.",
        h1: "Private Transfers from Palma Airport to Port de Sóller",
        answer:
          "youtransfers runs private transfers from Palma de Mallorca Airport (PMI) to Port de Sóller. The drive is about 40 km and usually takes around 40 minutes via the Sóller tunnel.",
        about: ["Port de Sóller wraps around an almost closed, horseshoe-shaped bay on the north-west coast. It is a starting point for Tramuntana walks and boat trips along the coast."],
        journey: "Ma-11 through the Sóller tunnel to Sóller town, then the short road down to the port.",
        tips: ["The seafront has limited vehicle access in places: we will stop as close as permitted to your hotel.", "Add walking gear or bulky luggage when you book."],
        faqs: [
          { q: "How long does it take from Palma Airport to Port de Sóller?", a: "Around 40 minutes for about 40 km in normal traffic." },
          { q: "Can you drop us at the hotel door?", a: "Wherever vehicle access is allowed. Some seafront streets are restricted, so the driver stops at the nearest permitted point." },
        ],
        cardText: "A horseshoe bay on the north-west coast and Tramuntana trails.",
      },
      es: {
        name: "Port de Sóller",
        title: "Traslado aeropuerto de Palma a Port de Sóller | youtransfers",
        description: "Traslado privado del aeropuerto de Palma a Port de Sóller: unos 40 km, unos 40 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Port de Sóller",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) a Port de Sóller. Son unos 40 km y unos 40 minutos por el túnel de Sóller.",
        about: ["Port de Sóller rodea una bahía casi cerrada en forma de herradura en la costa noroeste. Es punto de partida de rutas por la Tramuntana y excursiones en barco."],
        journey: "Ma-11 por el túnel hasta Sóller y la carretera corta que baja al puerto.",
        tips: ["El paseo tiene accesos restringidos: paramos en el punto permitido más cercano.", "Añade material de senderismo o equipaje voluminoso al reservar."],
        faqs: [
          { q: "¿Cuánto se tarda a Port de Sóller?", a: "Unos 40 minutos para unos 40 km con tráfico normal." },
          { q: "¿Nos dejáis en la puerta del hotel?", a: "Siempre que el acceso esté permitido. En algunas calles del paseo paramos en el punto más cercano autorizado." },
        ],
        cardText: "Bahía en herradura en la costa noroeste y rutas por la Tramuntana.",
      },
    },
  },
  {
    id: "cala-millor",
    priority: 2,
    slug: { en: "palma-airport-to-cala-millor", es: "traslado-aeropuerto-palma-cala-millor" },
    coords: { lat: 39.5966, lng: 3.3835 },
    approxKm: 70,
    approxMinutes: 60,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["cala-ratjada", "calas-de-mallorca"],
    placeId: "cala-millor",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to cala millor transfer",
        secondaryKeywords: ["taxi palma airport to cala millor"],
        intent: "Transaccional",
        priority: "Media",
        source: "proposed",
        justification: "Nota del Excel: 'cala millor' suma 180/mes en UK.",
      },
      es: proposedEs("traslado aeropuerto palma cala millor", ["transfer cala millor"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Cala Millor",
        title: "Palma Airport to Cala Millor Transfer | youtransfers",
        description: "Private transfer from Palma Airport to Cala Millor: about 70 km, around 1 hour. Fixed price per vehicle, no stops at other hotels.",
        h1: "Private Transfers from Palma Airport to Cala Millor",
        answer:
          "youtransfers offers private transfers from Palma de Mallorca Airport (PMI) to Cala Millor on the east coast. The drive is about 70 km and usually takes around one hour.",
        about: ["Cala Millor has one of the longest beaches on the east coast, shared between Son Servera and Sant Llorenç des Cardassar, with a pedestrian promenade lined with hotels."],
        journey: "The route crosses the island towards Manacor and continues to the east coast. The last stretch is on regional roads.",
        tips: ["A private transfer goes straight to your hotel, unlike shuttles that stop along the coast.", "If you have an early flight home, book the return now so the pickup time is planned."],
        faqs: [
          { q: "How long is the transfer from Palma Airport to Cala Millor?", a: "Around one hour for about 70 km in normal traffic." },
          { q: "Do you also cover Cala Bona and Sa Coma?", a: "Yes. Enter your exact address; we drive anywhere on the island within our service area." },
        ],
        cardText: "One of the longest beaches on the east coast, with a seafront promenade.",
      },
      es: {
        name: "Cala Millor",
        title: "Traslado aeropuerto de Palma a Cala Millor | youtransfers",
        description: "Traslado privado del aeropuerto de Palma a Cala Millor: unos 70 km, alrededor de 1 hora. Precio cerrado por vehículo, sin paradas.",
        h1: "Traslados privados del aeropuerto de Palma a Cala Millor",
        answer:
          "youtransfers ofrece traslados privados desde el aeropuerto de Palma (PMI) a Cala Millor, en la costa este. Son unos 70 km y alrededor de una hora.",
        about: ["Cala Millor tiene una de las playas más largas de la costa este, entre Son Servera y Sant Llorenç des Cardassar, con un paseo peatonal lleno de hoteles."],
        journey: "Se cruza la isla hacia Manacor y se continúa hasta la costa este. El último tramo es por carreteras comarcales.",
        tips: ["El traslado privado va directo a tu hotel, sin las paradas del shuttle.", "¿Vuelo de regreso temprano? Reserva ya la vuelta."],
        faqs: [
          { q: "¿Cuánto dura el traslado a Cala Millor?", a: "Alrededor de una hora para unos 70 km con tráfico normal." },
          { q: "¿Cubrís también Cala Bona y Sa Coma?", a: "Sí. Introduce tu dirección exacta; cubrimos toda la isla dentro de nuestra zona de servicio." },
        ],
        cardText: "Una de las playas más largas de la costa este.",
      },
    },
  },
  {
    id: "palma",
    priority: 2,
    slug: { en: "palma-airport-to-palma", es: "traslado-aeropuerto-palma-centro" },
    coords: { lat: 39.5696, lng: 2.6502 },
    approxKm: 11,
    approxMinutes: 18,
    routeDataStatus: "estimate",
    homeCard: true,
    nearby: ["magaluf", "palmanova", "soller"],
    placeId: "palma",
    seo: {
      en: {
        cluster: "Palma Airport EN",
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "transfer palma airport to palma",
        secondaryKeywords: ["private transfer palma airport to palma", "palma airport transfer to palma hotel"],
        intent: "Transaccional",
        priority: "Media",
        source: "excel",
        justification:
          "Desviación justificada: el Excel asigna 'transfer palma airport to palma' (150/mes) al cluster Palma Airport EN. Se traslada a esta URL más específica para que la página del aeropuerto no compita con la de destino.",
      },
      es: proposedEs("traslado aeropuerto palma centro", ["transfer aeropuerto palma ciudad", "traslado privado aeropuerto palma hotel"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Palma",
        title: "Palma Airport to Palma City Transfer | youtransfers",
        description: "Private transfer from Palma Airport to Palma city centre, hotels and the cruise port: about 11 km, around 18 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Palma City",
        answer:
          "youtransfers provides private transfers from Palma de Mallorca Airport (PMI) to Palma city: the old town, city hotels, Portixol, Cala Major and the port. The airport is about 11 km from the centre and the drive usually takes 15–20 minutes.",
        about: ["Palma is the capital of Mallorca, with the Gothic cathedral of La Seu, the old town's courtyards and a long seafront promenade. Many old-town streets are pedestrian or access-restricted."],
        journey: "The Ma-19 motorway runs along the coast straight into the city. City-centre traffic, not distance, decides the final minutes.",
        tips: ["Old-town hotels may be in restricted-access streets: the driver stops at the closest permitted point.", "Groups heading to the port: add your ship's departure time."],
        faqs: [
          { q: "How far is Palma Airport from Palma city centre?", a: "About 11 km. The transfer usually takes 15–20 minutes depending on city traffic." },
          { q: "Can you pick us up at our hotel in the old town?", a: "Yes, at the nearest point where vehicles are allowed. We confirm the exact spot with you." },
        ],
        cardText: "The capital: cathedral, old town and seafront, 15–20 minutes away.",
      },
      es: {
        name: "Palma",
        title: "Traslado aeropuerto de Palma al centro de Palma | youtransfers",
        description: "Traslado privado del aeropuerto al centro de Palma, hoteles y puerto: unos 11 km, unos 18 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto al centro de Palma",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) a la ciudad: casco antiguo, hoteles urbanos, Portixol, Cala Major y el puerto. Son unos 11 km y entre 15 y 20 minutos.",
        about: ["Palma es la capital de Mallorca, con la catedral gótica de La Seu, los patios del casco antiguo y un largo paseo marítimo. Muchas calles del centro son peatonales o de acceso restringido."],
        journey: "La autopista Ma-19 recorre la costa hasta la ciudad. El tráfico del centro, más que la distancia, marca los últimos minutos.",
        tips: ["Hoteles en zonas de acceso restringido: paramos en el punto permitido más cercano.", "Grupos hacia el puerto: indica la hora de salida del barco."],
        faqs: [
          { q: "¿A qué distancia está el aeropuerto del centro de Palma?", a: "A unos 11 km. El traslado suele durar entre 15 y 20 minutos según el tráfico." },
          { q: "¿Recogéis en hoteles del casco antiguo?", a: "Sí, en el punto más cercano donde se permita el acceso de vehículos. Te confirmamos el lugar exacto." },
        ],
        cardText: "La capital: catedral, casco antiguo y paseo, a 15–20 minutos.",
      },
    },
  },
  {
    id: "cala-ratjada",
    priority: 2,
    slug: { en: "palma-airport-to-cala-ratjada", es: "traslado-aeropuerto-palma-cala-ratjada" },
    coords: { lat: 39.7124, lng: 3.4644 },
    approxKm: 80,
    approxMinutes: 70,
    routeDataStatus: "estimate",
    homeCard: false,
    nearby: ["cala-millor", "can-picafort"],
    placeId: "cala-ratjada",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to cala ratjada transfer",
        secondaryKeywords: ["taxi palma airport to cala ratjada"],
        intent: "Transaccional",
        priority: "Baja",
        source: "proposed",
        justification: "Ruta del brief sin dato en el Excel (sin volumen medido). Mercado alemán relevante para la fase /de/.",
      },
      es: proposedEs("traslado aeropuerto palma cala ratjada", ["transfer cala ratjada"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Cala Ratjada",
        title: "Palma Airport to Cala Ratjada Transfer | youtransfers",
        description: "Private transfer from Palma Airport to Cala Ratjada: about 80 km, around 1 hour 10 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Cala Ratjada",
        answer:
          "youtransfers runs private transfers from Palma de Mallorca Airport (PMI) to Cala Ratjada, at the north-east tip of the island. The drive is about 80 km and takes around 1 hour 10 minutes.",
        about: ["Cala Ratjada is a fishing harbour turned resort in Capdepera, close to the beaches of Cala Agulla and Cala Gat and the Capdepera lighthouse."],
        journey: "The longest of our main routes: across the island via Manacor and Artà to the north-east coast.",
        tips: ["For longer journeys with children, tell us if you need a stop.", "Book your return early in high season."],
        faqs: [
          { q: "How long is the transfer from Palma Airport to Cala Ratjada?", a: "Around 1 hour 10 minutes for about 80 km in normal traffic." },
          { q: "Can we stop on the way?", a: "Short stops can be arranged. Add a note when you book so we can plan the timing." },
        ],
        cardText: "A harbour resort at the north-east tip, near Cala Agulla.",
      },
      es: {
        name: "Cala Ratjada",
        title: "Traslado aeropuerto de Palma a Cala Ratjada | youtransfers",
        description: "Traslado privado del aeropuerto de Palma a Cala Ratjada: unos 80 km, alrededor de 1 h 10 min. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Cala Ratjada",
        answer:
          "youtransfers ofrece traslados privados desde el aeropuerto de Palma (PMI) a Cala Ratjada, en el extremo noreste. Son unos 80 km y alrededor de 1 h 10 min.",
        about: ["Cala Ratjada es un puerto pesquero convertido en zona turística en Capdepera, cerca de Cala Agulla, Cala Gat y el faro de Capdepera."],
        journey: "La ruta más larga de las principales: se cruza la isla por Manacor y Artà hasta la costa noreste.",
        tips: ["En trayectos largos con niños, indícanos si necesitáis una parada.", "En temporada alta, reserva pronto la vuelta."],
        faqs: [
          { q: "¿Cuánto dura el traslado a Cala Ratjada?", a: "Alrededor de 1 h 10 min para unos 80 km con tráfico normal." },
          { q: "¿Podemos parar por el camino?", a: "Se pueden organizar paradas cortas. Indícalo al reservar para planificar los tiempos." },
        ],
        cardText: "Puerto y playas en el extremo noreste, cerca de Cala Agulla.",
      },
    },
  },
  {
    id: "andratx",
    priority: 2,
    slug: { en: "palma-airport-to-andratx", es: "traslado-aeropuerto-palma-andratx" },
    coords: { lat: 39.5755, lng: 2.4206 },
    approxKm: 36,
    approxMinutes: 32,
    routeDataStatus: "estimate",
    homeCard: false,
    nearby: ["port-andratx", "santa-ponsa"],
    placeId: "andratx",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to andratx transfer",
        secondaryKeywords: ["taxi palma airport to andratx"],
        intent: "Transaccional",
        priority: "Baja",
        source: "proposed",
        justification: "Ruta del brief sin dato en el Excel. Zona de villas: encaja con el servicio hotel/villa.",
      },
      es: proposedEs("traslado aeropuerto palma andratx", ["transfer andratx"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Andratx",
        title: "Palma Airport to Andratx Transfer | youtransfers",
        description: "Private transfer from Palma Airport to Andratx town and its villas: about 36 km, around 32 minutes. Fixed price per vehicle.",
        h1: "Private Transfers from Palma Airport to Andratx",
        answer:
          "youtransfers offers private transfers from Palma de Mallorca Airport (PMI) to Andratx and the villas in its valley. The drive is about 36 km and takes around 32 minutes along the Ma-1 motorway.",
        about: ["Andratx is an inland town at the western end of the Tramuntana, surrounded by almond and olive terraces and many private villas. Its harbour, Port d'Andratx, is 5 km away on the coast."],
        journey: "Ma-20 around Palma and the Ma-1 west to the end of the motorway, then a short road into the valley.",
        tips: ["Villas in the valley often have gated access: add codes or directions in the notes.", "Staying by the harbour? Use our Port d'Andratx page."],
        faqs: [
          { q: "How far is Andratx from Palma Airport?", a: "About 36 km, usually around 32 minutes." },
          { q: "Do you go to private villas?", a: "Yes. Enter the villa address and any access instructions when you book." },
        ],
        cardText: "A western valley of almond terraces and private villas.",
      },
      es: {
        name: "Andratx",
        title: "Traslado aeropuerto de Palma a Andratx | youtransfers",
        description: "Traslado privado del aeropuerto de Palma a Andratx y sus villas: unos 36 km, unos 32 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Andratx",
        answer:
          "youtransfers realiza traslados privados desde el aeropuerto de Palma (PMI) a Andratx y a las villas de su valle. Son unos 36 km y unos 32 minutos por la autopista Ma-1.",
        about: ["Andratx es un pueblo de interior en el extremo oeste de la Tramuntana, rodeado de bancales de almendros y olivos y de muchas villas privadas. Su puerto, Port d'Andratx, está a 5 km."],
        journey: "Ma-20 alrededor de Palma y Ma-1 hacia el oeste hasta el final de la autopista, y una carretera corta hasta el valle.",
        tips: ["Muchas villas tienen acceso con cancela: añade códigos o indicaciones.", "¿Te alojas junto al puerto? Consulta Port d'Andratx."],
        faqs: [
          { q: "¿A qué distancia está Andratx del aeropuerto?", a: "A unos 36 km, unos 32 minutos." },
          { q: "¿Lleváis a villas privadas?", a: "Sí. Introduce la dirección y las indicaciones de acceso al reservar." },
        ],
        cardText: "Valle del oeste con bancales de almendros y villas privadas.",
      },
    },
  },
  {
    id: "port-andratx",
    priority: 2,
    slug: { en: "palma-airport-to-port-andratx", es: "traslado-aeropuerto-palma-port-andratx" },
    coords: { lat: 39.5436, lng: 2.3878 },
    approxKm: 38,
    approxMinutes: 35,
    routeDataStatus: "estimate",
    homeCard: false,
    nearby: ["andratx", "santa-ponsa"],
    placeId: "port-andratx",
    seo: {
      en: {
        cluster: null,
        clusterVolume: null,
        market: "UK",
        primaryKeyword: "palma airport to port andratx transfer",
        secondaryKeywords: ["taxi palma airport to puerto andratx"],
        intent: "Transaccional",
        priority: "Baja",
        source: "proposed",
        justification: "Ruta del brief sin dato en el Excel. Perfil premium de villas y náutica.",
      },
      es: proposedEs("traslado aeropuerto palma port d'andratx", ["transfer puerto de andratx"], ES_JUSTIFICATION),
    },
    copy: {
      en: {
        name: "Port d'Andratx",
        title: "Palma Airport to Port d'Andratx Transfer | youtransfers",
        description: "Private transfer from Palma Airport to Port d'Andratx: about 38 km, around 35 minutes. Fixed price per vehicle, villas and hotels.",
        h1: "Private Transfers from Palma Airport to Port d'Andratx",
        answer:
          "youtransfers runs private transfers from Palma de Mallorca Airport (PMI) to Port d'Andratx (Puerto de Andratx). The drive is about 38 km and usually takes around 35 minutes.",
        about: ["Port d'Andratx is a natural harbour on the south-west coast, with yachts, seafront restaurants and villas on the surrounding hillsides."],
        journey: "Ma-1 motorway west to its end, then the road down to the harbour.",
        tips: ["Hillside villas can have steep, winding access: share directions.", "Arriving by yacht or leaving from the harbour? Add the details in the notes."],
        faqs: [
          { q: "How long is the transfer to Port d'Andratx?", a: "Around 35 minutes for about 38 km in normal traffic." },
          { q: "Can we be picked up from a yacht berth?", a: "Pickups at the harbour can be arranged where vehicle access is permitted. Add the berth details." },
        ],
        cardText: "A natural harbour with yachts and hillside villas in the south-west.",
      },
      es: {
        name: "Port d'Andratx",
        title: "Traslado aeropuerto de Palma a Port d'Andratx | youtransfers",
        description: "Traslado privado del aeropuerto de Palma a Port d'Andratx: unos 38 km, unos 35 minutos. Precio cerrado por vehículo.",
        h1: "Traslados privados del aeropuerto de Palma a Port d'Andratx",
        answer:
          "youtransfers ofrece traslados privados desde el aeropuerto de Palma (PMI) a Port d'Andratx. Son unos 38 km y unos 35 minutos.",
        about: ["Port d'Andratx es un puerto natural en la costa suroeste, con veleros, restaurantes en el paseo y villas en las laderas."],
        journey: "Autopista Ma-1 hacia el oeste hasta el final y bajada al puerto.",
        tips: ["Las villas de ladera pueden tener accesos empinados: comparte indicaciones.", "¿Llegas o sales en barco? Añade los datos en observaciones."],
        faqs: [
          { q: "¿Cuánto dura el traslado a Port d'Andratx?", a: "Unos 35 minutos para unos 38 km con tráfico normal." },
          { q: "¿Recogéis en el amarre?", a: "Se puede organizar en el puerto donde el acceso de vehículos esté permitido. Añade los datos del amarre." },
        ],
        cardText: "Puerto natural con veleros y villas en el suroeste.",
      },
    },
  },
];

export const destinationById = new Map(destinations.map((d) => [d.id, d]));
