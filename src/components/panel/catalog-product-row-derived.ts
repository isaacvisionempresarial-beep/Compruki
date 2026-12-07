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
  const stock = Math.max(0, Math.floor(Number(product.stock) || 0));
  const city = (product.warehouseCity ?? "").trim();
  const ship =
    (product.dropiShipGroupLabel ?? "").trim() || (product.dropiShipGroupId ?? "").trim();
  return [
    `SKU ${product.sku}`,
    product.category || "",
    sizeCount > 0 ? `${sizeCount} ${sizeWord}` : "",
    city ? `Bodega ${city}` : "",
    `Stock ${stock}`,
    ship ? `Envío ${ship}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}
