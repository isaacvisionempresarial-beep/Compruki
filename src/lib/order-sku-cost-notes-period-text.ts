import { costShiftPhrase } from "@/lib/order-costs";
import type { countedCostShift } from "@/lib/order-sku-cost-notes-period-shift";
type Shift = NonNullable<ReturnType<typeof countedCostShift>>; const held = "No suma pendientes, cancelados, en incidencia ni devueltos."; const noCharge = "No es un cobro nuevo. El total guardado no cambia."; const realized = (shift: Shift, label: string) => shift.touchedCollected ? [`${label} ${costShiftPhrase(shift.realizedBefore, shift.realizedAfter)}. ${noCharge}`] : [];
export function hereShiftParts(here: Shift, where: string) {
  return [`Si copias el costo de hoy de cada ficha en los que ya cuentan${where}, el margen estimado ${costShiftPhrase(here.marginBefore, here.marginAfter)}. No es dinero cobrado. El total guardado no cambia. ${held}`, ...realized(here, "La utilidad realizada")];
}
export function awayShiftParts(away: Shift, place: string) {
  return [`Fuera de ${place}, el margen estimado ${costShiftPhrase(away.marginBefore, away.marginAfter)}. La ficha también copia esos pedidos. Esta vista no guarda el costo. ${held}`, ...realized(away, `Fuera de ${place}, la utilidad realizada`)];
}
