import type { DemoOrder } from "@/lib/demo-data-order-model";

export function salesNote(order: DemoOrder) {
  if (order.status === "cancelado") {
    return "Está cancelado, así que no suma en las ventas del período.";
  }
  if (order.status === "incidencia") {
    return "Tiene una incidencia. Sigue registrado, pero no suma como venta confirmada hasta resolverla.";
  }
  if (order.status === "pendiente_confirmacion") {
    return "Sigue registrado. Entra a ventas confirmadas cuando lo confirmes.";
  }
  if (order.status === "entregado" && order.collected) {
    return "Entregado y marcado como cobrado. La utilidad realizada no es el margen estimado si el flete o el recaudo real son distintos. No es dinero cobrado en el sitio.";
  }
  if (order.status === "entregado") {
    return "Entregado, con recaudo pendiente. Suma como entrega, no como venta cobrada.";
  }
  return "Confirmado. Suma en ventas confirmadas. La utilidad realizada espera la entrega y el cobro.";
}
