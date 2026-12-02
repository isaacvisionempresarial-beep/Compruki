import type { CatalogProduct } from "@/lib/catalog";
import type { CatalogFilterId } from "@/components/panel/catalog-screen-shared";

export function matchesCatalogProduct(product: CatalogProduct, filter: CatalogFilterId, drifted: boolean, openQuestionCount: number) {
  if (filter === "diferencia") return drifted;
  if (filter === "preguntas") return openQuestionCount > 0;
  if (filter === "tienda") return product.published && product.available;
  if (filter === "ocultos") return !product.published;
  if (filter === "agotados") return product.published && !product.available;
  return true; }
