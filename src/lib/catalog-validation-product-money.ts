import type { ProductDraft } from "@/lib/catalog-types";

export function validateProductMoney(draft: ProductDraft) {
  if (!Number.isInteger(draft.price) || draft.price <= 0) return "Escribe un precio de venta mayor que cero, en pesos y sin centavos.";
  if (!Number.isInteger(draft.cost) || draft.cost < 0) return "Escribe el costo del producto en pesos.";
  if (!Number.isInteger(draft.shipping) || draft.shipping < 0) return "Escribe el envío estimado en pesos.";
  if (!Number.isInteger(draft.commissions) || draft.commissions < 0) return "Escribe las comisiones estimadas en pesos.";
  return null;
}
