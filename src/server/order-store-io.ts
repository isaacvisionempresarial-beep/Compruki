import { randomUUID } from "node:crypto";
import type { StoreOrder } from "@/lib/store-order";
import { loadOrders, saveOrders } from "@/server/pg-persistence";
import { normalizeLoadedOrder } from "@/server/order-store-io-normalize";

export function newHistoryEventId() {
  return `evt_${randomUUID().replaceAll("-", "")}`;
}

/** `ord_` + 32 hex; reintenta si choca con un id existente. */
export function allocateOrderId(existingIds: Iterable<string>) {
  const taken = existingIds instanceof Set ? existingIds : new Set(existingIds);
  for (let attempt = 0; attempt < 16; attempt += 1) {
    const id = `ord_${randomUUID().replaceAll("-", "")}`;
    if (!taken.has(id)) return id;
  }
  return `ord_${randomUUID().replaceAll("-", "")}${Date.now().toString(16)}`;
}

export function keptTotalNote(summary: string) {
  return `${summary} El total guardado no cambió. Nadie cobra en el sitio.`;
}

export async function readOrders() {
  const parsed = await loadOrders();
  return parsed.map(normalizeLoadedOrder);
}

export async function writeOrders(orders: StoreOrder[]) {
  await saveOrders(orders);
}
