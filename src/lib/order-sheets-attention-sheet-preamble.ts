import {
  attentionQueues,
  type AttentionOrder,
} from "@/lib/order-attention";
import type { CostGuide } from "@/lib/order-costs";
import type { PriceGuide } from "@/lib/order-drift";
import { attentionSheetHintLines } from "@/lib/order-sheets-attention-sheet-preamble-hints";

type AttentionQueueRow = ReturnType<typeof attentionQueues>[number]["rows"][number];

export function attentionSheetPreambleLines<T extends AttentionOrder>(
  queues: ReturnType<typeof attentionQueues<T>>,
  canManageOrderMoney: boolean,
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  const rows = (predicate: (row: AttentionQueueRow) => boolean) =>
    queues.some((queue) => queue.rows.some(predicate));

  return [
    "Por atender · un pedido, un siguiente paso",
    "Esta lista no se recorta por fecha. Copiarla no cobra, no envía el mensaje y no cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
    ...attentionSheetHintLines(rows, canManageOrderMoney, priceGuides, costGuides),
  ];
}
