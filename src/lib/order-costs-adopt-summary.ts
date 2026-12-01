import type { CostLine, CostOrder } from "@/lib/order-costs-types";
import { skuCostScope } from "@/lib/order-costs-types";
import { orderMargin, orderRealizedMargin } from "@/lib/order-costs-margin";
import { formatCop } from "@/lib/format";
import { catalogCostMix } from "@/lib/order-costs-adopt-summary-mix";

export { catalogCostMix } from "@/lib/order-costs-adopt-summary-mix";

function costShiftSaved(before: number | null, after: number) {
  if (before === null) return `no cerraba y queda en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}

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
    const after = orderMargin(next);
    parts.push(
      after === null
        ? "El pedido ya contaba. El margen estimado no cierra: otra línea sigue sin costo, envío o comisiones."
        : `El pedido ya contaba. El margen estimado ${costShiftSaved(orderMargin(order), after)}.`,
    );
    if (order.status === "entregado" && order.collected) {
      const profit = orderRealizedMargin(next);
      if (profit !== null) {
        parts.push(
          `La utilidad realizada ${costShiftSaved(orderRealizedMargin(order), profit)}, con el flete y el recaudo ya anotados. No es un cobro nuevo.`,
        );
      }
    }
  }
  parts.push(kept);
  return parts.join(" ");
}
