export { matchesCatalogProduct } from "@/components/panel/catalog-screen-match";

export const CATALOG_FILTERS = [{ id: "todos", label: "Todos" }, { id: "diferencia", label: "Otra cifra" }, { id: "preguntas", label: "Preguntas abiertas" }, { id: "tienda", label: "En tienda" }, { id: "agotados", label: "Publicado no pedible" }, { id: "ocultos", label: "Borrador" }] as const;

export type CatalogFilterId = (typeof CATALOG_FILTERS)[number]["id"];

export function catalogEmptyMessage(total: number, searched: number, filter: CatalogFilterId, query: string, canManageCommerce: boolean) {
  if (total === 0) {
    return canManageCommerce
      ? "Todavía no hay productos en el catálogo. Crea uno a mano. No cobra. Importar desde Dropi sigue pendiente de autorización."
      : "Todavía no hay productos en el catálogo. Solo el propietario puede crear uno. No cobra. Importar desde Dropi sigue pendiente de autorización.";
  }
  if (query && searched === 0) return "Ningún producto coincide con la búsqueda.";
  if (filter === "diferencia") return "Ninguna ficha tiene otro precio o costo guardado."; if (filter === "preguntas") return "Ninguna ficha tiene preguntas abiertas.";
  if (filter === "tienda") return "No hay productos en tienda."; if (filter === "ocultos") return "No hay borradores.";
  if (filter === "agotados") return "No hay publicados no pedibles.";
  return "No hay productos en este grupo.";
}
