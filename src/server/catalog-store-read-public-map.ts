import type { CatalogProduct } from "@/lib/catalog";
import { maxOrderQtyForStock } from "@/lib/catalog-stock";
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
    includes: product.includesEnabled ? scrubPublicCopy(product.includes ?? "") : "",
    usage: product.usageEnabled ? scrubPublicCopy(product.usage ?? "") : "",
    answers: scrubPublicCopy(product.answers),
    sku: product.sku,
    category: product.category.trim(),
    dropiShipGroupId: (product.dropiShipGroupId ?? "").trim(),
    dropiShipGroupLabel: (product.dropiShipGroupLabel ?? "").trim(),
    price: product.price,
    available: product.available,
    maxOrderQty: maxOrderQtyForStock(product.stock),
    hasImage: product.assets.some((asset) => asset.kind === "image"),
    images: product.assets.filter((asset) => asset.kind === "image").map((asset) => ({ id: asset.id })),
    hasVideo: product.assets.some((asset) => asset.kind === "video"),
    variants: product.variants,
    sizeKind: product.sizeKind ?? null,
  };
}
