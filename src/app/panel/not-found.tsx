import type { Metadata } from "next";
import { StatusPage } from "@/components/status-page";
import { notFoundActions, notFoundAside, notFoundBody } from "@/app/panel/not-found-content";

export const metadata: Metadata = {
  title: "No encontrado", description: "Ese pedido o producto no está en el panel. Puedes volver a pedidos o al catálogo. Dropi no está conectado.",
};

export default function PanelNotFound() {
  return (
    <StatusPage
      wide eyebrow="Tienda" title="No está en este panel" body={notFoundBody}
      actions={notFoundActions} asideItems={notFoundAside}
    />
  );
}
