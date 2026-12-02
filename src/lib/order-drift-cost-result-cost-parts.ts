import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import { formatCop } from "@/lib/format";
import type { DriftLine } from "@/lib/order-drift-types";
import { orderPhrase } from "@/lib/order-drift-cost-result-helpers";
import { costDriftFields, costMovedNumbers } from "@/lib/order-drift-cost-result-cost-fields";

export function costDriftParts(entries: Array<{ number: string; line: DriftLine }>, lines: DriftLine[], sku: string, costGuides: CostGuide[]) {
  const cost = costGuides.find((guide) => guide.sku === sku); if (!readyCostGuide(cost)) return [];
  const fields = costDriftFields(cost, lines);
  if (fields.length === 0) return [];
  const today = fields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
  const stored = fields.map((field) => `${field.label} en ${field.stored.length === 1 ? formatCop(field.stored[0]) : "cifras distintas"}`).join(", ");
  const numbers = costMovedNumbers(entries, cost);
  return [`La ficha hoy tiene ${today}. ${orderPhrase(numbers)} ${numbers.length === 1 ? "guardó" : "guardaron"} ${stored}. El margen estimado y la utilidad siguen con lo guardado. Cambiar la ficha no los reescribe. No es dinero cobrado. El total guardado no cambia.`];
}
