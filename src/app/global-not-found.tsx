import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { manrope, outfit } from "@/lib/fonts";

export const metadata: Metadata = { title: "404 · youtransfers", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${outfit.variable} ${manrope.variable}`}>
      <body>
        <main className="container-page py-20">
          <p className="eyebrow">404</p>
          <h1 className="mt-2 text-title-1 font-bold">Page not found · Página no encontrada</h1>
          <p className="mt-4 max-w-xl text-ink-soft">The page you are looking for does not exist. · La página que buscas no existe.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/en/" className="btn btn-primary">Go to home</Link>
            <Link href="/es/" className="btn btn-secondary">Ir al inicio</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
