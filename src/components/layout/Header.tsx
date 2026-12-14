import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export interface NavItem { href: string; label: string }

export function Header({ locale, t, slugPairs }: { locale: Locale; t: Dictionary; slugPairs: Array<[string, string]> }) {
  const nav: NavItem[] = [
    { href: pathFor("service:airport", locale), label: t.nav.airport },
    { href: pathFor("static:destinations", locale), label: t.nav.destinations },
    { href: pathFor("static:fleet", locale), label: t.nav.fleet },
    { href: pathFor("static:about", locale), label: t.nav.about },
    { href: pathFor("static:guides", locale), label: t.nav.guides },
    { href: pathFor("static:faqs", locale), label: t.nav.faqs },
    { href: pathFor("static:contact", locale), label: t.nav.contact },
  ];
  const manage = pathFor("static:manage", locale);
  const book = pathFor("static:book", locale);
  return (
    <header className="on-dark sticky top-0 z-40 bg-deep text-white">
      <div className="container-page flex h-16 items-center gap-4">
        <Link href={`/${locale}/`} className="shrink-0" aria-label="youtransfers — home">
          <Logo height={26} />
        </Link>
        <nav aria-label="Main" className="ml-2 hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitcher locale={locale} label={t.nav.language} slugPairs={slugPairs} />
          </div>
          <Link href={manage} className="hidden whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 md:inline-flex">
            {t.nav.manage}
          </Link>
          <Link href={book} className="btn btn-accent min-h-10 whitespace-nowrap px-4 text-sm" data-track="cta_book_header">
            {t.nav.book}
          </Link>
          <MobileMenu
            nav={[...nav, { href: manage, label: t.nav.manage }]}
            openLabel={t.nav.menu}
            closeLabel={t.nav.close}
            languageSlot={<LanguageSwitcher locale={locale} label={t.nav.language} slugPairs={slugPairs} />}
          />
        </div>
      </div>
    </header>
  );
}
