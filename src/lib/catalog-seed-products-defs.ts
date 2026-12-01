import type { CatalogSeedDef } from "@/lib/catalog-seed-products-type";

export { taza, vasos } from "@/lib/catalog-seed-products-defs-more";

export const organizador: CatalogSeedDef = {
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

export const audifonos: CatalogSeedDef = {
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
