/** Notas de estado y progreso para el comprador. */
import type { OrderStatus } from "@/lib/demo-data";
import { cancelledByCustomer } from "@/lib/order-flags";

export function customerProgressNote(status: OrderStatus, collected = false) {
  switch (status) {
    case "pendiente_confirmacion":
      return "No hay guía ni fecha. Pagas al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    case "confirmado":
    case "en_preparacion":
      return "Todavía no hay guía ni fecha. El despacho se prepara con la tienda. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "en_transporte":
      return "Sin guía ni una fecha exacta de llegada. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "entregado":
      return collected
        ? "La tienda anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió. Sin guía publicada aquí."
        : "El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió. Sin guía publicada aquí.";
    default:
      return "";
  }
}

export function customerStatusNote(status: OrderStatus, reason = "", byCustomer = false, collected = false) {
  const spoken = reason.trim().replace(/\s+/g, " ");
  const detail = spoken ? (/[.!?]$/.test(spoken) ? spoken : `${spoken}.`) : "";
  switch (status) {
    case "pendiente_confirmacion":
      return "Quedó pendiente de confirmación. La tienda revisará la dirección antes de despachar. No hay guía ni fecha de entrega. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda. Si ya no lo quieres, cancélalo al consultar el pedido.";
    case "confirmado":
      return "La tienda confirmó el pedido. Todavía no hay guía ni fecha de entrega. El despacho se prepara con la tienda. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "en_preparacion":
      return "La tienda está preparando el pedido. Todavía no hay guía ni fecha de entrega. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "en_transporte":
      return "La tienda anotó el despacho. Sin guía ni una fecha exacta de llegada. El total guardado no cambió. Pagas al recibir. Nadie cobra en la tienda.";
    case "entregado":
      return collected
        ? "La tienda marcó el pedido como entregado y anotó el cobro contra entrega. Nadie lo cobró en esta tienda. El total guardado no cambió. Sin guía publicada aquí."
        : "La tienda marcó el pedido como entregado. El cobro contra entrega todavía no está anotado. Nadie cobra en la tienda. El total guardado no cambió. Sin guía publicada aquí.";
    case "incidencia":
      return detail
        ? `La tienda marcó una incidencia: ${detail} El pedido no sigue su curso hasta que lo resuelva. Mientras dure, no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
        : "La tienda marcó una incidencia. El pedido no sigue su curso hasta que lo resuelva. Mientras dure, no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    case "cancelado":
      if (byCustomer) {
        return detail
          ? `Cancelaste este pedido: ${detail} No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
          : "Cancelaste este pedido. No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
      }
      return detail
        ? `La tienda canceló este pedido: ${detail} No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
        : "La tienda canceló este pedido. No se va a despachar. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    case "devuelto":
      return detail
        ? `La tienda registró la devolución de este pedido: ${detail} Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.`
        : "La tienda registró la devolución de este pedido. Ya no se paga al recibir. Nadie cobra en la tienda. El total guardado no cambió.";
    default:
      return "La tienda está revisando este pedido. No hay guía ni fecha de entrega. Nadie cobra en la tienda.";
  }
}

export function customerMessage(order: {
  number: string;
  customerName: string;
  status: OrderStatus;
  collected: boolean;
  customerReason?: string;
  history?: Array<{ summary: string }>;
}) {
  const first = order.customerName.trim().split(/\s+/)[0] ?? "";
  const hello = first.length >= 2 ? `Hola ${first}.` : "Hola.";
  return `${hello} Tu pedido ${order.number}: ${customerStatusNote(order.status, order.customerReason ?? "", cancelledByCustomer(order), order.collected)}`;
}