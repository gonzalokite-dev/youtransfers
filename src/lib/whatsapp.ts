import { business, publicValue } from "@/lib/config/business";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";

/** Digits-only WhatsApp number, or null until it is confirmed in business.ts. */
export function whatsappNumber(): string | null {
  return publicValue(business.whatsapp)?.replace(/\D/g, "") || null;
}

export interface WhatsAppTopic {
  /** Destination name: the journey from Palma Airport. */
  destination?: string;
  /** Service name, e.g. "Traslados para bodas". */
  service?: string;
}

/** Pre-filled message: the customer only has to complete the blanks and send. */
export function whatsappMessage(locale: Locale, { destination, service }: WhatsAppTopic = {}): string {
  const es = locale === "es";
  const intro = destination
    ? es ? `Hola, quiero reservar un traslado del aeropuerto de Palma a ${destination}.` : `Hello, I would like to book a transfer from Palma Airport to ${destination}.`
    : service
      ? es ? `Hola, quiero información sobre: ${service}.` : `Hello, I would like information about: ${service}.`
      : es ? "Hola, quiero reservar un traslado en Mallorca." : "Hello, I would like to book a transfer in Mallorca.";
  const fields = es
    ? ["Recogida:", "Destino:", "Día y hora:", "Nº de vuelo:", "Pasajeros y maletas:"]
    : ["Pickup:", "Drop-off:", "Day and time:", "Flight number:", "Passengers and bags:"];
  return [intro, ...fields].join("\n");
}

/** wa.me link; while there is no number it falls back to the contact page. */
export function whatsappHref(locale: Locale, topic?: WhatsAppTopic): string {
  const n = whatsappNumber();
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(whatsappMessage(locale, topic))}` : pathFor("static:contact", locale);
}
