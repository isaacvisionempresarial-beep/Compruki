import type { OrderStatus } from "@/lib/demo-data";
import type { CostLine } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost } from "@/lib/order-costs-types";
import { collectedWithoutCost, needsCatalogCost } from "@/lib/order-costs-adopt";
import { formatCop } from "@/lib/format";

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

export function collectionMarkSummary(order: { lines: CostLine[] }, collected: boolean) {
  if (collected) {
    return needsCatalogCost(order)
      ? "Marcó el recaudo contra entrega. Sin el costo del producto no entra en la utilidad realizada. El total guardado no cambió. No es dinero cobrado."
      : "Marcó el recaudo contra entrega. Entra en la utilidad realizada. El total guardado no cambió. No es dinero cobrado.";
  }
  return needsCatalogCost(order)
    ? "Quitó el recaudo contra entrega. El pedido sigue fuera de la utilidad realizada. El total guardado no cambió. No es dinero cobrado."
    : "Quitó el recaudo. Deja de contar como utilidad realizada. El total guardado no cambió. No es dinero cobrado.";
}

export function collectionAmountSummary(order: { lines: CostLine[] }, amount: number | null) {
  if (amount === null) {
    return needsCatalogCost(order)
      ? "Quitó el recaudo real. El pedido sigue fuera de la utilidad realizada. No es dinero cobrado."
      : "Quitó el recaudo real. La utilidad vuelve a usar las comisiones estimadas. No es dinero cobrado.";
  }
  return needsCatalogCost(order)
    ? `Anotó el recaudo real en ${formatCop(amount)}. Sin el costo del producto no entra en la utilidad realizada. No es dinero cobrado.`
    : `Anotó el recaudo real en ${formatCop(amount)}. Reemplaza las comisiones estimadas en la utilidad realizada. No es dinero cobrado.`;
}

export function shippingClearedSummary(order: { lines: CostLine[] }) {
  return needsCatalogCost(order)
    ? "Quitó el flete real. Sin el costo del producto no entra en la utilidad realizada. No es dinero cobrado."
    : "Quitó el flete real. La utilidad vuelve a usar el flete estimado. No es dinero cobrado.";
}