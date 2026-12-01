import type { OrderStatus } from "@/lib/demo-data";
import { lineNeedsCatalogCost, type CostLine } from "@/lib/order-costs-types";
import { collectedWithoutCost } from "@/lib/order-costs-adopt";

export { collectionAmountSummary, collectionMarkSummary, shippingClearedSummary } from "@/lib/order-costs-notes-summaries-collection";
export { storedUtilityCaveat } from "@/lib/order-costs-notes-summaries-utility";

export function accountHoldNote(status: OrderStatus) {
  if (status === "pendiente_confirmacion") return "Sigue pendiente: no entra al margen ni a la utilidad.";
  if (status === "cancelado") return "Está cancelado: no entra al margen ni a la utilidad.";
  if (status === "incidencia") return "Está en incidencia: no suma como venta confirmada mientras dure.";
  if (status === "devuelto") return "Está devuelto: el total guardado no entra a la utilidad.";
  return "";
}

export function catalogCostQueueNote(order: { lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions" | "title">> }) {
  const titles = order.lines.filter(lineNeedsCatalogCost).map((line) => line.title);
  if (titles.length <= 1) return titles.length ? `Falta el costo de ${titles[0]}.` : "";
  return `Falta el costo de ${titles.slice(0, -1).join(", ")} y ${titles[titles.length - 1]}.`;
}

export function costQueueWarning(order: { status: OrderStatus; collected: boolean; lines: CostLine[] }) {
  const base = catalogCostQueueNote(order);
  if (!base) return base;
  const kept = " El total guardado no cambia.";
  return `${base}${collectedWithoutCost(order) ? " Ya está cobrado y no entra en la utilidad realizada." : ""}${kept}`;
}
