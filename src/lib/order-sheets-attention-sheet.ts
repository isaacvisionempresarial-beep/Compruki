import { attentionQueues, type AttentionOrder } from "@/lib/order-attention";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";
import { attentionRowCopyText } from "@/lib/order-sheets-attention-row";
import { attentionSheetPreambleLines } from "@/lib/order-sheets-attention-sheet-preamble";
export function attentionSheetText<T extends AttentionOrder>(orders: T[], guides: SizeGuide[] = [], canManageOrderMoney = true, priceGuides: PriceGuide[] = [], costGuides: CostGuide[] = []) {
  const queues = attentionQueues(orders, guides, canManageOrderMoney, costGuides);
  const lines = attentionSheetPreambleLines(queues, canManageOrderMoney, priceGuides, costGuides);
  lines.push("", ...(queues.length === 0 ? ["No hay pedidos esperando un dato o una herramienta."] : []));
  for (const queue of queues) lines.push(`${queue.title} (${queue.rows.length})`, ...queue.rows.flatMap((row) => [attentionRowCopyText(queue.title, row, canManageOrderMoney, priceGuides, costGuides), ""]));
  lines.push("Copiar no cobra. El total guardado no cambia. No envía el mensaje.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
