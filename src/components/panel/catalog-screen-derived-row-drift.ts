import { type StoreOrder } from "@/lib/store-order";
import { type CatalogProduct } from "@/lib/catalog";
import type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";
import { catalogScreenDerivedRowDriftProduct } from "@/components/panel/catalog-screen-derived-row-drift-product";

export type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";

export function buildCatalogRowDrift(orders: StoreOrder[], products: CatalogProduct[]): CatalogRowDrift {
  const notes: CatalogRowDrift = new Map();
  for (const product of products) {
    const entry = catalogScreenDerivedRowDriftProduct(orders, product);
    if (!entry) continue;
    notes.set(product.sku, entry);
  }
  return notes;
}