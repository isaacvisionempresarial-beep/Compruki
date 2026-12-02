import { summarizeStoreOrders, validateLineEdits } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
export const FAJA_LINE = { sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 };
export const FAJA_SIZED_LINE = { ...FAJA_LINE, variant: "Negro L", sizeKind: "talla" as const };
export function sizedEdit() {
  const drafts = [{ sku: "SKU-1", variant: "Negro L", nextVariant: "Beige Xl", quantity: 2 }];
  return validateLineEdits(order({ status: "pendiente_confirmacion", lines: [FAJA_SIZED_LINE] }), drafts, () => ({ variants: ["Negro L", "Beige Xl"], sizeKind: "talla" }));
}
export function margenCase() {
  const collected = order({ status: "entregado", collected: true, number: "P-2002" });
  const returned = order({ status: "devuelto", number: "P-2003", returnFreight: 5_000, lines: [FAJA_LINE] });
  return { collected, summary: summarizeStoreOrders([collected, returned]) };
}
