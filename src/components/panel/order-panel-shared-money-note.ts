import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import {
  moneyNoteDelivered,
  moneyNoteStatusLead,
} from "@/components/panel/order-panel-shared-money-note-status";

export function moneyNote(order: StoreOrder, margin: number | null) {
  const statusLead = moneyNoteStatusLead(order, margin);
  if (statusLead) return statusLead;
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
  return moneyNoteDelivered(order, margin);
}
