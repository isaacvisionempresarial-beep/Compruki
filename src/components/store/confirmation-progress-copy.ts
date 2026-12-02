import type { CustomerOrder } from "@/lib/store-order";
export { deliveryFollowUp } from "@/components/store/confirmation-delivery-follow-up";
export function nextStepCopy(order: CustomerOrder) {
  if (order.status === "pendiente_confirmacion") return "Espera la confirmación de la tienda. Pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió. Mientras tanto puedes corregir la entrega o la talla si falta.";
  if (order.status === "confirmado" || order.status === "en_preparacion") return "La tienda prepara el envío. Pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió. Te escriben a este celular si hace falta algo.";
  if (order.status === "en_transporte") return "El pedido va en camino. Pagas al recibirlo. Nadie cobra en la tienda. El total guardado no cambió.";
  if (order.status === "entregado") return order.collected ? "Pedido entregado. La tienda anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió." : "Pedido entregado. El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió.";
  if (order.status === "incidencia") return "La tienda está resolviendo una incidencia. Mientras dure, no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
  if (order.status === "devuelto") return "El pedido fue marcado como devuelto. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
  if (order.status === "cancelado") return "Este pedido quedó cancelado. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
  return "Consulta el avance abajo.";
}
