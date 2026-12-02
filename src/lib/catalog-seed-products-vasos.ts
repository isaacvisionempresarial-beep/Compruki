import type { CatalogProduct } from "@/lib/catalog-types";
import { vasos } from "@/lib/catalog-seed-products";
import { seedCatalogBase as base, seedHistoryEntry, withSkuFields } from "@/lib/catalog-seed-build";

export function buildSeedVasosProduct(): CatalogProduct {
  return {
    id: "prd_vasos", ...base, ...vasos, updatedAt: "2026-11-02T16:10:00-05:00",
    history: [
      seedHistoryEntry("his_vasos_alta", base.createdAt, withSkuFields(vasos, true), "Alta del producto."),
      seedHistoryEntry("his_vasos_stock", "2026-11-02T16:10:00-05:00", withSkuFields(vasos), "Quedó marcado como no disponible."),
    ],
  };
}
