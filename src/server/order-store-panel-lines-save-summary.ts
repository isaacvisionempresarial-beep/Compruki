import { sizeChoiceLabel } from "@/lib/catalog";
import type { LineEdit, StoreOrder } from "@/lib/store-order";

export function lineMoneyTouched(lines: StoreOrder["lines"], drafts: LineEdit[]) {
  if (drafts.length !== lines.length) return true;
  return drafts.some((draft) => {
    const previous = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === draft.variant.trim());
    return previous !== undefined && previous.quantity !== draft.quantity;
  });
}

export function orderLinesSaveLead(
  current: StoreOrder,
  lines: StoreOrder["lines"],
  drafts: LineEdit[],
) {
  const removed = current.lines.length - lines.length;
  const changedQuantity = drafts.some((draft) => {
    const previous = current.lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === draft.variant.trim());
    return previous !== undefined && previous.quantity !== draft.quantity;
  });
  const sizeChanges = drafts.flatMap((draft) => {
    const next = (draft.nextVariant ?? draft.variant).trim();
    if (next === draft.variant.trim()) return [];
    const line = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === next);
    return line ? [line] : [];
  });
  if (removed > 0 && (changedQuantity || sizeChanges.length > 0)) return "Actualizó los productos del pedido.";
  if (removed > 0) return removed === 1 ? "Quitó un producto del pedido." : "Quitó productos del pedido.";
  if (changedQuantity) {
    return sizeChanges.length > 0 ? "Actualizó los productos del pedido." : "Actualizó las cantidades del pedido.";
  }
  if (sizeChanges.length === 1) {
    return `Cambió ${sizeChanges[0].sizeKind === "tamano" ? "el tamaño" : "la talla"} de ${sizeChanges[0].title}: quedó ${sizeChoiceLabel(sizeChanges[0].sizeKind, sizeChanges[0].variant ?? "")}.`;
  }
  return "Actualizó las tallas o tamaños del pedido.";
}
