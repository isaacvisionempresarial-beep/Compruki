import { attentionQueues, type AttentionOrder } from "@/lib/order-attention";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";
import { attentionRowCopyText } from "@/lib/order-sheets-attention-row";
import { attentionSheetPreambleLines } from "@/lib/order-sheets-attention-sheet-preamble";

export function attentionSheetText<T extends AttentionOrder>(
  orders: T[],
  guides: SizeGuide[] = [],
  canManageOrderMoney = true,
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
) {
  const queues = attentionQueues(orders, guides, canManageOrderMoney, costGuides);
  const lines = attentionSheetPreambleLines(queues, canManageOrderMoney, priceGuides, costGuides);
  lines.push("");
  if (queues.length === 0) {
    lines.push("No hay pedidos esperando un dato o una herramienta.");
  } else {
    for (const queue of queues) {
      lines.push(`${queue.title} (${queue.rows.length})`);
      for (const row of queue.rows) {
        lines.push(attentionRowCopyText(queue.title, row, canManageOrderMoney, priceGuides, costGuides));
        lines.push("");
      }
    }
  }
  lines.push("Copiar no cobra. El total guardado no cambia. No envía el mensaje.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}