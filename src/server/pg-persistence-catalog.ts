import type { CatalogProduct } from "@/lib/catalog";
import { allowLocalJsonBootstrap, loadLocalCatalogOrSeed } from "@/server/pg-persistence-local";
import { saveProducts } from "@/server/pg-persistence-catalog-save";
import { readCatalogDocuments } from "@/server/pg-persistence-catalog-load";
export { saveProducts } from "@/server/pg-persistence-catalog-save";
export async function loadProducts(): Promise<CatalogProduct[]> {
  const docs = await readCatalogDocuments();
  if (docs.length > 0 || !allowLocalJsonBootstrap()) return docs;
  const seeded = loadLocalCatalogOrSeed();
  await saveProducts(seeded);
  return seeded;
}
