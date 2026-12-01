import { costShiftPhrase, type CostGuide } from "@/lib/order-costs";
import type { SkuCostOrder } from "@/lib/order-sku-cost-types";
import { countedCostShift } from "@/lib/order-sku-cost-notes-period-shift";

export function periodCostShiftNote(orders: SkuCostOrder[], guides: CostGuide[], place = "", rest: SkuCostOrder[] = []) {
  const here = countedCostShift(orders, guides);
  const away = place ? countedCostShift(rest, guides) : null;
  if (!here && !away) return "";
  const where = place ? ` de ${place}` : "";
  const held = "No suma pendientes, cancelados, en incidencia ni devueltos.";
  const parts: string[] = [];
  if (here) {
    parts.push(
      `Si copias el costo de hoy de cada ficha en los que ya cuentan${where}, el margen estimado ${costShiftPhrase(here.marginBefore, here.marginAfter)}. No es dinero cobrado. El total guardado no cambia. ${held}`,
    );
    if (here.touchedCollected) {
      parts.push(
        `La utilidad realizada ${costShiftPhrase(here.realizedBefore, here.realizedAfter)}. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  if (away && place) {
    parts.push(
      `Fuera de ${place}, el margen estimado ${costShiftPhrase(away.marginBefore, away.marginAfter)}. La ficha también copia esos pedidos. Esta vista no guarda el costo. ${held}`,
    );
    if (away.touchedCollected) {
      parts.push(
        `Fuera de ${place}, la utilidad realizada ${costShiftPhrase(away.realizedBefore, away.realizedAfter)}. No es un cobro nuevo. El total guardado no cambia.`,
      );
    }
  }
  return parts.join(" ");
}
