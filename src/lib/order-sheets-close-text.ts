/** Texto copiable de Cierre. */
import { closeSpanPhrase, type CloseBasis, type CloseOrder, type OrderSpan } from "@/lib/order-close";

import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";
import { appendCloseDriftLines } from "@/lib/order-sheets-close-drifts";
import { appendClosePeriodShift, appendCloseProductSection } from "@/lib/order-sheets-close-products";
import { appendCloseExtras } from "@/lib/order-sheets-close-text-extras";
import { appendCloseSummaryMetrics } from "@/lib/order-sheets-close-text-metrics";

export function closeSheetText<T extends CloseOrder>(
  orders: T[], span: OrderSpan, basis: CloseBasis = "creados", guides: SizeGuide[] = [],
  priceGuides: PriceGuide[] = [], costGuides: CostGuide[] = [], rest: T[] = [],
) {
  const lines = [
    `Cierre · ${closeSpanPhrase(span, basis)}`,
    "Copiar este texto no cobra ni cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (span !== "todo" && basis === "movidos") lines.push("El total guardado es el del pedido, no lo cobrado en ese día.");
  appendCloseDriftLines(lines, orders, priceGuides, costGuides);
  const summary = appendCloseSummaryMetrics(lines, orders);
  appendClosePeriodShift(lines, orders, span, costGuides, rest);
  appendCloseExtras(lines, summary);
  appendCloseProductSection(lines, orders, span, guides, priceGuides, costGuides, rest);
  lines.push("Copiar no cobra. El total guardado no cambia.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
