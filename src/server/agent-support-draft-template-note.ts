import type { StoreOrder } from "@/lib/store-order";

export function supportCustomerNote(order: StoreOrder): string {
  const first = order.customerName.trim().split(/\s+/)[0] ?? "", hello = first.length >= 2 ? `Hola ${first}.` : "Hola.";
  return order.status === "incidencia" ? `${hello} Estamos revisando tu pedido ${order.number}. Te avisamos cuando quede resuelto. Nadie cobra en la tienda web.`
    : order.status === "devuelto" ? `${hello} Tu pedido ${order.number} quedó marcado como devolución. Si necesitas algo más, escríbenos.`
    : `${hello} Sobre tu pedido ${order.number}: estamos revisando el caso. El total guardado no cambia desde este mensaje.`;
}
