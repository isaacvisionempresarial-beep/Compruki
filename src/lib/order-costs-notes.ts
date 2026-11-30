import type { OrderStatus } from "@/lib/demo-data";
import type { CostGuide, CostLine, CostOrder } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost, skuCostScope } from "@/lib/order-costs-types";
import { collectedWithoutCost, needsCatalogCost, adoptCatalogCosts, catalogCostMix } from "@/lib/order-costs-adopt";
import { costShiftPhrase, orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin";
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

function historyClaimedRealizedUtility(history: Array<{ summary: string }> = []) {
  return history.some(
    (event) =>
      event.summary.includes("cuenta como utilidad realizada") ||
      event.summary.includes("Reemplaza las comisiones estimadas en la utilidad realizada"),
  );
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

export function orderCostCopyNote(order: CostOrder, guides: CostGuide[]) {
  const adopted = adoptCatalogCosts(order, guides);
  if (adopted.error || adopted.mode === "igual") return "";
  const mix = catalogCostMix(order.lines, adopted.lines);
  const mixed = mix.filled && mix.replaced;
  const verb = mixed ? "Si las copias" : adopted.mode === "anotar" ? "Si las anotas" : "Si las usas";
  const preface = mixed ? `${verb}, anotas lo que falta y reemplazas lo que ya no coincide. ${mix.detail}` : "";
  const scope = skuCostScope(order.status);
  if (scope === "fuera") {
    const hold = accountHoldNote(order.status);
    const body = mixed
      ? `Este pedido sigue fuera. ${hold} El margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`
      : `${verb}, este pedido sigue fuera. ${hold} El margen estimado y la utilidad no se mueven. El precio y el total guardado no cambian.`;
    return `${preface} ${body}`.replace(/ +/g, " ").trim();
  }
  if (scope !== "cuentan") return preface.trim();
  const next = { ...order, lines: adopted.lines };
  const after = orderMargin(next);
  const parts: string[] = [];
  if (preface) parts.push(preface);
  if (after !== null) {
    parts.push(
      mixed
        ? `El margen estimado de este pedido ${costShiftPhrase(orderMargin(order), after)}. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.`
        : `${verb}, el margen estimado de este pedido ${costShiftPhrase(orderMargin(order), after)}. Este pedido ya cuenta. No es dinero cobrado. El total guardado no cambia.`,
    );
  }
  if (order.status === "entregado" && order.collected) {
    const profit = orderRealizedMargin(next);
    if (profit !== null) {
      parts.push(
        `La utilidad realizada ${costShiftPhrase(orderRealizedMargin(order), profit)}, con el flete y el recaudo ya anotados. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  return parts.join(" ").replace(/ +/g, " ").trim();
}