import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Urusin — Panduan & Checklist Birokrasi Indonesia",
    short_name: "Urusin",
    description:
      "Panduan langkah demi langkah, checklist berkas interaktif, aturan per wilayah, dan estimasi tarif PNBP resmi untuk dokumen di Indonesia.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f5",
    theme_color: "#b42318",
    lang: "id",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
