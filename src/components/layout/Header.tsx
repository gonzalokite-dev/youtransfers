import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";
import { DesktopNav } from "./DesktopNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { mainNav, secondaryNav } from "./nav";

export function Header({ locale, t, slugPairs }: { locale: Locale; t: Dictionary; slugPairs: Array<[string, string]> }) {
  const entries = mainNav(locale, t);
  const book = pathFor("static:book", locale);
  return (
    <header className="on-dark sticky top-0 z-40 bg-deep text-white">
      <div className="container-page flex h-16 items-center gap-4">
        <Link href={`/${locale}/`} className="shrink-0" aria-label="youtransfers — home">
          <Logo height={26} />
        </Link>
        <DesktopNav entries={entries} label={locale === "es" ? "Principal" : "Main"} />
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitcher locale={locale} label={t.nav.language} slugPairs={slugPairs} />
          </div>
          <Link href={book} className="btn btn-accent min-h-10 whitespace-nowrap px-4 text-sm" data-track="cta_book_header">
            {t.nav.book}
          </Link>
          <MobileMenu
            entries={entries}
            secondary={secondaryNav(locale, t)}
            openLabel={t.nav.menu}
            closeLabel={t.nav.close}
            languageSlot={<LanguageSwitcher locale={locale} label={t.nav.language} slugPairs={slugPairs} />}
          />
        </div>
      </div>
    </header>
  );
}
