import type { CloseOrder } from "@/lib/order-close-types";

export { marginOf } from "@/lib/order-close-summarize-margin";

export function orderNumbers(orders: CloseOrder[]) {
  return orders.map((order) => order.number).sort((left, right) => right.localeCompare(left, "es"));
}

export function sumTotals(orders: CloseOrder[]) { return orders.reduce((sum, order) => sum + order.total, 0); }

export function marginGroups(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  const [counted, missing]: CloseOrder[][] = [[], []];
  for (const order of orders) (marginFor(order) === null ? missing : counted).push(order);
  return { counted: orderNumbers(counted), missing: orderNumbers(missing) };
}
