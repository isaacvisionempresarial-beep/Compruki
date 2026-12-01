import type { StoreOrder } from "@/lib/store-order";

export function freightFormFlags(order: StoreOrder) {
  const showShipping = order.status === "entregado";
  const showCollection = order.status === "entregado" && order.collected;
  const showReturn = order.status === "devuelto";
  return { showShipping, showCollection, showReturn };
}