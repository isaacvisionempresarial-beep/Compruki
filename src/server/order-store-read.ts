import { bogotaNow } from "@/lib/catalog";
import {
  normalizeOrderNumber,
  normalizePhone,
  storedSkuLines,
  type StoreOrder,
} from "@/lib/store-order";
import { countOrdersByStatusColumn } from "@/server/pg-persistence";
import { allocateOrderId, newHistoryEventId, readOrders, writeOrders } from "@/server/order-store-io";

export { allocateOrderId } from "@/server/order-store-io";

export async function listOrders() {
  return (await readOrders()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Conteos por estado vía columnas 028; si falta migración, cuenta en memoria. */
export async function countOrdersByStatus() {
  const fromColumns = await countOrdersByStatusColumn();
  if (fromColumns) return fromColumns;
  const map = new Map<string, number>();
  for (const order of await readOrders()) {
    map.set(order.status, (map.get(order.status) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([status, count]) => ({ status, count }))
    .sort((a, b) => a.status.localeCompare(b.status, "es"));
}

export async function countOrdersForSku(sku: string) {
  const needle = sku.trim().toUpperCase();
  if (!needle) return 0;
  return (await readOrders()).filter((order) => order.lines.some((line) => line.sku === needle)).length;
}

export async function storedLinesForSku(sku: string) {
  return storedSkuLines(await readOrders(), sku);
}

export async function skusWithOrders() {
  const skus = new Set<string>();
  for (const order of await readOrders()) {
    for (const line of order.lines) skus.add(line.sku);
  }
  return skus;
}

export async function getOrder(id: string) {
  return (await readOrders()).find((order) => order.id === id) ?? null;
}

/** Anota el historial del pedido. No toca el total, el estado ni el número de Dropi. */
export async function appendOrderHistory(id: string, summary: string, actorName: string) {
  const orders = await readOrders();
  const current = orders.find((order) => order.id === id);
  if (!current) return { error: "No encontré ese pedido.", order: null };
  const order: StoreOrder = {
    ...current,
    history: [
      {
        id: newHistoryEventId(),
        at: bogotaNow(),
        actorName,
        summary,
      },
      ...current.history,
    ],
  };
  await writeOrders(orders.map((item) => (item.id === id ? order : item)));
  return { error: null, order };
}

export async function findOrderForCustomer(number: string, phone: string) {
  const normalizedNumber = normalizeOrderNumber(number);
  const normalizedPhone = normalizePhone(phone);
  if (!/^P-\d{4,6}$/.test(normalizedNumber) || !/^3\d{9}$/.test(normalizedPhone)) return null;
  return (await readOrders()).find((order) => order.number === normalizedNumber && order.phone === normalizedPhone) ?? null;
}
