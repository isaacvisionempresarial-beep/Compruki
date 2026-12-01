import { accountHoldNote, type CostGuide } from "@/lib/order-costs";
import { costDrift, costDriftNote, orderPriceStayNote, type PriceGuide } from "@/lib/order-drift";
import type { CloseOrder } from "@/lib/order-close";

export function appendCloseDriftLines<T extends CloseOrder>(
  lines: string[],
  orders: T[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  const holdSeen = new Set<string>();
  const driftLine = (order: T, note: string) => {
    const hold = accountHoldNote(order.status);
    const extra = hold && !holdSeen.has(order.number) ? ` ${hold}` : "";
    if (extra) holdSeen.add(order.number);
    return `${order.number}. ${note}${extra}`;
  };
  const drifted = orders.flatMap((order) => {
    const note = orderPriceStayNote(order, priceGuides);
    return note ? [driftLine(order, note)] : [];
  });
  if (drifted.length > 0) {
    lines.push(
      "En estos pedidos la ficha de hoy no es el precio guardado. No hay botón para reescribir ese precio. El cierre sigue con el total guardado. Cambiar la ficha no lo reescribe. No es dinero cobrado.",
      ...drifted,
    );
  }
  const costDrifted = orders.flatMap((order) => {
    const note = costDriftNote(costDrift(order, costGuides));
    return note ? [driftLine(order, note)] : [];
  });
  if (costDrifted.length > 0) {
    lines.push(
      "En estos pedidos la ficha de hoy no es el costo guardado. El cierre sigue con el costo guardado y el total guardado. Cambiar la ficha no los reescribe. No es dinero cobrado.",
      ...costDrifted,
    );
  }
}