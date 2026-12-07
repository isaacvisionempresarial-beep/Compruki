import { formatCop } from "@/lib/format";
import { productMargin, type CatalogProduct } from "@/lib/catalog";
import { BRAND_NOTES, type ProductFacts } from "@/server/agent-content-types";

export const getBrandGuidelines = () => [...BRAND_NOTES];

export function factsFromProduct(product: CatalogProduct): ProductFacts {
  return {
    sku: product.sku,
    title: product.title,
    category: product.category.trim(),
    price: product.price,
    priceLabel: formatCop(product.price),
    margin: productMargin(product),
    published: product.published,
    available: product.available,
    variants: product.variants,
    sizeKind: product.sizeKind ?? null,
    description: product.description,
    highlights: product.highlights,
    externalRef: product.externalRef.trim(),
    warehouseCity: (product.warehouseCity ?? "").trim(),
    stock: Math.max(0, Math.floor(Number(product.stock) || 0)),
    dropiShipGroupLabel:
      (product.dropiShipGroupLabel ?? "").trim() || (product.dropiShipGroupId ?? "").trim(),
    brandNotes: getBrandGuidelines(),
  };
}

export const firstNonEmptyLine = (text: string) =>
  text.split(/\r?\n/).map((line) => line.trim()).find(Boolean) ?? "";
