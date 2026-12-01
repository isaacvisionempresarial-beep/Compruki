import type { CatalogAsset, CatalogProduct, PriceHistoryEntry } from "@/lib/catalog-types";
import type { CatalogSeedDef } from "@/lib/catalog-seed-products";

export function seedHistoryEntry(
  id: string,
  changedAt: string,
  product: Omit<CatalogProduct, "id" | "createdAt" | "updatedAt" | "history" | "category" | "image" | "assets" | "variants" | "highlights" | "answers">,
  summary: string,
): PriceHistoryEntry {
  return {
    id,
    changedAt,
    actorName: "Ana Ríos",
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
    published: product.published,
    available: product.available,
    summary,
  };
}

export function withSkuFields(def: CatalogSeedDef, available = def.available) {
  return {
    ...def,
    available,
    description: def.description,
    sku: def.sku,
    externalRef: "",
  };
}

export const seedCatalogBase = {
  externalRef: "",
  category: "",
  image: null,
  assets: [] as CatalogAsset[],
  variants: [] as string[],
  highlights: "",
  answers: "",
  createdAt: "2026-11-01T09:00:00-05:00",
  updatedAt: "2026-11-02T11:30:00-05:00",
};

export { buildSeedCatalogProducts } from "@/lib/catalog-seed-products-list";
