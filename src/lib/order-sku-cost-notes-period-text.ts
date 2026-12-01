import { costShiftPhrase } from "@/lib/order-costs";
import type { countedCostShift } from "@/lib/order-sku-cost-notes-period-shift";

type Shift = NonNullable<ReturnType<typeof countedCostShift>>;
const held = "No suma pendientes, cancelados, en incidencia ni devueltos.";
const noCharge = "No es un cobro nuevo. El total guardado no cambia.";

export function hereShiftParts(here: Shift, where: string) {
  const parts = [
    `Si copias el costo de hoy de cada ficha en los que ya cuentan${where}, el margen estimado ${costShiftPhrase(here.marginBefore, here.marginAfter)}. No es dinero cobrado. El total guardado no cambia. ${held}`,
  ];
  if (here.touchedCollected) parts.push(`La utilidad realizada ${costShiftPhrase(here.realizedBefore, here.realizedAfter)}. ${noCharge}`);
  return parts;
}

export function awayShiftParts(away: Shift, place: string) {
  const parts = [
    `Fuera de ${place}, el margen estimado ${costShiftPhrase(away.marginBefore, away.marginAfter)}. La ficha también copia esos pedidos. Esta vista no guarda el costo. ${held}`,
  ];
  if (away.touchedCollected) parts.push(`Fuera de ${place}, la utilidad realizada ${costShiftPhrase(away.realizedBefore, away.realizedAfter)}. ${noCharge}`);
  return parts;
}
