/** Listo / errores de preparación y despacho (Dropi en pausa). */
import type { OrderStatus } from "@/lib/demo-data";
import {
  awaitsDropiNumber,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  normalizeProviderRef,
} from "@/lib/order-dropi-gates-status";

export function prepareDropiError(order: { status: OrderStatus; providerRef?: string }) {
  if (order.status !== "confirmado" || normalizeProviderRef(order.providerRef ?? "")) return null;
  return "Anota el número de Dropi antes de pasarlo a preparación. Dropi está en pausa: anotarlo no lo envía.";
}

export function readyToPrepare(order: { status: OrderStatus; providerRef?: string }) {
  return order.status === "confirmado" && Boolean(normalizeProviderRef(order.providerRef ?? ""));
}

export function readyToDispatch(order: { status: OrderStatus }) {
  return order.status === "en_preparacion";
}

export function readyToDeliver(order: { status: OrderStatus }) {
  return order.status === "en_transporte";
}

export function readyToCollect(order: { status: OrderStatus; collected: boolean }) {
  return order.status === "entregado" && !order.collected;
}

export function prepareQueueNote(order: { status: OrderStatus; providerRef?: string }) {
  if (!readyToPrepare(order)) return "";
  return "Ya tiene el número de Dropi. Se puede pasar a preparación. Dropi está en pausa: eso no lo envía. El total guardado no cambia.";
}

export function dispatchQueueNote(order: { status: OrderStatus }) {
  if (!readyToDispatch(order)) return "";
  return "Está en preparación. Anota el despacho a mano. Dropi está en pausa: sin guía automática. El total guardado no cambia.";
}

export function resolveIncidenceError(order: { status: OrderStatus; customerReason?: string }) {
  if (order.status !== "incidencia" || order.customerReason?.trim()) return null;
  return "Anota el motivo de la incidencia antes de resolverla. Anotarlo no la resuelve.";
}

export function readyToResolve(order: { status: OrderStatus; customerReason?: string }) {
  return order.status === "incidencia" && !resolveIncidenceError(order);
}

export function needsLateDropiNumber(order: { status: OrderStatus; providerRef?: string }) {
  if (awaitsDropiNumber(order)) return false;
  return needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order);
}
