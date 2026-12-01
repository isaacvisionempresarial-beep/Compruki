import type { OrderStatus } from "@/lib/demo-data";
import { awaitsDropiNumber, needsClosedDropiNumber, needsIncidenceDropiNumber, normalizeProviderRef } from "@/lib/order-dropi-gates-status";

export function prepareDropiError(order: { status: OrderStatus; providerRef?: string }) {
  if (order.status !== "confirmado" || normalizeProviderRef(order.providerRef ?? "")) return null;
  return "Anota el número de Dropi antes de pasarlo a preparación. Dropi está en pausa: anotarlo no lo envía.";
}

export function needsLateDropiNumber(order: { status: OrderStatus; providerRef?: string }) {
  return !awaitsDropiNumber(order) && (needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order));
}
