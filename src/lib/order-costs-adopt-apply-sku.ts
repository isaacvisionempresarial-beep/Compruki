import type { CostGuide, CostLine } from "@/lib/order-costs-types";
import { readyCostGuide } from "@/lib/order-costs-adopt-apply-guide";
import { lineDiffersFromGuide, lineHasStoredCosts } from "@/lib/order-costs-adopt-apply-sku-checks";

export function adoptSkuCosts(order: { lines: CostLine[]; total: number }, sku: string, guide: CostGuide | undefined) {
  const needle = sku.trim().toUpperCase();
  let replaced = false;
  const lines: CostLine[] = [];
  for (const line of order.lines) {
    if (line.sku !== needle) {
      lines.push(line);
      continue;
    }
    if (!readyCostGuide(guide)) {
      if (!lineHasStoredCosts(line)) {
        lines.push(line);
        continue;
      }
      return {
        lines: order.lines,
        total: order.total,
        mode: "igual" as const,
        error: `La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.`,
      };
    }
    if (!lineDiffersFromGuide(line, guide)) {
      lines.push(line);
      continue;
    }
    replaced = true;
    lines.push({
      ...line,
      unitCost: guide.cost,
      unitShipping: guide.shipping,
      unitCommissions: guide.commissions,
    });
  }
  if (!replaced) return { lines: order.lines, total: order.total, mode: "igual" as const, error: null as string | null };
  return { lines, total: order.total, mode: "reemplazar" as const, error: null as string | null };
}
