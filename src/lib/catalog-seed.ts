import type { CatalogProduct } from "@/lib/catalog-types";
import { buildSeedCatalogProducts } from "@/lib/catalog-seed-build";

export function seedCatalog(): CatalogProduct[] {
  return buildSeedCatalogProducts();
}
