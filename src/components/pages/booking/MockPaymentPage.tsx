import { notFound } from "next/navigation";
import { Suspense } from "react";
import { MockPaymentView } from "@/components/booking/MockPaymentView";
import { paymentProvider } from "@/lib/config/env";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";

export function MockPaymentPage({ locale }: { locale: Locale }) {
  if (paymentProvider() !== "mock") notFound();
  return (
    <section className="container-page py-10 md:py-14">
      <Suspense fallback={null}>
        <MockPaymentView locale={locale} confirmationPath={pathFor("bookConfirmation", locale)} />
      </Suspense>
    </section>
  );
}
