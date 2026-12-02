import type { CostLine, CostOrder } from "@/lib/order-costs-types";
import { catalogCostMix } from "@/lib/order-costs-adopt-summary-mix";
export function adoptActionNote(mode: "anotar" | "reemplazar", order?: CostOrder, nextLines?: CostLine[]) {
  const mix = order && nextLines ? catalogCostMix(order.lines, nextLines) : null;
  if (mix?.filled && mix.replaced) return "Anotó lo que faltaba y reemplazó lo que ya no coincidía con la ficha de hoy.";
  return mode === "reemplazar" ? "Reemplazó el costo guardado con las cifras de la ficha de hoy." : "Anotó el costo, el envío y las comisiones de la ficha.";
}
