import { type CatalogProduct, type ProductDraft } from "@/lib/catalog";

export function commercialChanges(current: CatalogProduct, draft: ProductDraft) {
  const checks: [boolean, string][] = [
    [draft.price !== current.price, "el precio"], [draft.cost !== current.cost, "el costo"], [draft.shipping !== current.shipping, "el envío"],
    [draft.commissions !== current.commissions, "las comisiones"], [draft.published !== current.published, "la publicación"], [draft.sku.trim().toUpperCase() !== current.sku, "el SKU"],
  ];
  return checks.filter(([changed]) => changed).map(([, label]) => label);
}
