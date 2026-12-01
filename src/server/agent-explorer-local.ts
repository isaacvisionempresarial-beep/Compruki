import { listProducts } from "@/server/catalog-store";
import type { ExplorerProduct, ExplorerShortlist } from "@/server/agent-explorer-types";
import {
  buildLocalExplorerBullets,
  filterExplorerProducts,
  toExplorer,
} from "@/server/agent-explorer-local-map";

export { filterExplorerProducts, buildLocalExplorerBullets } from "@/server/agent-explorer-local-map";

/** AG-02 · get_catalog_categories — solo catálogo propio. */
export async function getCatalogCategories(): Promise<string[]> {
  const products = await listProducts();
  const set = new Set<string>();
  for (const product of products) {
    const category = product.category.trim();
    if (category) set.add(category);
  }
  return [...set].sort((a, b) => a.localeCompare(b, "es"));
}

/** AG-02 · get_product_details — ficha local por SKU. */
export async function getProductDetails(sku: string): Promise<ExplorerProduct | null> {
  const products = await listProducts();
  const product = products.find((item) => item.sku === sku.trim().toUpperCase());
  return product ? toExplorer(product) : null;
}

/**
 * AG-02 · search_provider_products (modo local).
 * No consulta Dropi. Deja trazado source=catalogo_local.
 */
export async function searchLocalCatalog(query = "", category = ""): Promise<ExplorerShortlist> {
  const products = await listProducts();
  const categories = await getCatalogCategories();
  const mapped = products.map(toExplorer);
  const results = filterExplorerProducts(mapped, query, category);
  const q = query.trim();
  const cat = category.trim();

  return {
    query: q,
    category: cat,
    sourceLabel: "Catálogo local de la tienda piloto",
    dropiLive: false,
    categories,
    results,
    via: "local",
    costEstimateCop: 0,
    bullets: buildLocalExplorerBullets(results, q, cat),
  };
}
