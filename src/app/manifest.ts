import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Desa Cimanggu I — Sistem Informasi & Perencanaan Desa",
    short_name: "Desa Cimanggu I",
    description:
      "Aplikasi resmi layanan warga, RKP, RKKD, APBDes, dan manajemen digital Pemerintah Desa Cimanggu I.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#0b1120",
    theme_color: "#0b1120",
    categories: ["government", "productivity"],
    icons: [
      {
        src: "/images/logo-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/logo-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/logo-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
