import type { OrderStatus } from "@/lib/demo-data";
import { lineNeedsCatalogCost, type CostLine } from "@/lib/order-costs-types";
import { collectedWithoutCost } from "@/lib/order-costs-adopt";

export function catalogCostQueueNote(order: { lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions" | "title">> }) {
  const titles = order.lines.filter(lineNeedsCatalogCost).map((line) => line.title);
  if (titles.length <= 1) return titles.length ? `Falta el costo de ${titles[0]}.` : "";
  return `Falta el costo de ${titles.slice(0, -1).join(", ")} y ${titles[titles.length - 1]}.`;
}

export function costQueueWarning(order: { status: OrderStatus; collected: boolean; lines: CostLine[] }) { const base = catalogCostQueueNote(order); if (!base) return base; const kept = " El total guardado no cambia."; return `${base}${collectedWithoutCost(order) ? " Ya está cobrado y no entra en la utilidad realizada." : ""}${kept}`; }
