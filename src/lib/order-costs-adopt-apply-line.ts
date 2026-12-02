import { lineNeedsCatalogCost, type CostGuide, type CostLine } from "@/lib/order-costs-types";
import { catalogCostDiffers } from "@/lib/order-costs-adopt-apply-differs";
import { readyCostGuide } from "@/lib/order-costs-adopt-apply-guide";

/** Línea con las cifras de la ficha: si anotó o reemplazó, o el error si la ficha ya no sirve. */
export function adoptCatalogLine(line: CostLine, guide: CostGuide | undefined) {
  const missing = lineNeedsCatalogCost(line), differs = catalogCostDiffers(line, guide);
  if (!missing && !differs) return { line, filled: false, replaced: false, error: null };
  if (!readyCostGuide(guide)) return { line, filled: false, replaced: false, error: `La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.` };
  return { line: { ...line, unitCost: guide.cost, unitShipping: guide.shipping, unitCommissions: guide.commissions }, filled: missing, replaced: differs, error: null };
}
