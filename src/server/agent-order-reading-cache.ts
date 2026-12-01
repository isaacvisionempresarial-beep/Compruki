import type { OrderReading } from "@/server/agent-order-reading-types";

const readingCache = new Map<string, OrderReading>();

export function rememberOrderReading(reading: OrderReading) {
  readingCache.set(reading.orderNumber.toUpperCase(), reading);
}

export function getOrderReadingPreview(orderNumber: string): OrderReading | null {
  return readingCache.get(orderNumber.trim().toUpperCase()) ?? null;
}

/** Solo tests. */
export function clearOrderReadingCache() {
  readingCache.clear();
}