import type { CatalogProduct, SizeKind } from "@/lib/catalog";
import { listProducts } from "@/server/catalog-store-read-list";
import { readProducts } from "@/server/catalog-store-io";

export type PublicProduct = {
  id: string;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  category: string;
  price: number;
  available: boolean;
  hasImage: boolean;
  images: { id: string }[];
  hasVideo: boolean;
  variants: string[];
  sizeKind: SizeKind | null;
};

export type OrderableProduct = {
  sku: string;
  title: string;
  price: number;
  variants: string[];
  sizeKind: SizeKind | null;
};

/** Quita nombres de plataformas de proveedor del copy que ve el comprador. */
function scrubPublicCopy(value: string) {
  return value
    .replace(/\bNo viene de Dropi\.?/gi, "")
    .replace(/\bDropi no está conectado\.?/gi, "")
    .replace(/\b(?:texto para |número de |número ya anotado en )?Dropi\b/gi, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\(\s*\)/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\.\s*\./g, ".")
    .trim();
}

function toPublicProduct(product: CatalogProduct): PublicProduct {
  return {
    id: product.id,
    title: product.title,
    description: scrubPublicCopy(product.description),
    highlights: scrubPublicCopy(product.highlights),
    answers: scrubPublicCopy(product.answers),
    sku: product.sku,
    category: product.category.trim(),
    price: product.price,
    available: product.available,
    hasImage: product.assets.some((asset) => asset.kind === "image"),
    images: product.assets.filter((asset) => asset.kind === "image").map((asset) => ({ id: asset.id })),
    hasVideo: product.assets.some((asset) => asset.kind === "video"),
    variants: product.variants,
    sizeKind: product.sizeKind ?? null,
  };
}

export async function listPublicProducts(): Promise<PublicProduct[]> {
  return (await listProducts())
    .filter((product) => product.published)
    .map(toPublicProduct)
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export async function listOrderableProducts(): Promise<OrderableProduct[]> {
  return (await listProducts())
    .filter((product) => product.published && product.available)
    .map((product) => ({
      sku: product.sku,
      title: product.title,
      price: product.price,
      variants: product.variants,
      sizeKind: product.sizeKind ?? null,
    }))
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export async function getPublicProduct(sku: string) {
  const product = (await readProducts()).find((item) => item.published && item.sku === sku.toUpperCase());
  return product ? toPublicProduct(product) : null;
}