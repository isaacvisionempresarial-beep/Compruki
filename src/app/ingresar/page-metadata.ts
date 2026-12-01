import type { Metadata } from "next";

const loginDescription = "Entra al panel de COMPRUKÍ o visita la tienda online.";

export const loginMetadata: Metadata = {
  title: "Iniciar sesión",
  description: loginDescription,
  robots: { index: false, follow: false, nocache: true },
  openGraph: { title: "Iniciar sesión · COMPRUKÍ", description: loginDescription, url: "/ingresar" },
  twitter: { card: "summary", title: "Iniciar sesión · COMPRUKÍ", description: loginDescription },
};
