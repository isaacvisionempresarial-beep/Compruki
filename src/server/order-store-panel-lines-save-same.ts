import type { LineEdit, StoreOrder } from "@/lib/store-order";

export function orderLinesUnchanged(current: StoreOrder["lines"], lines: StoreOrder["lines"]) {
  return (
    current.length === lines.length &&
    current.every(
      (line, index) =>
        line.sku === lines[index]?.sku &&
        (line.variant ?? "") === (lines[index]?.variant ?? "") &&
        (line.sizeKind ?? "") === (lines[index]?.sizeKind ?? "") &&
        line.quantity === lines[index]?.quantity,
    )
  );
}

export type { LineEdit };
