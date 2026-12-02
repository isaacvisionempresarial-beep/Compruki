import type { OrderStatus } from "@/lib/demo-data";

export { dropiNumberHint } from "@/lib/order-dropi-gates-number-hint";

export function dropiCopyHint(order: { status: OrderStatus; department?: string }) {
  const missing = order.department?.trim() ? "" : "Falta el departamento. Este texto no lo lleva. ";
  const body = order.status === "incidencia" ? `${missing}El pedido está detenido. Dropi está en pausa: estos datos no lo resuelven ni lo crean ahí.`
    : order.status === "entregado" ? `${missing}Ya está entregado. Dropi está en pausa: estos datos no crean otro pedido ahí.`
    : order.status === "devuelto" ? `${missing}Ya está devuelto. Dropi está en pausa: estos datos no crean otro pedido ahí.`
    : `${missing}Nombre, celular, dirección y productos. Sin costos. Dropi está en pausa: pégalo ahí a mano; desde aquí no se crea el pedido.`;
  return `${body} El total guardado no cambia.`;
}
