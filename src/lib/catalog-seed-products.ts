export type CatalogSeedDef = {
  title: string;
  description: string;
  sku: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  published: boolean;
  available: boolean;
};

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
