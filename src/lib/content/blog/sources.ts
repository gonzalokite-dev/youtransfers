import type { BlogSource } from "./types";

const A = "2026-12-14";
export const SRC = {
  taxiTariff: { label: "Ajuntament de Palma (mobipalma) — Tarifas servicio de taxi Mallorca 2025, Decreto 20/2025, de 23 de mayo", url: "https://www.mobipalma.mobi/es/taxi/tarifas/", accessed: A },
  aenaTaxi: { label: "Aena — Aeropuerto de Palma de Mallorca: taxi", url: "https://www.aena.es/es/palma-de-mallorca/como-llegar/taxi.html", accessed: A },
  aenaBus: { label: "Aena — Aeropuerto de Palma de Mallorca: autobús", url: "https://www.aena.es/es/palma-de-mallorca/como-llegar/autobus.html", accessed: A },
  aenaVtc: { label: "Aena — Aeropuerto de Palma de Mallorca: VTC", url: "https://www.aena.es/es/palma-de-mallorca/como-llegar/vtc.html", accessed: A },
  aenaHome: { label: "Aena — Aeropuerto de Palma de Mallorca", url: "https://www.aena.es/es/palma-de-mallorca.html", accessed: A },
  aenaStats: { label: "Aena — Estadísticas de tráfico", url: "https://www.aena.es/es/estadisticas/inicio.html", accessed: A },
  wikiPmi: { label: "Wikipedia — Palma de Mallorca Airport", url: "https://en.wikipedia.org/wiki/Palma_de_Mallorca_Airport", accessed: A },
  tibAirport: { label: "TIB — Conexiones con el aeropuerto", url: "https://www.tib.org/es/red-de-transportes/conexiones-aeropuerto", accessed: A },
  tibCard: { label: "TIB — Pago con tarjeta bancaria", url: "https://www.tib.org/es/billetes-y-tarifas/tarjeta-bancaria", accessed: A },
  tibCash: { label: "TIB — Billete sencillo en el bus", url: "https://www.tib.org/es/billetes-y-tarifas/billete-sencillo-en-bus", accessed: A },
  caibCard: { label: "Govern de les Illes Balears — Targeta Única de transport públic de Mallorca", url: "https://www.caib.es/webgoib/-/targeta-unica-de-transport-public-de-mallorca", accessed: A },
  uberTaxi: { label: "Uber — Taxi en Palma", url: "https://www.uber.com/es/es-es/r/cities/taxi/palma-es-ib-es/", accessed: A },
  uberPmi: { label: "Uber — Aeropuerto de Palma de Mallorca (PMI)", url: "https://www.uber.com/global/es-es/r/airports/pmi/", accessed: A },
  soller: { label: "Ferrocarril de Sóller — Horarios y tarifas", url: "https://trendesoller.com/horarios", accessed: A },
  sollerFaq: { label: "Ferrocarril de Sóller — Preguntas frecuentes", url: "https://trendesoller.com/faqs", accessed: A },
  port: { label: "Ports de Balears — Puerto de Palma", url: "https://www.portsdebalears.com/es/palma", accessed: A },
  mdbWhich: { label: "Majorca Daily Bulletin — Palma airport one of the worst for EES border control queues (30 Jul 2026)", url: "https://www.majorcadailybulletin.com/holiday/airport/2026/07/30/144535/palma-airport-one-the-worst-for-ees-border-control-queues-for-britons-heading-mallorca-according-which.html", accessed: A },
  mdbEes: { label: "Majorca Daily Bulletin — EES has led to more than 94,000 entry refusals (14 Dec 2026)", url: "https://www.majorcadailybulletin.com/news/local/2026/12/14/148275/entry-exit-system-ees-has-led-more-than-000-entry-refusals.html", accessed: A },
} satisfies Record<string, BlogSource>;
