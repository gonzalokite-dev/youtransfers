import type { Localized } from "@/lib/i18n/locales";
import type { Faq, PageCopy, SeoMapping } from "./types";

export type StaticPageId =
  | "home"
  | "fleet"
  | "destinations"
  | "about"
  | "partners"
  | "faqs"
  | "contact"
  | "book"
  | "manage"
  | "guides";

export interface StaticPage {
  id: StaticPageId;
  slug: Localized<string>; // "" = locale root
  indexable: boolean;
  seo: Localized<SeoMapping> | null;
  copy: Localized<PageCopy>;
}

const nav = (justification: string): SeoMapping => ({
  cluster: null,
  clusterVolume: null,
  market: "UK+ES",
  primaryKeyword: "—",
  secondaryKeywords: [],
  intent: "Navegacional",
  priority: "Baja",
  source: "proposed",
  justification,
});

export const staticPages: StaticPage[] = [
  {
    id: "home",
    slug: { en: "", es: "" },
    indexable: true,
    seo: {
      en: {
        cluster: "Home EN",
        clusterVolume: 4500,
        market: "UK",
        primaryKeyword: "majorca transfers",
        secondaryKeywords: [
          "mallorca airport transfers",
          "majorca airport transfers",
          "airport transfers majorca",
          "mallorca transfers",
          "airport transfer mallorca",
          "airport transfers mallorca",
          "transfer mallorca airport",
          "mallorca airport transfer",
          "transfers in majorca",
          "transfers in mallorca",
          "transfers majorca airport",
          "airport transfers in majorca",
          "holiday transfers majorca",
          "resort transfers majorca",
          "best airport transfers majorca",
        ],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "Cluster principal (4.500/mes, KD 0-5). Title con 'Mallorca' y 'Majorca' según la nota del Excel. 'best airport transfers majorca' (KD 31) se trabaja sin afirmar ser 'el mejor' (brief §9).",
      },
      es: {
        cluster: "Home ES",
        clusterVolume: 1200,
        market: "ES",
        primaryKeyword: "transfer mallorca",
        secondaryKeywords: [
          "transfer aeropuerto mallorca",
          "transfer mallorca aeropuerto",
          "traslados aeropuerto mallorca",
          "traslados mallorca",
          "transfer palma de mallorca",
          "transfer en mallorca",
          "traslados en mallorca",
          "traslados aeropuerto mallorca baratos",
        ],
        intent: "Transaccional",
        priority: "Alta",
        source: "excel",
        justification:
          "Cluster Home ES (1.200/mes). Combina 'transfer' y 'traslados' (nota del Excel). 'Baratos ES' (100/mes) se integra como sección en /es/ según la URL sugerida.",
      },
    },
    copy: {
      en: {
        title: "Mallorca & Majorca Airport Transfers | Private Minibus | youtransfers",
        description:
          "Book private airport transfers in Mallorca with youtransfers. Comfortable minibuses for families and groups, clear prices per vehicle and easy online booking.",
        h1: "Private airport transfers in Mallorca",
      },
      es: {
        title: "Transfer en Mallorca y aeropuerto de Palma | youtransfers",
        description:
          "Reserva tu traslado privado en Mallorca con youtransfers. Minibuses para familias y grupos, precios transparentes por vehículo y reservas online.",
        h1: "Transfers privados en Mallorca",
      },
    },
  },
  {
    id: "fleet",
    slug: { en: "fleet", es: "flota" },
    indexable: true,
    seo: { en: nav("Página de confianza (flota). Apoya 'minibus' y la conversión."), es: nav("Página de confianza (flota).") },
    copy: {
      en: {
        title: "Our Fleet | Minibuses for Families and Groups | youtransfers",
        description: "The youtransfers fleet in Mallorca: vehicle categories, seats and luggage capacity. Choose the right vehicle for your group.",
        h1: "Our fleet",
        answer:
          "youtransfers operates its own fleet of minibuses in Mallorca. Each vehicle category is listed with its seats and luggage capacity, and the booking form only offers vehicles that fit your group.",
      },
      es: {
        title: "Nuestra flota | Minibuses para familias y grupos | youtransfers",
        description: "La flota de youtransfers en Mallorca: categorías de vehículo, plazas y capacidad de equipaje.",
        h1: "Nuestra flota",
        answer:
          "youtransfers opera una flota propia de minibuses en Mallorca. Cada categoría indica plazas y capacidad de equipaje, y el formulario solo ofrece vehículos que se ajustan a tu grupo.",
      },
    },
  },
  {
    id: "destinations",
    slug: { en: "destinations", es: "destinos" },
    indexable: true,
    seo: { en: nav("Hub de enlazado interno hacia las landings por trayecto."), es: nav("Hub de enlazado interno.") },
    copy: {
      en: {
        title: "Mallorca Transfer Destinations from Palma Airport | youtransfers",
        description: "Private transfers from Palma Airport to Alcudia, Magaluf, Palma Nova, Santa Ponsa, Pollensa, Sóller and more. Distances and journey times.",
        h1: "Transfer destinations in Mallorca",
        answer:
          "youtransfers drives from Palma de Mallorca Airport (PMI) to any address in Mallorca. These are the routes our customers book most, with approximate distances and journey times.",
      },
      es: {
        title: "Destinos de traslado desde el aeropuerto de Palma | youtransfers",
        description: "Traslados privados del aeropuerto de Palma a Alcúdia, Magaluf, Palmanova, Santa Ponsa, Pollença, Sóller y más. Distancias y tiempos.",
        h1: "Destinos de traslado en Mallorca",
        answer:
          "youtransfers lleva desde el aeropuerto de Palma (PMI) a cualquier dirección de Mallorca. Estas son las rutas más solicitadas, con distancias y tiempos aproximados.",
      },
    },
  },
  {
    id: "about",
    slug: { en: "about-us", es: "nosotros" },
    indexable: true,
    seo: { en: nav("Página de entidad (GEO): qué es youtransfers, dónde opera, qué ofrece."), es: nav("Página de entidad (GEO).") },
    copy: {
      en: {
        title: "About youtransfers | Local Private Transfers in Mallorca",
        description: "youtransfers is a local private passenger transport company in Mallorca, Spain, providing pre-booked airport and group transfers across the island.",
        h1: "About youtransfers",
        answer:
          "youtransfers is a local private passenger transport company in Mallorca, Spain, providing pre-booked airport and group transfers between Palma de Mallorca Airport and destinations across the island.",
      },
      es: {
        title: "Sobre youtransfers | Traslados privados locales en Mallorca",
        description: "youtransfers es una empresa local de transporte privado de viajeros en Mallorca que realiza traslados reservados del aeropuerto y para grupos.",
        h1: "Sobre youtransfers",
        answer:
          "youtransfers es una empresa local de transporte privado de viajeros en Mallorca (España) que realiza traslados reservados con antelación entre el aeropuerto de Palma y cualquier destino de la isla.",
      },
    },
  },
  {
    id: "partners",
    slug: { en: "partners", es: "colaboradores" },
    indexable: true,
    seo: { en: nav("Landing B2B (hoteles, agencias, villas, wedding planners)."), es: nav("Landing B2B.") },
    copy: {
      en: {
        title: "Partner with youtransfers | Hotels, Agencies & Villas in Mallorca",
        description: "Transfers for your guests and clients in Mallorca. Hotels, travel agencies, villa managers and event planners: apply to become a partner.",
        h1: "Partner with youtransfers",
        answer:
          "youtransfers works with hotels, travel agencies, villa and holiday-rental managers, wedding planners and event organisers in Mallorca who need a reliable local transfer provider for their guests.",
      },
      es: {
        title: "Colabora con youtransfers | Hoteles, agencias y villas en Mallorca",
        description: "Traslados para tus huéspedes y clientes en Mallorca. Hoteles, agencias, gestores de villas y organizadores de eventos: solicita colaborar.",
        h1: "Colabora con youtransfers",
        answer:
          "youtransfers colabora con hoteles, agencias de viajes, gestores de villas y alquiler vacacional, wedding planners y organizadores de eventos en Mallorca que necesitan un proveedor local fiable.",
      },
    },
  },
  {
    id: "faqs",
    slug: { en: "faqs", es: "preguntas-frecuentes" },
    indexable: true,
    seo: { en: nav("FAQ consolidada (answer-first, FAQPage)."), es: nav("FAQ consolidada.") },
    copy: {
      en: {
        title: "Mallorca Airport Transfer FAQs | youtransfers",
        description: "Answers about booking, prices, luggage, children, flight delays, changes and cancellations for private transfers in Mallorca.",
        h1: "Frequently asked questions",
      },
      es: {
        title: "Preguntas frecuentes sobre traslados en Mallorca | youtransfers",
        description: "Respuestas sobre reservas, precios, equipaje, niños, retrasos, cambios y cancelaciones de traslados privados en Mallorca.",
        h1: "Preguntas frecuentes",
      },
    },
  },
  {
    id: "contact",
    slug: { en: "contact", es: "contacto" },
    indexable: true,
    seo: { en: nav("Contacto y NAP. Sin dirección física inventada (área de servicio)."), es: nav("Contacto y NAP.") },
    copy: {
      en: { title: "Contact youtransfers | Private Transfers in Mallorca", description: "Contact youtransfers about bookings, group quotes and partnerships in Mallorca.", h1: "Contact us" },
      es: { title: "Contacto | youtransfers Mallorca", description: "Contacta con youtransfers para reservas, presupuestos de grupo y colaboraciones en Mallorca.", h1: "Contacto" },
    },
  },
  {
    id: "book",
    slug: { en: "book", es: "reservar" },
    indexable: false,
    seo: null,
    copy: {
      en: { title: "Book your transfer | youtransfers", description: "Book a private transfer in Mallorca.", h1: "Book your transfer" },
      es: { title: "Reservar traslado | youtransfers", description: "Reserva un traslado privado en Mallorca.", h1: "Reserva tu traslado" },
    },
  },
  {
    id: "manage",
    slug: { en: "manage-booking", es: "gestionar-reserva" },
    indexable: false,
    seo: null,
    copy: {
      en: { title: "Manage your booking | youtransfers", description: "View or change your youtransfers booking.", h1: "Manage your booking" },
      es: { title: "Gestionar reserva | youtransfers", description: "Consulta o modifica tu reserva de youtransfers.", h1: "Gestiona tu reserva" },
    },
  },
  {
    id: "guides",
    slug: { en: "blog", es: "blog" },
    indexable: true,
    seo: { en: nav("Hub del contenido informacional."), es: nav("Hub del contenido informacional.") },
    copy: {
      en: { title: "Mallorca Travel Blog: Airport, Transport & Resorts | youtransfers", description: "Practical, up-to-date guides to Palma Airport, taxis, buses, trains, ports and where to stay in Mallorca, from a local transfer company.", h1: "Mallorca travel blog" },
      es: { title: "Blog de Mallorca: aeropuerto, transporte y zonas | youtransfers", description: "Guías prácticas y actualizadas sobre el aeropuerto de Palma, taxis, autobuses, tren, puertos y dónde alojarse en Mallorca, de una empresa local de traslados.", h1: "Blog de viajes a Mallorca" },
    },
  },
];

