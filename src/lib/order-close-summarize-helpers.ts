import type { CloseOrder } from "@/lib/order-close-types";

export function orderNumbers(orders: CloseOrder[]) {
  return orders.map((order) => order.number).sort((left, right) => right.localeCompare(left, "es"));
}

export function sumTotals(orders: CloseOrder[]) {
  return orders.reduce((sum, order) => sum + order.total, 0);
}

export function marginGroups(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  const counted: CloseOrder[] = [];
  const missing: CloseOrder[] = [];
  for (const order of orders) {
    if (marginFor(order) === null) missing.push(order);
    else counted.push(order);
  }
  return { counted: orderNumbers(counted), missing: orderNumbers(missing) };
}

export function marginOf(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  let amount = 0;
  let missing = 0;
  for (const order of orders) {
    const margin = marginFor(order);
    if (margin === null) missing += 1;
    else amount += margin;
  }
  return { amount, missing };
}
