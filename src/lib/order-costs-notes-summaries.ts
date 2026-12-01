import type { OrderStatus } from "@/lib/demo-data";
import type { CostLine } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost } from "@/lib/order-costs-types";
import { collectedWithoutCost, needsCatalogCost } from "@/lib/order-costs-adopt";

export {
  collectionAmountSummary,
  collectionMarkSummary,
  shippingClearedSummary,
} from "@/lib/order-costs-notes-summaries-collection";

export function accountHoldNote(status: OrderStatus) {
  if (status === "pendiente_confirmacion") return "Sigue pendiente: no entra al margen ni a la utilidad.";
  if (status === "cancelado") return "Está cancelado: no entra al margen ni a la utilidad.";
  if (status === "incidencia") return "Está en incidencia: no suma como venta confirmada mientras dure.";
  if (status === "devuelto") return "Está devuelto: el total guardado no entra a la utilidad.";
  return "";
}

export function catalogCostQueueNote(order: {
  lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions" | "title">>;
}) {
  const titles = order.lines.filter(lineNeedsCatalogCost).map((line) => line.title);
  if (titles.length === 0) return "";
  if (titles.length === 1) return `Falta el costo de ${titles[0]}.`;
  return `Falta el costo de ${titles.slice(0, -1).join(", ")} y ${titles[titles.length - 1]}.`;
}

export function costQueueWarning(order: {
  status: OrderStatus;
  collected: boolean;
  lines: CostLine[];
}) {
  const base = catalogCostQueueNote(order);
  if (!base) return base;
  const kept = " El total guardado no cambia.";
  if (!collectedWithoutCost(order)) return `${base}${kept}`;
  return `${base} Ya está cobrado y no entra en la utilidad realizada.${kept}`;
}

export function storedUtilityCaveat(order: {
  status: OrderStatus;
  collected: boolean;
  lines: CostLine[];
  history?: Array<{ summary: string }>;
}) {
  if (!historyClaimedRealizedUtility(order.history)) return "";
  if (order.status === "entregado" && order.collected && !needsCatalogCost(order)) return "";
  if (collectedWithoutCost(order)) {
    return "Esas notas quedaron guardadas. Hoy no entra en la utilidad realizada: falta el costo del producto.";
  }
  if (order.status === "devuelto") {
    return "Esas notas quedaron guardadas. El pedido está devuelto y no entra en la utilidad realizada.";
  }
  return "";
}

function historyClaimedRealizedUtility(history: Array<{ summary: string }> = []) {
  return history.some(
    (event) =>
      event.summary.includes("cuenta como utilidad realizada") ||
      event.summary.includes("Reemplaza las comisiones estimadas en la utilidad realizada"),
  );
}
