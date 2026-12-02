import type { CatalogProduct } from "@/lib/catalog-types";
import { buildSeedBasicProducts } from "@/lib/catalog-seed-products-basic";
import { buildSeedVasosProduct } from "@/lib/catalog-seed-products-vasos";

export function buildSeedCatalogProducts(): CatalogProduct[] {
  return [...buildSeedBasicProducts(), buildSeedVasosProduct()];
}
