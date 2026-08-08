import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Meyshan Med — Learning OS",
    short_name: "Meyshan Med",
    description:
      "A private medical learning space for MBBS study, active recall and USMLE preparation.",
    start_url: "/",
    display: "standalone",
    background_color: "#081c24",
    theme_color: "#081c24",
    orientation: "any",
    categories: ["education", "medical", "productivity"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-maskable.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
