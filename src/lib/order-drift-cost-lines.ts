import { readyCostGuide, type CostGuide } from "@/lib/order-costs";
import type { DriftLine } from "@/lib/order-drift-types";

export { costDriftNote } from "@/lib/order-drift-cost-note";

export function costDrift(order: { lines: DriftLine[] }, guides: CostGuide[]) {
  const drifts: Array<{ sku: string; title: string; fields: Array<{ label: string; stored: number; current: number }> }> = [];
  for (const line of order.lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!readyCostGuide(guide)) continue;
    const fields: Array<{ label: string; stored: number; current: number }> = [];
    if (typeof line.unitCost === "number" && line.unitCost !== guide.cost) {
      fields.push({ label: "el costo", stored: line.unitCost, current: guide.cost });
    }
    if (typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping) {
      fields.push({ label: "el envío estimado", stored: line.unitShipping, current: guide.shipping });
    }
    if (typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions) {
      fields.push({ label: "las comisiones estimadas", stored: line.unitCommissions, current: guide.commissions });
    }
    if (fields.length === 0) continue;
    drifts.push({ sku: line.sku, title: line.title, fields });
  }
  return drifts;
}
