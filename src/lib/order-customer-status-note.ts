import type { OrderStatus } from "@/lib/demo-data";
import { CUSTOMER_STATUS_DELIVERED, CUSTOMER_STATUS_FIXED } from "@/lib/order-customer-status-texts";
import { reasonTail } from "@/lib/order-customer-status-tail";
export function customerStatusNote(status: OrderStatus, reason = "", byCustomer = false, collected = false) {
  const tail = reasonTail(reason);
  switch (status) {
    case "pendiente_confirmacion": case "confirmado": case "en_preparacion": case "en_transporte": return CUSTOMER_STATUS_FIXED[status] ?? "";
    case "entregado": return CUSTOMER_STATUS_DELIVERED[collected ? "collected" : "open"];
    case "incidencia": return `La tienda marcó una incidencia${tail} El pedido no sigue su curso hasta que lo resuelva. Mientras dure, no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`;
    case "cancelado": return `${byCustomer ? "Cancelaste este pedido" : "La tienda canceló este pedido"}${tail} No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`;
    case "devuelto": return `La tienda registró la devolución de este pedido${tail} Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`;
    default: return "La tienda está revisando este pedido. No hay guía ni fecha de entrega. Nadie cobra en la tienda.";
  }
}
