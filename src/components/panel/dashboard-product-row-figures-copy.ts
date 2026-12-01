import { formatCop } from "@/lib/format";
import type { ProductResult } from "@/lib/store-order";

export function confirmedDetail(row: ProductResult) {
  if (row.confirmedUnits <= 0) return "Sin unidades confirmadas en este período.";
  const units = row.confirmedUnits === 1 ? "1 unidad confirmada" : `${row.confirmedUnits} unidades confirmadas`;
  return `${units}. Total guardado ${formatCop(row.confirmedAmount)}.`;
}

export function realizedDetail(row: ProductResult, canManageOrderMoney: boolean) {
  if (row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits) {
    return canManageOrderMoney
      ? "Sin costo, no entra en la utilidad."
      : "Sin costo, no entra en la utilidad. Lo copia el propietario.";
  }
  if (row.realizedUnits > 0) {
    return row.realizedUnits === 1
      ? "1 unidad entregada y cobrada"
      : `${row.realizedUnits} unidades entregadas y cobradas`;
  }
  return "Todavía no entra en la utilidad.";
}

export function returnedDetail(row: ProductResult) {
  return row.returnFreight > 0
    ? `Total guardado. Flete de devolución ${formatCop(row.returnFreight)} que resta de la utilidad.`
    : "Total guardado. No entra a la utilidad.";
}
