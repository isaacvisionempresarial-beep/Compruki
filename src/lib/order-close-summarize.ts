import type { OrderStatus } from "@/lib/demo-data";
import {
  appliedCollectionCost,
  orderMargin,
  orderRealizedMargin,
  recordedReturnFreight,
} from "@/lib/order-costs";
import type { CloseOrder } from "@/lib/order-close-types";

const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

export function orderNumbers(orders: CloseOrder[]) {
  return orders.map((order) => order.number).sort((left, right) => right.localeCompare(left, "es"));
}

function sumTotals(orders: CloseOrder[]) {
  return orders.reduce((sum, order) => sum + order.total, 0);
}

function marginGroups(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  const counted: CloseOrder[] = [];
  const missing: CloseOrder[] = [];
  for (const order of orders) {
    if (marginFor(order) === null) missing.push(order);
    else counted.push(order);
  }
  return { counted: orderNumbers(counted), missing: orderNumbers(missing) };
}

function marginOf(orders: CloseOrder[], marginFor: (order: CloseOrder) => number | null) {
  let amount = 0;
  let missing = 0;
  for (const order of orders) {
    const margin = marginFor(order);
    if (margin === null) missing += 1;
    else amount += margin;
  }
  return { amount, missing };
}

export function summarizeStoreOrders(orders: CloseOrder[]) {
  const active = orders.filter((order) => order.status !== "cancelado" && order.status !== "devuelto");
  const confirmed = active.filter((order) => CONFIRMED.includes(order.status));
  const delivered = active.filter((order) => order.status === "entregado");
  const collected = delivered.filter((order) => order.collected);
  const returned = orders.filter((order) => order.status === "devuelto");
  const returnFreight = returned.reduce((sum, order) => sum + recordedReturnFreight(order), 0);
  const realized = marginOf(collected, orderRealizedMargin);
  const collectionCost = collected.reduce((sum, order) => sum + appliedCollectionCost(order), 0);
  const estimatedGroups = marginGroups(confirmed, orderMargin);
  const realizedGroups = marginGroups(collected, orderRealizedMargin);

  return {
    registered: { count: active.length, amount: sumTotals(active), numbers: orderNumbers(active) },
    confirmed: { count: confirmed.length, amount: sumTotals(confirmed), numbers: orderNumbers(confirmed) },
    delivered: { count: delivered.length, amount: sumTotals(delivered), numbers: orderNumbers(delivered) },
    collected: { count: collected.length, amount: sumTotals(collected), numbers: orderNumbers(collected) },
    returned: { count: returned.length, amount: sumTotals(returned), numbers: orderNumbers(returned) },
    estimatedMargin: {
      ...marginOf(confirmed, orderMargin),
      numbers: estimatedGroups.counted,
      missingNumbers: estimatedGroups.missing,
    },
    realized: {
      amount: realized.amount - returnFreight,
      missing: realized.missing,
      numbers: realizedGroups.counted,
      missingNumbers: realizedGroups.missing,
    },
    returnFreight,
    returnFreightNumbers: orderNumbers(returned.filter((order) => recordedReturnFreight(order) > 0)),
    collectionCost,
    collectionCostNumbers: orderNumbers(collected.filter((order) => appliedCollectionCost(order) > 0)),
  };
}

export function orderCountPhrase(count: number) {
  return count === 1 ? "1 pedido" : `${count} pedidos`;
}

export function listedNumbers(numbers: string[]) {
  return numbers.length > 0 ? ` ${numbers.join(", ")}.` : "";
}