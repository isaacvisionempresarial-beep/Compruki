import type { CatalogProduct } from "@/lib/catalog";
import { loadProducts, saveProducts } from "@/server/pg-persistence";
import { normalizeStoredProduct } from "@/server/catalog-store-io-rw-normalize";
export async function readProducts() { return (await loadProducts()).map((product) => normalizeStoredProduct(product)); }
export async function writeProducts(products: CatalogProduct[]) { await saveProducts(products); }
