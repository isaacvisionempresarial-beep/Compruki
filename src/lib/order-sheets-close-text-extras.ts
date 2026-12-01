import { formatCop } from "@/lib/format";
import { listedNumbers, orderCountPhrase } from "@/lib/order-close";
import type { appendCloseSummaryMetrics } from "@/lib/order-sheets-close-text-metrics";

export function appendCloseExtras(lines: string[], summary: ReturnType<typeof appendCloseSummaryMetrics>) {
  if (summary.returnFreight > 0) {
    lines.push(`Flete de devolución: ${formatCop(summary.returnFreight)}.${listedNumbers(summary.returnFreightNumbers)} Resta de la utilidad.`);
  }
  if (summary.collectionCost > 0) {
    lines.push(`Recaudo real: ${formatCop(summary.collectionCost)}.${listedNumbers(summary.collectionCostNumbers)} No es el total guardado.`);
  }
  lines.push(
    `Devueltos: ${formatCop(summary.returned.amount)} · ${orderCountPhrase(summary.returned.count)}.${listedNumbers(summary.returned.numbers)} Total guardado. No entra a la utilidad.`,
  );
}
