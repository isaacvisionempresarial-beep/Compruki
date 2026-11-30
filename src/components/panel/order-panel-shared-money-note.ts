import { formatCop } from "@/lib/format";
import {
  orderRealizedMargin,
  recordedReturnFreight,
  type StoreOrder,
} from "@/lib/store-order";

export function moneyNote(order: StoreOrder, margin: number | null) {
  const realized = orderRealizedMargin(order);
  if (order.status === "incidencia") {
    const lead =
      margin === null
        ? "Incidencia. No suma como venta confirmada mientras dure."
        : `Margen estimado ${formatCop(margin)}. No suma como venta confirmada mientras dure la incidencia.`;
    return `${lead} El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "cancelado") {
    const lead =
      margin === null
        ? "Cancelado. No entra en las ventas."
        : `Margen estimado ${formatCop(margin)}. No entra en las ventas.`;
    return `${lead} El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "devuelto") {
    const base =
      margin === null
        ? "Devuelto. No suma como venta. Este pedido no tenía el costo guardado."
        : `Devuelto. El margen estimado ${formatCop(margin)} deja de contar como utilidad realizada.`;
    const freight = recordedReturnFreight(order);
    const kept = ` El total guardado sigue en ${formatCop(order.total)}.`;
    return freight > 0 ? `${base} El flete de la devolución, ${formatCop(freight)}, sí resta.${kept}` : `${base}${kept}`;
  }
  if (margin === null) {
    if (order.status === "entregado" && order.collected) {
      const notes: string[] = [];
      if (typeof order.actualShipping === "number") notes.push(`el flete real en ${formatCop(order.actualShipping)}`);
      if (typeof order.collectionCost === "number") notes.push(`el recaudo real en ${formatCop(order.collectionCost)}`);
      const joined = notes.join(" y ");
      const saved = notes.length
        ? ` ${joined.charAt(0).toUpperCase()}${joined.slice(1)} ${notes.length === 1 ? "quedó anotado" : "quedaron anotados"}.`
        : "";
      return `Ya está cobrado. Sin el costo del producto no entra en la utilidad realizada.${saved} El total guardado sigue en ${formatCop(order.total)}.`;
    }
    if (order.status === "entregado") {
      return `Entregado. Sin el costo del producto no entra en la utilidad realizada. El cobro sigue pendiente. El total guardado sigue en ${formatCop(order.total)}.`;
    }
    return `Este pedido se guardó sin costo, envío ni comisiones. El margen no entra en el estimado ni en la utilidad. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "entregado" && order.collected && realized !== null && realized !== margin) {
    const because: string[] = [];
    if (typeof order.actualShipping === "number") because.push(`el flete real en ${formatCop(order.actualShipping)}`);
    if (typeof order.collectionCost === "number") {
      because.push(`el recaudo real en ${formatCop(order.collectionCost)}, en lugar de las comisiones estimadas`);
    }
    const why = because.length ? ` Con ${because.join(" y ")},` : "";
    return `Margen estimado ${formatCop(margin)}.${why} la utilidad de este pedido es ${formatCop(realized)}. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "entregado" && order.collected) {
    return `Margen estimado ${formatCop(margin)}. Cuenta como utilidad realizada. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "entregado") {
    return `Margen estimado ${formatCop(margin)}. La entrega ya está anotada. La utilidad realizada espera el cobro. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  if (order.status === "pendiente_confirmacion") {
    return `Margen estimado ${formatCop(margin)}. Cuenta como estimado cuando el pedido esté confirmado y sin incidencia. No es utilidad realizada. El total guardado sigue en ${formatCop(order.total)}.`;
  }
  return `Margen estimado ${formatCop(margin)}. La utilidad realizada espera la entrega y el cobro. El total guardado sigue en ${formatCop(order.total)}.`;
}