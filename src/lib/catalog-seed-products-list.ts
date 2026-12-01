import type { CatalogProduct } from "@/lib/catalog-types";
import { audifonos, organizador, taza, vasos } from "@/lib/catalog-seed-products";
import { seedCatalogBase, seedHistoryEntry, withSkuFields } from "@/lib/catalog-seed-build";

export function buildSeedCatalogProducts(): CatalogProduct[] {
  const base = seedCatalogBase;
  return [
    {
      id: "prd_organizador",
      ...base,
      ...organizador,
      history: [seedHistoryEntry("his_organizador", base.updatedAt, withSkuFields(organizador), "Alta del producto.")],
    },
    {
      id: "prd_audifonos",
      ...base,
      ...audifonos,
      history: [seedHistoryEntry("his_audifonos", base.updatedAt, withSkuFields(audifonos), "Alta del producto.")],
    },
    {
      id: "prd_taza",
      ...base,
      ...taza,
      history: [seedHistoryEntry("his_taza", base.createdAt, withSkuFields(taza), "Alta del producto.")],
    },
    {
      id: "prd_vasos",
      ...base,
      ...vasos,
      updatedAt: "2026-11-02T16:10:00-05:00",
      history: [
        seedHistoryEntry("his_vasos_alta", base.createdAt, withSkuFields(vasos, true), "Alta del producto."),
        seedHistoryEntry("his_vasos_stock", "2026-11-02T16:10:00-05:00", withSkuFields(vasos), "Quedó marcado como no disponible."),
      ],
    },
  ];
}
