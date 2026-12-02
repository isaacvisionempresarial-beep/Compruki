/** Estados que exigen / permiten número Dropi. */
import type { OrderStatus } from "@/lib/demo-data";
export function normalizeProviderRef(raw: string) { return raw.trim().replace(/\s+/g, ""); }
const DROPI_QUEUE: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte"];
const DROPI_NOTE: OrderStatus[] = [...DROPI_QUEUE, "entregado", "incidencia", "devuelto"];
const CLOSED_DROPI_NUMBER: OrderStatus[] = ["en_transporte", "entregado", "devuelto"];
type DropiOrder = { status: OrderStatus; providerRef?: string };
const missingRef = (order: DropiOrder) => !normalizeProviderRef(order.providerRef ?? "");
export function awaitsDropiNumber(order: DropiOrder) { return DROPI_QUEUE.includes(order.status) && missingRef(order); }
export function needsClosedDropiNumber(order: DropiOrder) { return CLOSED_DROPI_NUMBER.includes(order.status) && missingRef(order); }
export function needsIncidenceDropiNumber(order: DropiOrder) { return order.status === "incidencia" && missingRef(order); }
export function canNoteDropiNumber(order: { status: OrderStatus }) { return DROPI_NOTE.includes(order.status); }
