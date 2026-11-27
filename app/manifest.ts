import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Root Faction Sorter",
    short_name: "Root Sorter",
    description: "Sorteador de facções, alcance, mapa e baralho para Root.",
    start_url: "/",
    display: "standalone",
    background_color: "#e8dbbd",
    theme_color: "#e8dbbd",
    icons: [
      {
        src: "/malandroIcon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
