import type { CatalogSeedDef } from "@/lib/catalog-seed-products-type";

export const taza: CatalogSeedDef = {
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

export const vasos: CatalogSeedDef = {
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
