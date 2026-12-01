import type { CostGuide } from "@/lib/order-costs";
import type { SkuCostOrder } from "@/lib/order-sku-cost-types";
import { countedCostShift } from "@/lib/order-sku-cost-notes-period-shift";
import { awayShiftParts, hereShiftParts } from "@/lib/order-sku-cost-notes-period-text";

export function periodCostShiftNote(orders: SkuCostOrder[], guides: CostGuide[], place = "", rest: SkuCostOrder[] = []) {
  const here = countedCostShift(orders, guides);
  const away = place ? countedCostShift(rest, guides) : null;
  if (!here && !away) return "";
  const parts = [...(here ? hereShiftParts(here, place ? ` de ${place}` : "") : []), ...(away && place ? awayShiftParts(away, place) : [])];
  return parts.join(" ");
}
