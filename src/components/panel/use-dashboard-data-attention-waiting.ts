import {
  attentionCostAside,
  costDrift,
  costDriftNote,
  orderCostCopyNote,
  orderPriceStayNote,
  priceDrift,
  accountHoldNote,
  type CostGuide,
  type PriceGuide,
} from "@/lib/store-order";
import type { AttentionWaitingQueue } from "@/components/panel/use-dashboard-data-attention-waiting-types";

export function filterDashboardAttentionWaiting(
  attention: AttentionWaitingQueue[],
  query: string,
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
  canManageOrderMoney: boolean,
) {
  const rows = attention.flatMap((queue) => queue.rows.map((row) => ({ ...row, queueTitle: queue.title })));
  if (!query) return rows;
  return rows.filter((row) =>
    [
      row.queueTitle,
      row.note,
      row.cta,
      ...row.also,
      row.order.number,
      row.order.customerName,
      row.order.city,
      row.order.department ?? "",
      row.order.campaignEntry ? "campaña" : "",
      priceDrift(row.order, priceGuides).length > 0 ? "la ficha cambió" : "",
      orderPriceStayNote(row.order, priceGuides),
      costDriftNote(costDrift(row.order, costGuides)),
      orderCostCopyNote(row.order, costGuides),
      attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney),
      priceDrift(row.order, priceGuides).length > 0 || costDrift(row.order, costGuides).length > 0
        ? accountHoldNote(row.order.status)
        : "",
      ...row.order.lines.flatMap((line) => [line.title, line.sku, line.variant ?? ""]),
    ].some((value) => value.toLocaleLowerCase("es").includes(query)),
  );
}