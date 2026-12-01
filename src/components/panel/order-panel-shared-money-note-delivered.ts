import { formatCop } from "@/lib/format";
import { orderRealizedMargin, type StoreOrder } from "@/lib/store-order";

export function moneyNoteDelivered(order: StoreOrder, margin: number): string {
  const realized = orderRealizedMargin(order);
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