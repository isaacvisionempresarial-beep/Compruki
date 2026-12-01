export type CatalogFilter = "diferencia" | "preguntas" | "tienda" | "agotados" | "ocultos" | "todos";

const FILTERS: CatalogFilter[] = ["diferencia", "preguntas", "tienda", "agotados", "ocultos"];

/** Filtro inicial del catálogo a partir del parámetro `filtro` de la URL. */
export function parseCatalogFilter(raw?: string): CatalogFilter {
  const filtro = raw?.trim() ?? "todos";
  return FILTERS.includes(filtro as CatalogFilter) ? (filtro as CatalogFilter) : "todos";
}
