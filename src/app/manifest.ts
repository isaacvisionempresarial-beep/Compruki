import type { MetadataRoute } from "next";
import { manifestIcons } from "@/app/manifest-icons";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/tienda",
    name: "COMPRUKI",
    short_name: "COMPRUKI",
    description: "Tu negocio, en modo venta. Pagas al recibir. El envío se acuerda aparte.",
    start_url: "/tienda",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#f6f8fc",
    theme_color: "#222638",
    lang: "es-CO",
    dir: "ltr",
    categories: ["shopping", "business"],
    prefer_related_applications: false,
    icons: manifestIcons,
  };
}
