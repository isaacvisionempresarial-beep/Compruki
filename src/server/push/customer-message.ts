import { STATUS_LABEL, type OrderStatus } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { orderCustomerPayable } from "@/lib/loyalty-math";

export type CustomerPushOrder = {
  id: string;
  number: string;
  viewToken: string;
  status: OrderStatus;
  total: number;
  pointsDiscountCop?: number;
  sameShipDiscountCop?: number;
};

const BODY: Record<OrderStatus, (total: string) => string> = {
  pendiente_confirmacion: () => "Recibimos tu pedido y lo estamos revisando.",
  confirmado: () => "Confirmamos tu pedido. Lo preparamos enseguida.",
  en_preparacion: () => "Estamos preparando tu pedido.",
  en_transporte: (total) => `Tu pedido va en camino. Pagas ${total} al recibirlo.`,
  entregado: () => "Tu pedido fue entregado. ¡Gracias por comprar en Compruki!",
  devuelto: () => "Tu pedido figura como devuelto. Mira el detalle.",
  incidencia: () => "Hay una novedad con tu pedido. Mira el detalle y te ayudamos.",
  cancelado: () => "Tu pedido fue cancelado. Mira el detalle.",
};

/** Texto y destino del aviso push al cliente cuando cambia el estado de su pedido. */
export function customerPushMessage(order: CustomerPushOrder) {
  const payable = orderCustomerPayable(order.total, order.pointsDiscountCop, order.sameShipDiscountCop);
  return {
    title: `Pedido ${order.number}: ${STATUS_LABEL[order.status] ?? order.status}`,
    body: (BODY[order.status] ?? (() => "Cambió el estado de tu pedido."))(formatCop(payable)),
    url: `/tienda/pedido/${order.id}?t=${order.viewToken}`,
    tag: `order-${order.id}`,
  };
}
