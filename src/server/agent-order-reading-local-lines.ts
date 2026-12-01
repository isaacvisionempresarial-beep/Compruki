import type { StoreOrder } from "@/lib/store-order";

export function orderReadingLineSummary(order: StoreOrder) {
  return order.lines.map((line) => ({
    sku: line.sku,
    title: line.title,
    quantity: line.quantity,
    unitPrice: line.unitPrice,
    variant: line.variant ?? null,
    hasCost: typeof line.unitCost === "number",
  }));
}
