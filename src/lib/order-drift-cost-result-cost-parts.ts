import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import { formatCop } from "@/lib/format";
import type { DriftLine } from "@/lib/order-drift-types";
import {
  driftingNumbers,
  orderPhrase,
  storedAmounts,
} from "@/lib/order-drift-cost-result-helpers";

type Entry = { number: string; line: DriftLine };

export function costDriftParts(
  entries: Entry[],
  lines: DriftLine[],
  sku: string,
  costGuides: CostGuide[],
) {
  const cost = costGuides.find((guide) => guide.sku === sku);
  if (!readyCostGuide(cost)) return [];
  const fields = [
    { label: "el costo", current: cost.cost, stored: storedAmounts(lines, (line) => line.unitCost, cost.cost) },
    { label: "el envío estimado", current: cost.shipping, stored: storedAmounts(lines, (line) => line.unitShipping, cost.shipping) },
    { label: "las comisiones estimadas", current: cost.commissions, stored: storedAmounts(lines, (line) => line.unitCommissions, cost.commissions) },
  ].filter((field) => field.stored.length > 0);
  if (fields.length === 0) return [];
  const today = fields.map((field) => `${field.label} en ${formatCop(field.current)}`).join(", ");
  const stored = fields
    .map((field) => `${field.label} en ${field.stored.length === 1 ? formatCop(field.stored[0]) : "cifras distintas"}`)
    .join(", ");
  const numbers = driftingNumbers(
    entries,
    (line) =>
      (typeof line.unitCost === "number" && line.unitCost !== cost.cost) ||
      (typeof line.unitShipping === "number" && line.unitShipping !== cost.shipping) ||
      (typeof line.unitCommissions === "number" && line.unitCommissions !== cost.commissions),
  );
  const who = `${orderPhrase(numbers)} ${numbers.length === 1 ? "guardó" : "guardaron"}`;
  return [
    `La ficha hoy tiene ${today}. ${who} ${stored}. El margen estimado y la utilidad siguen con lo guardado. Cambiar la ficha no los reescribe. No es dinero cobrado. El total guardado no cambia.`,
  ];
}
