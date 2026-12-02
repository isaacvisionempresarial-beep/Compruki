import type { CostGuide, CostLine } from "@/lib/order-costs-types";
import { readyCostGuide } from "@/lib/order-costs-adopt-apply-guide";

/** La ficha lista trae un costo, envío o comisión distinto al que ya guarda la línea. */
export function catalogCostDiffers(line: CostLine, guide: CostGuide | undefined) {
  if (!readyCostGuide(guide)) return false;
  const costDiffers = typeof line.unitCost === "number" && line.unitCost !== guide.cost;
  const shippingDiffers = typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping;
  const commissionsDiffer = typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions;
  return costDiffers || shippingDiffers || commissionsDiffer; }
