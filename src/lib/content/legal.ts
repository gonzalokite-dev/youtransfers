import type { Localized } from "@/lib/i18n/locales";

export type LegalId = "legalNotice" | "privacy" | "cookies" | "terms" | "cancellation" | "luggage" | "carriage" | "accessibility";

export interface LegalPage {
  id: LegalId;
  slug: Localized<string>;
  title: Localized<string>;
  /** Plain, reviewed-before-launch outline. Bracketed fields are filled from business config. */
  body: Localized<string[]>;
}

const pendingNotice = {
  en: "This page is a structure pending legal review. It is not indexed and will be completed with the company's confirmed data before commercial launch.",
  es: "Esta página es una estructura pendiente de revisión jurídica. No se indexa y se completará con los datos confirmados de la empresa antes del lanzamiento comercial.",
};

export const legalPendingNotice = pendingNotice;

export const legalPages: LegalPage[] = [
  {
    id: "legalNotice",
    slug: { en: "legal-notice", es: "aviso-legal" },
    title: { en: "Legal notice", es: "Aviso legal" },
    body: {
      en: ["Company identification (LSSI-CE art. 10): legal name, tax ID, registered address, registry details and contact email.", "Transport authorisation held by the company.", "Terms of use of this website and intellectual property."],
      es: ["Identificación del titular (art. 10 LSSI-CE): razón social, CIF, domicilio, datos registrales y email de contacto.", "Autorización de transporte de la que es titular la empresa.", "Condiciones de uso del sitio web y propiedad intelectual."],
    },
  },
  {
    id: "privacy",
    slug: { en: "privacy-policy", es: "politica-de-privacidad" },
    title: { en: "Privacy policy", es: "Política de privacidad" },
    body: {
      en: ["Data controller and contact.", "Data we collect to provide a transfer: name, email, phone, flight number, pickup and drop-off addresses, special requirements.", "Legal bases: performance of the contract (bookings), consent (marketing, analytics cookies), legal obligations (invoicing).", "Processors: payment provider (Stripe), email delivery, hosting, maps.", "Retention periods and international transfers.", "Your rights: access, rectification, erasure, restriction, portability and objection; how to exercise them and how to complain to the AEPD."],
      es: ["Responsable del tratamiento y contacto.", "Datos que tratamos para prestar el traslado: nombre, email, teléfono, número de vuelo, direcciones de recogida y destino, necesidades especiales.", "Bases jurídicas: ejecución del contrato (reservas), consentimiento (comunicaciones comerciales, cookies analíticas), obligaciones legales (facturación).", "Encargados: proveedor de pagos (Stripe), envío de emails, hosting, mapas.", "Plazos de conservación y transferencias internacionales.", "Tus derechos: acceso, rectificación, supresión, limitación, portabilidad y oposición; cómo ejercerlos y reclamar ante la AEPD."],
    },
  },
  {
    id: "cookies",
    slug: { en: "cookie-policy", es: "politica-de-cookies" },
    title: { en: "Cookie policy", es: "Política de cookies" },
    body: {
      en: ["Necessary cookies: session for the booking process and admin area, language preference, your consent choice. They do not require consent.", "Analytics cookies (Google Analytics 4 via Google Tag Manager): only loaded after you accept them.", "Advertising cookies: not used unless you consent and they are listed here.", "You can change your choice at any time from the 'Cookie settings' link in the footer."],
      es: ["Cookies necesarias: sesión del proceso de reserva y del panel, preferencia de idioma y tu elección de consentimiento. No requieren consentimiento.", "Cookies analíticas (Google Analytics 4 mediante Google Tag Manager): solo se cargan si las aceptas.", "Cookies publicitarias: no se usan salvo consentimiento y si figuran aquí.", "Puedes cambiar tu elección en cualquier momento desde «Configurar cookies» en el pie de página."],
    },
  },
  {
    id: "terms",
    slug: { en: "terms-and-conditions", es: "condiciones-generales" },
    title: { en: "Terms and conditions of booking", es: "Condiciones generales de contratación" },
    body: {
      en: ["Parties and service description.", "Booking process, confirmation and price (per vehicle, taxes included).", "Payment methods and timing.", "Changes requested by the customer.", "Customer obligations: correct details, punctuality, luggage declared.", "Liability and force majeure.", "Applicable law and consumer dispute resolution."],
      es: ["Partes y descripción del servicio.", "Proceso de reserva, confirmación y precio (por vehículo, impuestos incluidos).", "Formas y momento del pago.", "Modificaciones solicitadas por el cliente.", "Obligaciones del cliente: datos correctos, puntualidad, equipaje declarado.", "Responsabilidad y fuerza mayor.", "Ley aplicable y resolución de conflictos de consumo."],
    },
  },
  {
    id: "cancellation",
    slug: { en: "cancellation-policy", es: "politica-de-cancelacion" },
    title: { en: "Cancellation and refund policy", es: "Política de cancelación y reembolsos" },
    body: {
      en: ["Cancellation deadlines and refund percentages (to be confirmed).", "How to request a cancellation.", "Refund method and timing.", "Cancellations by youtransfers and alternatives offered."],
      es: ["Plazos de cancelación y porcentajes de reembolso (pendiente de confirmar).", "Cómo solicitar la cancelación.", "Forma y plazo del reembolso.", "Cancelaciones por parte de youtransfers y alternativas."],
    },
  },
  {
    id: "luggage",
    slug: { en: "luggage-policy", es: "politica-de-equipaje" },
    title: { en: "Luggage policy", es: "Política de equipaje" },
    body: {
      en: ["Luggage included per vehicle category.", "Special luggage: bikes, golf bags, pushchairs, wheelchairs, pets (to be confirmed).", "Undeclared luggage and what happens if it does not fit."],
      es: ["Equipaje incluido por categoría de vehículo.", "Equipaje especial: bicicletas, golf, carritos, sillas de ruedas, mascotas (pendiente de confirmar).", "Equipaje no declarado y qué ocurre si no cabe."],
    },
  },
  {
    id: "carriage",
    slug: { en: "conditions-of-carriage", es: "condiciones-de-transporte" },
    title: { en: "Conditions of carriage", es: "Condiciones de transporte" },
    body: {
      en: ["Waiting times at the airport and other pickups (to be confirmed).", "Flight delays and missed pickups.", "Child restraint systems.", "Behaviour on board, food, drink and smoking."],
      es: ["Tiempos de espera en el aeropuerto y otras recogidas (pendiente de confirmar).", "Retrasos de vuelos y recogidas fallidas.", "Sistemas de retención infantil.", "Comportamiento a bordo, comida, bebida y tabaco."],
    },
  },
  {
    id: "accessibility",
    slug: { en: "accessibility", es: "accesibilidad" },
    title: { en: "Accessibility", es: "Accesibilidad" },
    body: {
      en: ["Website accessibility: this site targets WCAG 2.2 level AA. Contact us if you find a barrier.", "Vehicle accessibility: details of wheelchair-accessible vehicles will be published once confirmed. Tell us about any needs when booking."],
      es: ["Accesibilidad web: este sitio tiene como objetivo WCAG 2.2 nivel AA. Contacta con nosotros si encuentras una barrera.", "Accesibilidad de los vehículos: se publicará cuando esté confirmada. Indícanos tus necesidades al reservar."],
    },
  },
];
