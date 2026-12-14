import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import type { WidgetText } from "./BookingWidget";

const errors = {
  en: { from: "Choose a pickup location.", to: "Choose a destination.", date: "Choose a date from today onwards.", time: "Choose a pickup time.", returnDate: "Choose a return date and time after the outbound journey.", same: "Pickup and destination must be different." },
  es: { from: "Elige un lugar de recogida.", to: "Elige un destino.", date: "Elige una fecha a partir de hoy.", time: "Elige la hora de recogida.", returnDate: "Elige fecha y hora de vuelta posteriores a la ida.", same: "La recogida y el destino deben ser distintos." },
};

export function widgetText(t: Dictionary, locale: Locale): WidgetText {
  const b = t.booking;
  return {
    title: b.title, oneWay: b.oneWay, return: b.return, from: b.from, to: b.to,
    fromPlaceholder: b.fromPlaceholder, toPlaceholder: b.toPlaceholder, date: b.date, time: b.time,
    returnDate: b.returnDate, returnTime: b.returnTime, passengers: b.passengers, adults: b.adults,
    children: b.children, infants: b.infants, luggage: b.luggage, submit: b.submit, swap: b.swap,
    passengersLabel: locale === "es" ? "{n} pasajeros" : "{n} passengers",
    errors: errors[locale],
  };
}
