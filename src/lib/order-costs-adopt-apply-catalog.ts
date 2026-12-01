import { lineNeedsCatalogCost, type CostGuide, type CostLine } from "@/lib/order-costs-types";
import { catalogCostDiffers } from "@/lib/order-costs-adopt-apply-differs";
import { readyCostGuide } from "@/lib/order-costs-adopt-apply-guide";

export function adoptCatalogCosts(order: { lines: CostLine[] }, guides: CostGuide[]) {
  let filled = false, replaced = false;
  const lines: CostLine[] = [];
  for (const line of order.lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    const missing = lineNeedsCatalogCost(line);
    const differs = catalogCostDiffers(line, guide);
    if (!missing && !differs) { lines.push(line); continue; }
    if (!readyCostGuide(guide)) return { lines: order.lines, mode: "igual" as const, error: `La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.` };
    if (missing) filled = true; if (differs) replaced = true;
    lines.push({ ...line, unitCost: guide.cost, unitShipping: guide.shipping, unitCommissions: guide.commissions });
  }
  const mode: "igual" | "anotar" | "reemplazar" = replaced ? "reemplazar" : filled ? "anotar" : "igual";
  return { lines, mode, error: null as string | null };
}
