import type { OrderStatus } from "@/lib/demo-data";
import { prepareDropiError } from "@/lib/order-dropi-gates-ready";

export function dropiCopyHint(order: { status: OrderStatus; department?: string }) {
  const missing = order.department?.trim() ? "" : "Falta el departamento. Este texto no lo lleva. ";
  const body = order.status === "incidencia" ? `${missing}El pedido está detenido. Dropi está en pausa: estos datos no lo resuelven ni lo crean ahí.`
    : order.status === "entregado" ? `${missing}Ya está entregado. Dropi está en pausa: estos datos no crean otro pedido ahí.`
    : order.status === "devuelto" ? `${missing}Ya está devuelto. Dropi está en pausa: estos datos no crean otro pedido ahí.`
    : `${missing}Nombre, celular, dirección y productos. Sin costos. Dropi está en pausa: pégalo ahí a mano; desde aquí no se crea el pedido.`;
  return `${body} El total guardado no cambia.`;
}

export function dropiNumberHint(order: { status: OrderStatus; providerRef?: string }) {
  if (prepareDropiError(order)) return "Sin este número el pedido no pasa a preparación. Dropi está en pausa: no es una guía y desde aquí no se envía.";
  switch (order.status) {
    case "incidencia": return "El pedido está detenido. Dropi está en pausa: anotar el número no lo resuelve ni lo envía.";
    case "entregado": return "Ya está entregado. Dropi está en pausa: anotar el número no crea otro pedido ni lo envía.";
    case "devuelto": return "Ya está devuelto. Dropi está en pausa: anotar el número no crea otro pedido ni lo envía.";
    default: return "El que te muestra Dropi cuando lo creas tú. Dropi está en pausa: no es una guía y desde aquí no se envía.";
  }
}
