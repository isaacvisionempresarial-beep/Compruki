import type { CatalogProduct, SizeKind } from "@/lib/catalog";
import { downloadProductMedia } from "@/server/product-media";
import { readProducts } from "@/server/catalog-store-io";

export async function listProducts() {
  return (await readProducts()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.title.localeCompare(b.title, "es"));
}

export async function getProductBySku(sku: string) {
  const normalized = sku.trim().toUpperCase();
  if (!normalized) return null;
  const products = await readProducts();
  return products.find((product) => product.sku === normalized) ?? null;
}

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

export async function listPublicProducts(): Promise<PublicProduct[]> {
  return (await listProducts())
    .filter((product) => product.published)
    .map(toPublicProduct)
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export type OrderableProduct = {
  sku: string;
  title: string;
  price: number;
  variants: string[];
  sizeKind: SizeKind | null;
};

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

export async function listSizeGuides() {
  return (await listProducts()).map((product) => ({
    sku: product.sku,
    variants: product.variants,
    sizeKind: product.sizeKind ?? null,
  }));
}

export async function listCostGuides() {
  return (await listProducts()).map((product) => ({
    sku: product.sku,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  }));
}

export async function listPriceGuides() {
  return (await listProducts()).map((product) => ({ sku: product.sku, price: product.price }));
}

export async function getPublicProduct(sku: string) {
  const product = (await readProducts()).find((item) => item.published && item.sku === sku.toUpperCase());
  return product ? toPublicProduct(product) : null;
}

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

export async function getCatalogProduct(sku: string) {
  return (await readProducts()).find((product) => product.sku === sku.toUpperCase()) ?? null;
}

export async function getCatalogProductById(id: string) {
  return (await readProducts()).find((product) => product.id === id) ?? null;
}

export async function loadProductImage(sku: string, publishedOnly: boolean, assetId?: string | null) {
  const product = (await readProducts()).find((item) => item.sku === sku.toUpperCase());
  if (!product) return null;
  if (publishedOnly && !product.published) return null;
  const images = product.assets.filter((asset) => asset.kind === "image");
  const asset = assetId ? images.find((item) => item.id === assetId) : images[0];
  if (!asset || asset.type === "video/mp4") return null;
  return downloadProductMedia(product.id, asset.id, asset.type);
}

export async function loadProductVideo(sku: string, publishedOnly: boolean) {
  const product = (await readProducts()).find((item) => item.sku === sku.toUpperCase());
  if (!product) return null;
  if (publishedOnly && !product.published) return null;
  const asset = product.assets.find((item) => item.kind === "video");
  if (!asset) return null;
  return downloadProductMedia(product.id, asset.id, "video/mp4");
}
