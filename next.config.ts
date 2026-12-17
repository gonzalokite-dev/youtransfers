import type { NextConfig } from "next";
import { bookingEngineEnabled } from "./src/lib/config/features";

/**
 * Notes
 * - Cache Components is intentionally disabled: public pages are statically generated with
 *   generateStaticParams and admin/booking surfaces are dynamic. See docs/ARCHITECTURE.md.
 * - trailingSlash matches the URL architecture defined in the SEO plan (/en/fleet/).
 * - PGlite ships WASM assets and must stay external to the server bundle.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=(self)" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  experimental: { globalNotFound: true },
  serverExternalPackages: ["@electric-sql/pglite"],
  // SQL migrations are read from disk at runtime; make sure serverless bundles include them.
  outputFileTracingIncludes: { "/**": ["./db/migrations/*.sql"] },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1536, 1920],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Temporary (307) while the booking engine is off: these URLs come back with it.
    if (bookingEngineEnabled) return [];
    return ["/en/book", "/en/manage-booking", "/es/reservar", "/es/gestionar-reserva"].map((path) => ({
      source: `${path}/:rest*`,
      destination: path.startsWith("/es") ? "/es/" : "/en/",
      permanent: false,
    }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Private surfaces must never be indexed, regardless of robots.txt.
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
