import { formatCop } from "@/lib/format";
import type { ProductResult } from "@/lib/order-close-types";

export { returnedPhrase } from "@/lib/order-sheets-close-products-row-phrases-returned";

export function estimatedPhrase(row: ProductResult) {
  return row.confirmedUnits > 0
    ? `${formatCop(row.estimatedMargin)} · ${row.confirmedUnits === 1 ? "1 unidad confirmada" : `${row.confirmedUnits} unidades confirmadas`} · total guardado ${formatCop(row.confirmedAmount)}`
    : "sin unidades confirmadas";
}

export function realizedPhrase(row: ProductResult) {
  if (row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits) return "sin costo, no entra";
  return row.realizedUnits > 0
    ? `${formatCop(row.realizedMargin)} · ${row.realizedUnits === 1 ? "1 unidad entregada y cobrada" : `${row.realizedUnits} unidades entregadas y cobradas`}`
    : "todavía no entra";
}
