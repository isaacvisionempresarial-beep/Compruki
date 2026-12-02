import type { Metadata } from "next";
import { conditionsDescription } from "@/app/tienda/condiciones/condiciones-content";
export const conditionsMetadata: Metadata = {
  title: "Condiciones", description: conditionsDescription, robots: { index: false, follow: false },
  openGraph: { title: "Condiciones · COMPRUKI", description: conditionsDescription, url: "/tienda/condiciones" },
  twitter: { card: "summary_large_image", title: "Condiciones · COMPRUKI", description: conditionsDescription },
};
