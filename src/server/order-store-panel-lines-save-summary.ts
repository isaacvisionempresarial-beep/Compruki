import { sizeChoiceLabel } from "@/lib/catalog";
import type { LineEdit, StoreOrder } from "@/lib/store-order";
import { quantityChanged } from "@/server/order-store-panel-lines-save-quantity";

export { lineMoneyTouched } from "@/server/order-store-panel-lines-save-quantity";

export function orderLinesSaveLead(current: StoreOrder, lines: StoreOrder["lines"], drafts: LineEdit[]) {
  const removed = current.lines.length - lines.length, changedQuantity = quantityChanged(current.lines, drafts);
  const sizeChanges = drafts.flatMap((draft) => {
    const next = (draft.nextVariant ?? draft.variant).trim();
    if (next === draft.variant.trim()) return [];
    const line = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === next);
    return line ? [line] : [];
  });
  if (removed > 0 && (changedQuantity || sizeChanges.length > 0)) return "Actualizó los productos del pedido.";
  if (removed > 0) return removed === 1 ? "Quitó un producto del pedido." : "Quitó productos del pedido.";
  if (changedQuantity) return sizeChanges.length > 0 ? "Actualizó los productos del pedido." : "Actualizó las cantidades del pedido.";
  const [only] = sizeChanges;
  if (sizeChanges.length === 1) return `Cambió ${only.sizeKind === "tamano" ? "el tamaño" : "la talla"} de ${only.title}: quedó ${sizeChoiceLabel(only.sizeKind, only.variant ?? "")}.`;
  return "Actualizó las tallas o tamaños del pedido.";
}
