import type { CatalogAsset, CatalogProduct, PriceHistoryEntry } from "@/lib/catalog-types";
import { audifonos, organizador, taza, vasos, type CatalogSeedDef } from "@/lib/catalog-seed-products";

function entry(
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

function withSkuFields(def: CatalogSeedDef, available = def.available) {
  return {
    ...def,
    available,
    description: def.description,
    sku: def.sku,
    externalRef: "",
  };
}

export function seedCatalog(): CatalogProduct[] {
  const base = {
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

  return [
    {
      id: "prd_organizador",
      ...base,
      ...organizador,
      history: [entry("his_organizador", base.updatedAt, withSkuFields(organizador), "Alta del producto.")],
    },
    {
      id: "prd_audifonos",
      ...base,
      ...audifonos,
      history: [entry("his_audifonos", base.updatedAt, withSkuFields(audifonos), "Alta del producto.")],
    },
    {
      id: "prd_taza",
      ...base,
      ...taza,
      history: [entry("his_taza", base.createdAt, withSkuFields(taza), "Alta del producto.")],
    },
    {
      id: "prd_vasos",
      ...base,
      ...vasos,
      updatedAt: "2026-11-02T16:10:00-05:00",
      history: [
        entry("his_vasos_alta", base.createdAt, withSkuFields(vasos, true), "Alta del producto."),
        entry("his_vasos_stock", "2026-11-02T16:10:00-05:00", withSkuFields(vasos), "Quedó marcado como no disponible."),
      ],
    },
  ];
}
