import type { CostGuide, CostLine } from "@/lib/order-costs-types";
import { readyCostGuide } from "@/lib/order-costs-adopt-apply-guide";
import { lineDiffersFromGuide, lineHasStoredCosts } from "@/lib/order-costs-adopt-apply-sku-checks";
export function adoptSkuCosts(order: { lines: CostLine[]; total: number }, sku: string, guide: CostGuide | undefined) {
  const needle = sku.trim().toUpperCase();
  const lines: CostLine[] = [];
  const same = (error: string | null = null) => ({ lines: order.lines, total: order.total, mode: "igual" as const, error });
  for (const line of order.lines) {
    if (line.sku !== needle) { lines.push(line); continue; }
    if (!readyCostGuide(guide)) { if (lineHasStoredCosts(line)) return same(`La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.`); lines.push(line); continue; }
    lines.push(lineDiffersFromGuide(line, guide) ? { ...line, unitCost: guide.cost, unitShipping: guide.shipping, unitCommissions: guide.commissions } : line);
  }
  return lines.some((line, index) => line !== order.lines[index]) ? { lines, total: order.total, mode: "reemplazar" as const, error: null as string | null } : same();
}
