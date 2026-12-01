import type { CostOrder } from "@/lib/order-costs-types";
import { orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin";
import { costShiftSaved } from "@/lib/order-costs-adopt-summary-shift";

export function countedSummaryParts(order: CostOrder, next: CostOrder) {
  const parts: string[] = [];
  const after = orderMargin(next);
  parts.push(
    after === null ? "El pedido ya contaba. El margen estimado no cierra: otra línea sigue sin costo, envío o comisiones."
      : `El pedido ya contaba. El margen estimado ${costShiftSaved(orderMargin(order), after)}.`,
  );
  if (order.status === "entregado" && order.collected) {
    const profit = orderRealizedMargin(next);
    if (profit !== null) parts.push(`La utilidad realizada ${costShiftSaved(orderRealizedMargin(order), profit)}, con el flete y el recaudo ya anotados. No es un cobro nuevo.`);
  }
  return parts;
}
