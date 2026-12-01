import type { StoreOrder } from "@/lib/store-order";
import type { LinesFormLine } from "@/components/panel/order-panel-lines-form-line";

export function linesFormMoneyTouched(order: StoreOrder, lines: LinesFormLine[]) {
  return (
    lines.length !== order.lines.length ||
    lines.some((line) => {
      const previous = order.lines.find(
        (item) => item.sku === line.sku && (item.variant ?? "") === line.sourceVariant,
      );
      return previous !== undefined && String(previous.quantity) !== line.quantity.trim();
    })
  );
}
