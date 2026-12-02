import type { CloseOrder } from "@/lib/order-close-types";

export function marginOf(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  let amount = 0, missing = 0;
  for (const order of orders) {
    const margin = marginFor(order);
    if (margin === null) missing += 1; else amount += margin;
  }
  return { amount, missing };
}
