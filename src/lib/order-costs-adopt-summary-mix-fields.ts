import type { CostLine } from "@/lib/order-costs-types";

/** Campos de costo que faltan o cambian entre la línea guardada y la de hoy. */
export function costFieldDiff(was: CostLine, now: CostLine) {
  const missing: Array<{ label: string; amount: number }> = [];
  const changed: Array<{ label: string; stored: number; current: number }> = [];
  const fields: Array<[string, number | undefined, number | undefined]> = [
    ["el costo", was.unitCost, now.unitCost],
    ["el envío estimado", was.unitShipping, now.unitShipping],
    ["las comisiones estimadas", was.unitCommissions, now.unitCommissions],
  ];
  for (const [label, previous, next] of fields) {
    if (typeof next !== "number") continue;
    if (typeof previous !== "number") missing.push({ label, amount: next });
    else if (previous !== next) changed.push({ label, stored: previous, current: next });
  }
  return { missing, changed };
}
