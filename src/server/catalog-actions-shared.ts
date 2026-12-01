import {
  type CatalogProduct,
  type ProductDraft,
} from "@/lib/catalog";

export { readCatalogActionMedia } from "@/server/catalog-actions-shared-media";

export function savedProductMessage(before: CatalogProduct | null, saved: CatalogProduct) {
  const priceSame = !!before && before.price === saved.price;
  const publishedSame = !!before && before.published === saved.published;
  const kept = "El margen de la ficha no es dinero cobrado. Los pedidos ya anotados siguen con sus cifras.";
  if (priceSame && publishedSame) {
    return `Producto guardado. El precio y la publicación no cambiaron. ${kept}`;
  }
  if (!priceSame && !publishedSame) {
    return `Producto guardado. Cambiaron el precio y la publicación de la ficha. ${kept}`;
  }
  if (!priceSame) {
    return `Producto guardado. Cambió el precio de la ficha. La publicación no cambió. ${kept}`;
  }
  return `Producto guardado. Cambió la publicación de la ficha. El precio no cambió. ${kept}`;
}

export function commercialChanges(current: CatalogProduct, draft: ProductDraft) {
  const blocked: string[] = [];
  if (draft.price !== current.price) blocked.push("el precio");
  if (draft.cost !== current.cost) blocked.push("el costo");
  if (draft.shipping !== current.shipping) blocked.push("el envío");
  if (draft.commissions !== current.commissions) blocked.push("las comisiones");
  if (draft.published !== current.published) blocked.push("la publicación");
  if (draft.sku.trim().toUpperCase() !== current.sku) blocked.push("el SKU");
  return blocked;
}
