import type { OrderPreparePack } from "@/server/agent-order-prepare-types";

const prepareCache = new Map<string, OrderPreparePack>();

export function rememberOrderPrepare(pack: OrderPreparePack) {
  prepareCache.set(pack.orderNumber.toUpperCase(), pack);
}

export function getOrderPreparePreview(orderNumber: string): OrderPreparePack | null {
  return prepareCache.get(orderNumber.trim().toUpperCase()) ?? null;
}

/** Solo tests. */
export function clearOrderPrepareCache() {
  prepareCache.clear();
}