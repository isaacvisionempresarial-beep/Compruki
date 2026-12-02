import type { LineEdit, StoreOrder } from "@/lib/store-order";
export function sizeChangedLines(lines: StoreOrder["lines"], drafts: LineEdit[]) {
  return drafts.flatMap((draft) => {
    const next = (draft.nextVariant ?? draft.variant).trim();
    if (next === draft.variant.trim()) return [];
    const line = lines.find((item) => item.sku === draft.sku.trim() && (item.variant ?? "") === next);
    return line ? [line] : [];
  });
}
