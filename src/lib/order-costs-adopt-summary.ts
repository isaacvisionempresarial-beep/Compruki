import { skuCostScope, type CostLine, type CostOrder } from "@/lib/order-costs-types";
import { adoptActionNote } from "@/lib/order-costs-adopt-summary-action";
import { countedSummaryParts } from "@/lib/order-costs-adopt-summary-counted";
export { catalogCostMix } from "@/lib/order-costs-adopt-summary-mix";
export function catalogCostSummary(mode: "anotar" | "reemplazar", order?: CostOrder, nextLines?: CostLine[]) {
  const action = adoptActionNote(mode, order, nextLines);
  const kept = "El precio del pedido no cambió. El total guardado no cambió. No es dinero cobrado.";
  if (!order || !nextLines) return `${action} ${kept}`;
  const scope = skuCostScope(order.status);
  const parts = [action];
  if (scope === "fuera") parts.push("El pedido sigue fuera de la cuenta. El margen estimado y la utilidad no se movieron.");
  else if (scope === "cuentan") parts.push(...countedSummaryParts(order, { ...order, lines: nextLines, total: order.total }));
  return [...parts, kept].join(" ");
}
