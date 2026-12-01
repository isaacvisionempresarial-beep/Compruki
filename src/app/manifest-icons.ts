import type { MetadataRoute } from "next";

export const manifestIcons: MetadataRoute.Manifest["icons"] = [
  { src: "/icon", sizes: "32x32", type: "image/png" },
  { src: "/apple-icon", sizes: "180x180", type: "image/png" },
  { src: "/icono/192", sizes: "192x192", type: "image/png", purpose: "any" },
  { src: "/icono/512", sizes: "512x512", type: "image/png", purpose: "any" },
  { src: "/icono/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
];
