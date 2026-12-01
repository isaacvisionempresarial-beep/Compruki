import type { LineEdit, StoreOrder } from "@/lib/store-order";

export const quantityChanged = (lines: StoreOrder["lines"], drafts: LineEdit[]) => drafts.some((draft) => {
  const previous = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === draft.variant.trim());
  return previous !== undefined && previous.quantity !== draft.quantity;
});

export function lineMoneyTouched(lines: StoreOrder["lines"], drafts: LineEdit[]) { return drafts.length !== lines.length || quantityChanged(lines, drafts); }
