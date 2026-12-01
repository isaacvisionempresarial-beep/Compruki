import { skuCostScope, type CostLine, type CostOrder } from "@/lib/order-costs-types";
import { countedSummaryParts } from "@/lib/order-costs-adopt-summary-counted";
import { catalogCostMix } from "@/lib/order-costs-adopt-summary-mix";

export { catalogCostMix } from "@/lib/order-costs-adopt-summary-mix";

export function catalogCostSummary(mode: "anotar" | "reemplazar", order?: CostOrder, nextLines?: CostLine[]) {
  const mix = order && nextLines ? catalogCostMix(order.lines, nextLines) : null;
  const action =
    mix?.filled && mix.replaced
      ? "Anotó lo que faltaba y reemplazó lo que ya no coincidía con la ficha de hoy."
      : mode === "reemplazar"
        ? "Reemplazó el costo guardado con las cifras de la ficha de hoy."
        : "Anotó el costo, el envío y las comisiones de la ficha.";
  const kept = "El precio del pedido no cambió. El total guardado no cambió. No es dinero cobrado.";
  if (!order || !nextLines) return `${action} ${kept}`;
  const next = { ...order, lines: nextLines, total: order.total };
  const scope = skuCostScope(order.status);
  const parts = [action];
  if (scope === "fuera") {
    parts.push("El pedido sigue fuera de la cuenta. El margen estimado y la utilidad no se movieron.");
  } else if (scope === "cuentan") {
    parts.push(...countedSummaryParts(order, next));
  }
  parts.push(kept);
  return parts.join(" ");
}
