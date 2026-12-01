import type { CatalogProduct } from "@/lib/catalog";

export function catalogProductRowMeta(product: CatalogProduct): string {
  const sizeCount = product.variants.length;
  const sizeWord =
    product.sizeKind === "tamano"
      ? sizeCount === 1
        ? "tamaño"
        : "tamaños"
      : sizeCount === 1
        ? "talla"
        : "tallas";
  return [
    `SKU ${product.sku}`,
    product.category || "",
    sizeCount > 0 ? `${sizeCount} ${sizeWord}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}