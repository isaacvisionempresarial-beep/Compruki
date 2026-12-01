/** Texto copiable de Cierre. */
import { formatCop } from "@/lib/format";
import {
  closeSpanPhrase,
  listedNumbers,
  orderCountPhrase,
  type CloseBasis,
  type CloseOrder,
  type OrderSpan,
} from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";
import { appendCloseDriftLines } from "@/lib/order-sheets-close-drifts";
import { appendClosePeriodShift, appendCloseProductSection } from "@/lib/order-sheets-close-products";
import { appendCloseSummaryMetrics } from "@/lib/order-sheets-close-text-metrics";

export function closeSheetText<T extends CloseOrder>(
  orders: T[],
  span: OrderSpan,
  basis: CloseBasis = "creados",
  guides: SizeGuide[] = [],
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
  rest: T[] = [],
) {
  const lines = [
    `Cierre · ${closeSpanPhrase(span, basis)}`,
    "Copiar este texto no cobra ni cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (span !== "todo" && basis === "movidos") lines.push("El total guardado es el del pedido, no lo cobrado en ese día.");
  appendCloseDriftLines(lines, orders, priceGuides, costGuides);
  const summary = appendCloseSummaryMetrics(lines, orders);
  appendClosePeriodShift(lines, orders, span, costGuides, rest);
  if (summary.returnFreight > 0) {
    lines.push(`Flete de devolución: ${formatCop(summary.returnFreight)}.${listedNumbers(summary.returnFreightNumbers)} Resta de la utilidad.`);
  }
  if (summary.collectionCost > 0) {
    lines.push(`Recaudo real: ${formatCop(summary.collectionCost)}.${listedNumbers(summary.collectionCostNumbers)} No es el total guardado.`);
  }
  lines.push(
    `Devueltos: ${formatCop(summary.returned.amount)} · ${orderCountPhrase(summary.returned.count)}.${listedNumbers(summary.returned.numbers)} Total guardado. No entra a la utilidad.`,
  );
  appendCloseProductSection(lines, orders, span, guides, priceGuides, costGuides, rest);
  lines.push("Copiar no cobra. El total guardado no cambia.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
