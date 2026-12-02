import { type CatalogProduct } from "@/lib/catalog";

export { readCatalogActionMedia } from "@/server/catalog-actions-shared-media";
export { commercialChanges } from "@/server/catalog-actions-shared-changes";

export function savedProductMessage(before: CatalogProduct | null, saved: CatalogProduct) {
  const priceSame = !!before && before.price === saved.price, publishedSame = !!before && before.published === saved.published;
  const kept = "El margen de la ficha no es dinero cobrado. Los pedidos ya anotados siguen con sus cifras.";
  if (priceSame && publishedSame) return `Producto guardado. El precio y la publicación no cambiaron. ${kept}`;
  if (!priceSame && !publishedSame) return `Producto guardado. Cambiaron el precio y la publicación de la ficha. ${kept}`;
  if (!priceSame) return `Producto guardado. Cambió el precio de la ficha. La publicación no cambió. ${kept}`;
  return `Producto guardado. Cambió la publicación de la ficha. El precio no cambió. ${kept}`;
}
