import type { CatalogProduct, PriceHistoryEntry } from "@/lib/catalog-types";
import type { CatalogSeedDef } from "@/lib/catalog-seed-products";

export function seedHistoryEntry(
  id: string,
  changedAt: string,
  product: Omit<CatalogProduct, "id" | "createdAt" | "updatedAt" | "history" | "category" | "image" | "assets" | "variants" | "highlights" | "answers">,
  summary: string,
): PriceHistoryEntry {
  return {
    id, changedAt, actorName: "Ana Ríos",
    price: product.price, cost: product.cost, shipping: product.shipping, commissions: product.commissions,
    published: product.published, available: product.available, summary,
  };
}

export function withSkuFields(def: CatalogSeedDef, available = def.available) {
  return { ...def, available, description: def.description, sku: def.sku, externalRef: "" };
}

export { seedCatalogBase } from "@/lib/catalog-seed-base";
export { buildSeedCatalogProducts } from "@/lib/catalog-seed-products-list";
