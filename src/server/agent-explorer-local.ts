import { listProducts } from "@/server/catalog-store";
import type { ExplorerShortlist } from "@/server/agent-explorer-types";
import { buildLocalExplorerBullets, filterExplorerProducts, toExplorer } from "@/server/agent-explorer-local-map";
import { getCatalogCategories } from "@/server/agent-explorer-local-catalog";
export { filterExplorerProducts, buildLocalExplorerBullets } from "@/server/agent-explorer-local-map";
export { getCatalogCategories, getProductDetails } from "@/server/agent-explorer-local-catalog";
/** AG-02 · search_provider_products (modo local). No consulta Dropi. Deja trazado source=catalogo_local. */
export async function searchLocalCatalog(query = "", category = ""): Promise<ExplorerShortlist> {
  const categories = await getCatalogCategories(), [q, cat] = [query.trim(), category.trim()];
  const results = filterExplorerProducts((await listProducts()).map(toExplorer), query, category);
  return { query: q, category: cat, sourceLabel: "Catálogo local de la tienda piloto", dropiLive: false, categories, results, via: "local", costEstimateCop: 0, bullets: buildLocalExplorerBullets(results, q, cat) };
}
