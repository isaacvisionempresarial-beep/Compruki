import { formatCop } from "@/lib/format";
import { recordedReturnFreight, type StoreOrder } from "@/lib/store-order";

export { moneyNoteDelivered } from "@/components/panel/order-panel-shared-money-note-delivered";

export function moneyNoteStatusLead(order: StoreOrder, margin: number | null): string | null {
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
  return null;
}
