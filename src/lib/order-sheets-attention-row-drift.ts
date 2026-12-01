import type { AttentionOrder } from "@/lib/order-attention";
import { accountHoldNote, type CostGuide } from "@/lib/order-costs";
import { costDrift, costDriftNote, orderPriceStayNote, type PriceGuide } from "@/lib/order-drift";

/** Avisos de ficha: precio o costo de hoy distinto al guardado, y por qué el pedido sigue fuera de la cuenta. */
export function appendAttentionRowDriftLines(lines: string[], order: AttentionOrder, priceGuides: PriceGuide[], costGuides: CostGuide[]) {
  const drift = orderPriceStayNote(order, priceGuides);
  if (drift) lines.push(drift);
  const costNote = costDriftNote(costDrift(order, costGuides));
  if (costNote) lines.push(costNote);
  if ((drift || costNote) && accountHoldNote(order.status)) lines.push(accountHoldNote(order.status));
}
