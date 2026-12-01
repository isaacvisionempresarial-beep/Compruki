import type { OrderStatus } from "@/lib/demo-data";

export function resolveIncidenceError(order: { status: OrderStatus; customerReason?: string }) {
  if (order.status !== "incidencia" || order.customerReason?.trim()) return null;
  return "Anota el motivo de la incidencia antes de resolverla. Anotarlo no la resuelve.";
}

export function readyToResolve(order: { status: OrderStatus; customerReason?: string }) {
  return order.status === "incidencia" && !resolveIncidenceError(order);
}
