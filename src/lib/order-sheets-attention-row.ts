/** Texto de un solo pedido de la cola Por atender, para copiar a mano. */
import { attentionCostAside, type AttentionOrder } from "@/lib/order-attention";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import { appendAttentionRowCtaLines } from "@/lib/order-sheets-attention-row-cta";
import { appendAttentionRowDriftLines } from "@/lib/order-sheets-attention-row-drift";

export function attentionRowCopyText<T extends AttentionOrder>(queueTitle: string, row: { order: T; note: string; also: string[]; cta: string }, canManageOrderMoney = true, priceGuides: PriceGuide[] = [], costGuides: CostGuide[] = []): string {
  const place = [row.order.city, row.order.department].filter(Boolean).join(" · ");
  const lines = [queueTitle, `${row.order.number} · ${row.order.customerName}${place ? ` · ${place}` : ""}`, row.note];
  if (row.also.length > 0) lines.push(`También: ${row.also.join(", ")}.`);
  const costAside = attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney);
  if (costAside) lines.push(costAside);
  lines.push(`Siguiente paso: ${row.cta}.`);
  appendAttentionRowCtaLines(lines, row);
  appendAttentionRowDriftLines(lines, row.order, priceGuides, costGuides);
  return lines.join("\n").trim();
}
