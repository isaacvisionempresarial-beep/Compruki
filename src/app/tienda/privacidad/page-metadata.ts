import type { Metadata } from "next";
import { privacyDescription } from "@/app/tienda/privacidad/privacidad-content";
export const privacyMetadata: Metadata = {
  title: "Privacidad", description: privacyDescription, robots: { index: false, follow: false },
  openGraph: { title: "Privacidad · COMPRUKI", description: privacyDescription, url: "/tienda/privacidad" },
  twitter: { card: "summary_large_image", title: "Privacidad · COMPRUKI", description: privacyDescription },
};
