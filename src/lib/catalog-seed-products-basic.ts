import type { CatalogProduct } from "@/lib/catalog-types";
import { audifonos, organizador, taza } from "@/lib/catalog-seed-products";
import { seedCatalogBase as base, seedHistoryEntry, withSkuFields } from "@/lib/catalog-seed-build";

export function buildSeedBasicProducts(): CatalogProduct[] {
  return [
    { id: "prd_organizador", ...base, ...organizador,
      history: [seedHistoryEntry("his_organizador", base.updatedAt, withSkuFields(organizador), "Alta del producto.")] },
    { id: "prd_audifonos", ...base, ...audifonos,
      history: [seedHistoryEntry("his_audifonos", base.updatedAt, withSkuFields(audifonos), "Alta del producto.")] },
    { id: "prd_taza", ...base, ...taza,
      history: [seedHistoryEntry("his_taza", base.createdAt, withSkuFields(taza), "Alta del producto.")] },
  ];
}
