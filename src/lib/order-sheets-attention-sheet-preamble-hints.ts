import { attentionQueues, type AttentionOrder } from "@/lib/order-attention";
import type { CostGuide } from "@/lib/order-costs";
import { costDrift, priceDrift, type PriceGuide } from "@/lib/order-drift";
import { attentionSheetCostHints } from "@/lib/order-sheets-attention-sheet-preamble-hints-cost";
export type AttentionQueueRow = ReturnType<typeof attentionQueues>[number]["rows"][number];
export function attentionSheetHintLines<T extends AttentionOrder>(rows: (predicate: (row: AttentionQueueRow) => boolean) => boolean, canManageOrderMoney: boolean, priceGuides: PriceGuide[], costGuides: CostGuide[]) {
  const lines: string[] = [];
  if (rows((row) => row.cta === "Marqué leído")) lines.push("Si el paso es leer el aviso del comprador, el texto va en ese pedido. Marcarlo no envía mensaje.");
  if (rows((row) => row.cta === "Marcar aviso")) lines.push("Si el paso es avisar, el mensaje va en ese pedido. Copiarlo no lo envía.");
  if (rows((row) => row.cta === "Anotar número" || row.cta === "Anotar despacho")) lines.push("Si el paso es anotar el número o el despacho, va el texto para Dropi, con celular y dirección. Copiarlo no crea el pedido.");
  if (rows((row) => priceDrift(row.order, priceGuides).length > 0)) lines.push("Si la ficha de hoy no es el precio guardado, van los dos montos en ese pedido. No hay botón para reescribir el precio. Copiarlos no reescribe el total.");
  if (rows((row) => costDrift(row.order, costGuides).length > 0)) lines.push("Si la ficha de hoy no es el costo guardado, van las dos cifras en ese pedido. Copiarlas no reescribe lo guardado ni el total.");
  return [...lines, ...attentionSheetCostHints(rows, canManageOrderMoney, costGuides)];
}
