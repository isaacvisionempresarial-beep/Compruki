import { attentionCostAside } from "@/lib/order-attention";
import type { CostGuide } from "@/lib/order-costs";
import type { AttentionQueueRow } from "@/lib/order-sheets-attention-sheet-preamble-hints";
export function attentionSheetCostHints(rows: (predicate: (row: AttentionQueueRow) => boolean) => boolean, canManageOrderMoney: boolean, costGuides: CostGuide[]) {
  const lines: string[] = [];
  if (rows((row) => row.cta === "Usar las cifras de hoy")) lines.push("Si el paso es usar las cifras de hoy, esta lista no las guarda. El precio y el total guardado no cambian.");
  if (rows((row) => row.cta === "Copiar costo y cifras")) lines.push("Si el paso es copiar costo y cifras, la misma copia anota lo que falta y reemplaza lo que ya no coincide. Esta lista no las guarda. El precio y el total guardado no cambian.");
  if (rows((row) => Boolean(attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney)))) {
    lines.push(canManageOrderMoney ? "Si el costo va en También, no es el siguiente paso. El botón del pedido lo copia. Esta lista no lo guarda. El precio y el total guardado no cambian." : "Si el costo va en También, no es el siguiente paso. Lo copia el propietario. Esta lista no lo guarda. El precio y el total guardado no cambian.");
  }
  return lines;
}
