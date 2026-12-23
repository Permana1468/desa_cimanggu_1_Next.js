import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Desa Cimanggu I — Smart Village",
    short_name: "Desa Cimanggu I",
    description:
      "Progressive Web App resmi layanan warga, RKP, RKKD, APBDes, dan informasi digital Pemerintah Desa Cimanggu I, Kabupaten Bogor.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#061730",
    theme_color: "#061730",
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
