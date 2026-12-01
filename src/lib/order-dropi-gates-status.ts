/** Estados que exigen / permiten número Dropi. */
import type { OrderStatus } from "@/lib/demo-data";

export function normalizeProviderRef(raw: string) {
  return raw.trim().replace(/\s+/g, "");
}

const DROPI_QUEUE: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte"];
const DROPI_NOTE: OrderStatus[] = [...DROPI_QUEUE, "entregado", "incidencia", "devuelto"];
const CLOSED_DROPI_NUMBER: OrderStatus[] = ["en_transporte", "entregado", "devuelto"];

export function awaitsDropiNumber(order: { status: OrderStatus; providerRef?: string }) {
  return DROPI_QUEUE.includes(order.status) && !normalizeProviderRef(order.providerRef ?? "");
}

export function needsClosedDropiNumber(order: { status: OrderStatus; providerRef?: string }) {
  return CLOSED_DROPI_NUMBER.includes(order.status) && !normalizeProviderRef(order.providerRef ?? "");
}

export function needsIncidenceDropiNumber(order: { status: OrderStatus; providerRef?: string }) {
  return order.status === "incidencia" && !normalizeProviderRef(order.providerRef ?? "");
}

export function canNoteDropiNumber(order: { status: OrderStatus }) {
  return DROPI_NOTE.includes(order.status);
}
