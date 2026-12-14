import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <section className="container-page py-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-title-1 font-bold">Page not found · Página no encontrada</h1>
      <p className="mt-4 max-w-xl text-ink-soft">
        The page you are looking for does not exist or has moved. · La página que buscas no existe o ha cambiado de dirección.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/en/" className="btn btn-primary">Go to home</Link>
        <Link href="/es/" className="btn btn-secondary">Ir al inicio</Link>
        <Link href="/en/destinations/" className="btn btn-secondary">Destinations</Link>
        <Link href="/es/destinos/" className="btn btn-secondary">Destinos</Link>
      </div>
    </section>
  );
}
