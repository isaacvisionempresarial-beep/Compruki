import { formatDay } from "@/lib/format";
import { STATUS_LABEL, STATUS_SEQUENCE, type OrderStatus } from "@/lib/demo-data-constants";
import {
  estimatedMargin,
  relativeDay,
  saleTotal,
  type DemoOrder,
} from "@/lib/demo-data-order-model";

const CONFIRMED: OrderStatus[] = ["confirmado", "en_preparacion", "en_transporte", "entregado"];

function sumSales(orders: DemoOrder[]) {
  return orders.reduce((sum, order) => sum + saleTotal(order), 0);
}

export function summarize(orders: DemoOrder[]) {
  const active = orders.filter((order) => order.status !== "cancelado");
  const confirmed = active.filter((order) => CONFIRMED.includes(order.status));
  const delivered = active.filter((order) => order.status === "entregado");
  const collected = delivered.filter((order) => order.collected);

  return {
    registered: { count: active.length, amount: sumSales(active) },
    confirmed: { count: confirmed.length, amount: sumSales(confirmed) },
    delivered: { count: delivered.length, amount: sumSales(delivered) },
    collected: { count: collected.length, amount: sumSales(collected) },
    estimatedMargin: confirmed.reduce((sum, order) => sum + estimatedMargin(order), 0),
    realized: collected.reduce((sum, order) => sum + estimatedMargin(order), 0),
    attention: active.filter((order) => order.attention),
  };
}

export function countByStatus(orders: DemoOrder[]) {
  return STATUS_SEQUENCE.map((status) => ({
    status,
    label: STATUS_LABEL[status],
    count: orders.filter((order) => order.status === status).length,
  }));
}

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

export function orderWhen(order: DemoOrder) {
  return `${relativeDay(order.placedAt)} · ${formatDay(order.placedAt)}`;
}
