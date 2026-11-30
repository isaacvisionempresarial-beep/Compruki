/** Qué se puede editar según el estado del pedido. */
import type { OrderStatus } from "@/lib/demo-data";

const EDITABLE_DELIVERY: OrderStatus[] = [
  "pendiente_confirmacion",
  "confirmado",
  "en_preparacion",
  "incidencia",
];

const CLOSED_DEPARTMENT: OrderStatus[] = ["en_transporte", "entregado", "devuelto"];

export function canEditDelivery(order: { status: OrderStatus }) {
  return EDITABLE_DELIVERY.includes(order.status);
}

export function canEditLines(order: { status: OrderStatus }) {
  return order.status === "pendiente_confirmacion";
}

export function needsDepartment(order: { department?: string; status: OrderStatus }) {
  return !order.department?.trim() && canEditDelivery(order);
}

export function needsClosedDepartment(order: { status: OrderStatus; department?: string }) {
  return CLOSED_DEPARTMENT.includes(order.status) && !order.department?.trim();
}

export function missingDepartmentNote(order: { department?: string; status: OrderStatus }) {
  if (order.department?.trim()) return "";
  if (canEditDelivery(order)) {
    return "Falta el departamento. El texto para Dropi no lo lleva hasta que lo anotes. El total guardado no cambia.";
  }
  if (needsClosedDepartment(order)) {
    return "Falta el departamento. La entrega ya no se corrige. El texto para Dropi no lo lleva hasta que lo anotes. El total guardado no cambia.";
  }
  return "Este pedido no tiene departamento. El texto para Dropi no lo lleva. El total guardado no cambia.";
}
