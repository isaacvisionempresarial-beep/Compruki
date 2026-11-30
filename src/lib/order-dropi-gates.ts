/** Reglas de número Dropi / preparación (Dropi en pausa: anotación manual). */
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

export function canNoteDropiNumber(order: { status: OrderStatus }) {
  return DROPI_NOTE.includes(order.status);
}

export function dropiCopyHint(order: { status: OrderStatus; department?: string }) {
  const missing = order.department?.trim() ? "" : "Falta el departamento. Este texto no lo lleva. ";
  let body: string;
  switch (order.status) {
    case "incidencia":
      body = `${missing}El pedido está detenido. Dropi está en pausa: estos datos no lo resuelven ni lo crean ahí.`;
      break;
    case "entregado":
      body = `${missing}Ya está entregado. Dropi está en pausa: estos datos no crean otro pedido ahí.`;
      break;
    case "devuelto":
      body = `${missing}Ya está devuelto. Dropi está en pausa: estos datos no crean otro pedido ahí.`;
      break;
    default:
      body = `${missing}Nombre, celular, dirección y productos. Sin costos. Dropi está en pausa: pégalo ahí a mano; desde aquí no se crea el pedido.`;
  }
  return `${body} El total guardado no cambia.`;
}

export function dropiNumberHint(order: { status: OrderStatus; providerRef?: string }) {
  if (prepareDropiError(order)) {
    return "Sin este número el pedido no pasa a preparación. Dropi está en pausa: no es una guía y desde aquí no se envía.";
  }
  switch (order.status) {
    case "incidencia":
      return "El pedido está detenido. Dropi está en pausa: anotar el número no lo resuelve ni lo envía.";
    case "entregado":
      return "Ya está entregado. Dropi está en pausa: anotar el número no crea otro pedido ni lo envía.";
    case "devuelto":
      return "Ya está devuelto. Dropi está en pausa: anotar el número no crea otro pedido ni lo envía.";
    default:
      return "El que te muestra Dropi cuando lo creas tú. Dropi está en pausa: no es una guía y desde aquí no se envía.";
  }
}
