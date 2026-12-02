import { formatCop } from "@/lib/format";
import { listedNumbers, summarizeStoreOrders, type CloseOrder } from "@/lib/order-close";
import { closeSummaryMetricLines } from "@/lib/order-sheets-close-text-metrics-lines";
export function appendCloseSummaryMetrics(lines: string[], orders: CloseOrder[]) {
  const summary = summarizeStoreOrders(orders);
  lines.push(...closeSummaryMetricLines(summary));
  if (summary.estimatedMargin.missingNumbers.length > 0) lines.push(`Sin costo, no entra al margen estimado:${listedNumbers(summary.estimatedMargin.missingNumbers)}`);
  lines.push(`Utilidad realizada: ${formatCop(summary.realized.amount)}.${listedNumbers(summary.realized.numbers)} Utilidad de pedidos entregados y marcados como cobrados. No es un cobro de este sitio ni el total guardado.`);
  if (summary.realized.missingNumbers.length > 0) lines.push(`Cobrado sin costo, no entra a la utilidad:${listedNumbers(summary.realized.missingNumbers)}`);
  return summary;
}
