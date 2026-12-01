import type { Metadata } from "next";

const panelDescription =
  "Panel de COMPRUKÍ. Catálogo, pedidos, sincronización y margen.";

export const panelMetadata: Metadata = {
  title: {
    default: "Panel",
    template: "%s · COMPRUKI",
  },
  description: panelDescription,
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Panel · COMPRUKI",
    description: panelDescription,
    url: "/panel",
  },
  twitter: {
    card: "summary",
    title: "Panel · COMPRUKI",
    description: panelDescription,
  },
};
