import {
  accountHoldNote,
  attentionCostAside,
  costDrift,
  costDriftNote,
  lineName,
  orderCostCopyNote,
  orderPriceStayNote,
  samePhoneMatches,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { DashboardAttentionWaitingRow } from "@/components/panel/dashboard-attention-shared";

export function dashboardAttentionRowMeta(
  row: DashboardAttentionWaitingRow,
  storeOrders: StoreOrder[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
  canManageOrderMoney: boolean,
) {
  const order = row.order;
  const phoneCount = samePhoneMatches(order, storeOrders).length;
  const place = [order.city, order.department].filter(Boolean).join(" · ");
  const products = order.lines.map((line) => `${line.quantity} × ${lineName(line)}`).join(", ");
  const driftNote = orderPriceStayNote(order, priceGuides);
  const costNote = costDriftNote(costDrift(order, costGuides));
  const copyNote = orderCostCopyNote(order, costGuides);
  const costAside = attentionCostAside(row.note, order, costGuides, canManageOrderMoney);
  const hold = driftNote || costNote ? accountHoldNote(order.status) : "";
  const meta = [
    place,
    products,
    order.campaignEntry ? "Campaña" : "",
    phoneCount === 1 ? "mismo celular en otro" : phoneCount > 1 ? `mismo celular en ${phoneCount} más` : "",
    row.also.length > 0 ? `También: ${row.also.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return { order, meta, driftNote, costNote, copyNote, costAside, hold };
}
