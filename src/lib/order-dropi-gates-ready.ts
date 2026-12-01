/** Listo / errores de preparación y despacho (Dropi en pausa). */
import type { OrderStatus } from "@/lib/demo-data";
import { normalizeProviderRef } from "@/lib/order-dropi-gates-status";

export { resolveIncidenceError, readyToResolve } from "@/lib/order-dropi-gates-resolve";
export { needsLateDropiNumber, prepareDropiError } from "@/lib/order-dropi-gates-prepare-late";

export function readyToPrepare(order: { status: OrderStatus; providerRef?: string }) {
  return order.status === "confirmado" && Boolean(normalizeProviderRef(order.providerRef ?? ""));
}

export function readyToDispatch(order: { status: OrderStatus }) { return order.status === "en_preparacion"; }

export function readyToDeliver(order: { status: OrderStatus }) { return order.status === "en_transporte"; }

export function readyToCollect(order: { status: OrderStatus; collected: boolean }) { return order.status === "entregado" && !order.collected; }

export function prepareQueueNote(order: { status: OrderStatus; providerRef?: string }) {
  return readyToPrepare(order) ? "Ya tiene el número de Dropi. Se puede pasar a preparación. Dropi está en pausa: eso no lo envía. El total guardado no cambia." : "";
}

export function dispatchQueueNote(order: { status: OrderStatus }) {
  return readyToDispatch(order) ? "Está en preparación. Anota el despacho a mano. Dropi está en pausa: sin guía automática. El total guardado no cambia." : "";
}
