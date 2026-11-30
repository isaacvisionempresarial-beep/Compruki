/** Qué se puede editar según el estado del pedido. */
import type { OrderStatus } from "@/lib/demo-data";

const EDITABLE_DELIVERY: OrderStatus[] = [
  "pendiente_confirmacion",
  "confirmado",
  "en_preparacion",
  "incidencia",
];

export function canEditDelivery(order: { status: OrderStatus }) {
  return EDITABLE_DELIVERY.includes(order.status);
}

export function canEditLines(order: { status: OrderStatus }) {
  return order.status === "pendiente_confirmacion";
}
