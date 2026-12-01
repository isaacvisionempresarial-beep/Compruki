import type { Metadata } from "next";
import { renderCatalogPage } from "@/app/panel/catalogo/page-body";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Fichas, precios, costos y publicación de lo que se vende. Importar desde Dropi sigue pendiente.",
};

export const dynamic = "force-dynamic";

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ filtro?: string }> }) {
  return renderCatalogPage((await searchParams).filtro);
}
