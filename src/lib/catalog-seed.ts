import type { CatalogAsset, CatalogProduct, PriceHistoryEntry } from "@/lib/catalog-types";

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

  const organizador = {
    title: "Organizador de cocina",
    description: "Cajón con divisiones para utensilios. Medidas y material se confirman antes de publicar fotos.",
    sku: "ORG-COC-01",
    price: 89900,
    cost: 41000,
    shipping: 12000,
    commissions: 4500,
    published: true,
    available: true,
  };
  const audifonos = {
    title: "Audífonos inalámbricos",
    description: "Audífonos con estuche. La ficha pública solo usa datos revisados.",
    sku: "AUD-INAL-01",
    price: 129000,
    cost: 68000,
    shipping: 9000,
    commissions: 6400,
    published: true,
    available: true,
  };
  const taza = {
    title: "Taza térmica",
    description: "Borrador. Falta revisar la descripción antes de mostrarla en la tienda.",
    sku: "TAZ-TER-01",
    price: 45900,
    cost: 18000,
    shipping: 8000,
    commissions: 2300,
    published: false,
    available: true,
  };
  const vasos = {
    title: "Set de vasos",
    description: "Sigue en el catálogo, pero no se puede vender hasta reponer unidades.",
    sku: "VAS-SET-01",
    price: 54000,
    cost: 21000,
    shipping: 15000,
    commissions: 2700,
    published: true,
    available: false,
  };

  return [
    {
      id: "prd_organizador",
      ...base,
      ...organizador,
      history: [entry("his_organizador", base.updatedAt, { ...organizador, description: organizador.description, sku: organizador.sku, externalRef: "" }, "Alta del producto.")],
    },
    {
      id: "prd_audifonos",
      ...base,
      ...audifonos,
      history: [entry("his_audifonos", base.updatedAt, { ...audifonos, description: audifonos.description, sku: audifonos.sku, externalRef: "" }, "Alta del producto.")],
    },
    {
      id: "prd_taza",
      ...base,
      ...taza,
      history: [entry("his_taza", base.createdAt, { ...taza, description: taza.description, sku: taza.sku, externalRef: "" }, "Alta del producto.")],
    },
    {
      id: "prd_vasos",
      ...base,
      ...vasos,
      updatedAt: "2026-11-02T16:10:00-05:00",
      history: [
        entry("his_vasos_alta", base.createdAt, { ...vasos, available: true, description: vasos.description, sku: vasos.sku, externalRef: "" }, "Alta del producto."),
        entry("his_vasos_stock", "2026-11-02T16:10:00-05:00", { ...vasos, description: vasos.description, sku: vasos.sku, externalRef: "" }, "Quedó marcado como no disponible."),
      ],
    },
  ];
}