import { listProducts } from "@/server/catalog-store";
import type { ExplorerProduct } from "@/server/agent-explorer-types";
import { toExplorer } from "@/server/agent-explorer-local-map";

export async function getCatalogCategories(): Promise<string[]> {
  return [...new Set((await listProducts()).map((product) => product.category.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
}
export async function getProductDetails(sku: string): Promise<ExplorerProduct | null> { const product = (await listProducts()).find((item) => item.sku === sku.trim().toUpperCase()); return product ? toExplorer(product) : null; }