export const staticPageById = new Map(staticPages.map((p) => [p.id, p]));

/** Main FAQ set (home + /faqs). Answers only state confirmed facts or how the platform works. */
export const mainFaqs: Localized<Faq[]> = {
  en: [
    { q: "How do I book an airport transfer in Mallorca?", a: "Enter your pickup, destination, date, time and number of passengers in the booking form. You see the total price for each suitable vehicle, choose one, add your details and pay securely online. You receive a confirmation by email." },
    { q: "Where will my driver meet me at Palma Airport?", a: "In the arrivals hall, after you collect your luggage. The exact meeting point and a contact number are included in your booking confirmation." },
    { q: "How much does a private transfer in Mallorca cost?", a: "It depends on the route, the vehicle needed for your group, the date and time. The price is per vehicle, not per person, and the booking form shows the total before you enter any personal details." },
    { q: "What happens if my flight is delayed?", a: "Add your flight number when booking so we have your arrival details. The conditions for delays are shown before you pay and in your confirmation." },
    { q: "Can I book a return transfer?", a: "Yes. Choose 'Return' in the booking form and add the date and time of your journey back. Both journeys are in the same booking and the total is shown clearly." },
    { q: "Can I travel with children?", a: "Yes. Indicate the number of children and infants when booking and request child seats in the extras step, giving each child's age so we can prepare the right seat." },
    { q: "How much luggage can I bring?", a: "Each vehicle category has a set luggage capacity. Enter your suitcases and any special items when booking; the system only offers vehicles with enough space." },
    { q: "Can I book a minibus for a group?", a: "Yes. Minibuses are the core of our fleet. If your group needs more than one vehicle, the booking form shows the combined price, or you can request a group quote." },
    { q: "How can I change my booking?", a: "Use 'Manage booking' with your booking reference and email, or the secure link in your confirmation email, to request a change." },
    { q: "What is the cancellation policy?", a: "The cancellation conditions that apply to your booking are shown before you pay and included in your confirmation. You can request a cancellation from 'Manage booking'." },
  ],
  es: [
    { q: "¿Cómo reservo un traslado desde el aeropuerto en Mallorca?", a: "Introduce recogida, destino, fecha, hora y número de pasajeros en el formulario. Verás el precio total de cada vehículo adecuado, eliges uno, añades tus datos y pagas online de forma segura. Recibirás la confirmación por email." },
    { q: "¿Dónde me espera el conductor en el aeropuerto de Palma?", a: "En el vestíbulo de llegadas, después de recoger el equipaje. El punto de encuentro exacto y un teléfono de contacto figuran en tu confirmación." },
    { q: "¿Cuánto cuesta un traslado privado en Mallorca?", a: "Depende de la ruta, del vehículo que necesite tu grupo, de la fecha y de la hora. El precio es por vehículo, no por persona, y el formulario muestra el total antes de pedirte datos personales." },
    { q: "¿Qué pasa si mi vuelo se retrasa?", a: "Añade tu número de vuelo al reservar para que tengamos los datos de llegada. Las condiciones para retrasos se muestran antes de pagar y en tu confirmación." },
    { q: "¿Puedo reservar ida y vuelta?", a: "Sí. Elige «Ida y vuelta» en el formulario e indica fecha y hora del regreso. Ambos trayectos van en la misma reserva con el total desglosado." },
    { q: "¿Puedo viajar con niños?", a: "Sí. Indica el número de niños y bebés al reservar y solicita sillas infantiles en el paso de extras, con la edad de cada niño." },
    { q: "¿Cuánto equipaje puedo llevar?", a: "Cada categoría de vehículo tiene una capacidad de equipaje. Indica tus maletas y objetos especiales al reservar; el sistema solo ofrece vehículos con espacio suficiente." },
    { q: "¿Puedo reservar un minibús para un grupo?", a: "Sí. Los minibuses son la base de nuestra flota. Si tu grupo necesita más de un vehículo, el formulario muestra el precio conjunto, o puedes pedir presupuesto." },
    { q: "¿Cómo modifico mi reserva?", a: "Desde «Mi reserva», con tu localizador y email, o con el enlace seguro de tu email de confirmación, puedes solicitar un cambio." },
    { q: "¿Cuál es la política de cancelación?", a: "Las condiciones de cancelación de tu reserva se muestran antes de pagar y figuran en tu confirmación. Puedes solicitar la cancelación desde «Mi reserva»." },
  ],
};
