import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import type { DriftLine } from "@/lib/order-drift-types";
export { costDriftNote } from "@/lib/order-drift-cost-note";
type DriftField = { label: string; stored: number; current: number };
const diff = (label: string, stored: number | undefined, current: number): DriftField[] => (typeof stored === "number" && stored !== current ? [{ label, stored, current }] : []);
export function costDrift(order: { lines: DriftLine[] }, guides: CostGuide[]) {
  return order.lines.flatMap((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!readyCostGuide(guide)) return [];
    const fields = [...diff("el costo", line.unitCost, guide.cost), ...diff("el envío estimado", line.unitShipping, guide.shipping), ...diff("las comisiones estimadas", line.unitCommissions, guide.commissions)];
    return fields.length > 0 ? [{ sku: line.sku, title: line.title, fields }] : [];
  });
}
