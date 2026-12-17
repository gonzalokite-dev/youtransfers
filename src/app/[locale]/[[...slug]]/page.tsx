import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinationPage } from "@/components/pages/DestinationPage";
import { BlogIndexPage } from "@/components/pages/BlogIndexPage";
import { BlogPostPage } from "@/components/pages/BlogPostPage";
import { HomePage } from "@/components/pages/HomePage";
import { ServicePage } from "@/components/pages/ServicePage";
import { AboutPage, ContactPage, CreditsPage, DestinationsIndexPage, FaqsPage, FleetPage, LegalPageView, PartnersPage } from "@/components/pages/SimplePages";
import { BookPage } from "@/components/pages/booking/BookPage";
import { ConfirmationPage } from "@/components/pages/booking/ConfirmationPage";
import { ManagePage } from "@/components/pages/booking/ManagePage";
import { MockPaymentPage } from "@/components/pages/booking/MockPaymentPage";
import { destinationById } from "@/lib/content/destinations";
import { blogPostById, clusterLabels } from "@/lib/content/blog";
import { legalPages } from "@/lib/content/legal";
import { staticPageById } from "@/lib/content/pages";
import { serviceById } from "@/lib/content/services";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { resolveRoute, routes, type RouteEntry } from "@/lib/i18n/routes";
import { photoForRoute } from "@/lib/content/photos";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  return routes
    .filter((r) => r.published && r.locales.includes(locale))
    .map((r) => ({ slug: r.slug[locale] ? r.slug[locale].split("/") : [] }));
}

function resolve(locale: string, slug: string[] | undefined): { locale: Locale; route: RouteEntry } {
  if (!isLocale(locale)) notFound();
  const route = resolveRoute(locale, slug);
  if (!route) notFound();
  return { locale, route };
}

function titleAndDescription(route: RouteEntry, locale: Locale): { title: string; description: string } {
  const d = route.def;
  switch (d.kind) {
    case "static": {
      const c = staticPageById.get(d.id)!.copy[locale];
      return { title: c.title, description: c.description };
    }
    case "service": {
      const c = serviceById.get(d.id)!.content[locale].copy;
      return { title: c.title, description: c.description };
    }
    case "destination": {
      const c = destinationById.get(d.id)!.copy[locale];
      return { title: c.title, description: c.description };
    }
    case "blog": {
      const c = blogPostById.get(d.id)!.locales[locale]!;
      return { title: c.title, description: c.description };
    }
    case "legal": {
      const l = legalPages.find((x) => x.id === d.id)!;
      return { title: `${l.title[locale]} | youtransfers`, description: l.title[locale] };
    }
    case "bookConfirmation":
      return { title: locale === "es" ? "Confirmación de reserva | youtransfers" : "Booking confirmation | youtransfers", description: "" };
    case "bookPayMock":
      return { title: "Test payment | youtransfers", description: "" };
  }
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[[...slug]]">): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const { locale, route } = resolve(l, slug);
  const { title, description } = titleAndDescription(route, locale);
  const post = route.def.kind === "blog" ? blogPostById.get(route.def.id) : undefined;
  const article = post ? { publishedTime: post.datePublished, modifiedTime: post.dateModified, section: clusterLabels[post.cluster][locale] } : undefined;
  return buildMetadata({ locale, routeKey: route.key, title, description, article, ogImage: photoForRoute(route.key)?.src });
}

export default async function Page({ params }: PageProps<"/[locale]/[[...slug]]">) {
  const { locale: l, slug } = await params;
  const { locale, route } = resolve(l, slug);
  const d = route.def;
  switch (d.kind) {
    case "service":
      return <ServicePage locale={locale} id={d.id} />;
    case "destination":
      return <DestinationPage locale={locale} id={d.id} />;
    case "blog":
      return <BlogPostPage locale={locale} id={d.id} />;
    case "legal":
      return <LegalPageView locale={locale} id={d.id} />;
    case "bookConfirmation":
      return <ConfirmationPage locale={locale} />;
    case "bookPayMock":
      return <MockPaymentPage locale={locale} />;
    case "static":
      switch (d.id) {
        case "home": return <HomePage locale={locale} />;
        case "fleet": return <FleetPage locale={locale} />;
        case "destinations": return <DestinationsIndexPage locale={locale} />;
        case "about": return <AboutPage locale={locale} />;
        case "partners": return <PartnersPage locale={locale} />;
        case "faqs": return <FaqsPage locale={locale} />;
        case "contact": return <ContactPage locale={locale} />;
        case "guides": return <BlogIndexPage locale={locale} />;
        case "book": return <BookPage locale={locale} />;
        case "manage": return <ManagePage locale={locale} />;
        case "credits": return <CreditsPage locale={locale} />;
      }
  }
  notFound();
}
