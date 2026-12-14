import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "youtransfers Mallorca",
    short_name: "youtransfers",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F0",
    theme_color: "#062B5C",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
