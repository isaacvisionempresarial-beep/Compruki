import type { Metadata } from "next";
import { StatusPage } from "@/components/status-page";
import { notFoundActions, notFoundAside, notFoundBody } from "@/app/tienda/not-found-content";

export const metadata: Metadata = {
  title: "No encontrado", description: "Ese producto o pedido no está en la tienda. Puedes volver al catálogo o consultar con número y celular.",
};

export default function StoreNotFound() {
  return (
    <StatusPage
      eyebrow="Tienda" title="No encontramos eso" body={notFoundBody}
      actions={notFoundActions} asideItems={notFoundAside}
    />
  );
}
