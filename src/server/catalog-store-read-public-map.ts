import type { CatalogProduct } from "@/lib/catalog";
import { scrubPublicCopy } from "@/server/catalog-store-read-public-map-scrub";
import type { PublicProduct } from "@/server/catalog-store-read-public-map-types";

export type { PublicProduct, OrderableProduct } from "@/server/catalog-store-read-public-map-types";
export { scrubPublicCopy } from "@/server/catalog-store-read-public-map-scrub";

export function toPublicProduct(product: CatalogProduct): PublicProduct {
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
