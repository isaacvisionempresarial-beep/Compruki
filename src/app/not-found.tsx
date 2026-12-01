import type { Metadata } from "next";
import { StatusPage } from "@/components/status-page";
import { notFoundActions, notFoundAside } from "@/app/not-found-content";

export const metadata: Metadata = {
  title: "No encontrada",
  description: "Esta página no existe en COMPRUKI. Puedes abrir la tienda o entrar al panel.",
};

export default function NotFound() {
  return (
    <main id="contenido" tabIndex={-1} className="min-h-dvh bg-canvas outline-none">
      <StatusPage
        showBrand
        eyebrow="COMPRUKI"
        title="Esta página no está"
        body="La dirección no corresponde a una pantalla de la tienda ni del panel. No se creó ni se borró nada. El carrito de este navegador no cambia. No cobra."
        actions={notFoundActions}
        asideItems={notFoundAside}
      />
    </main>
  );
}
