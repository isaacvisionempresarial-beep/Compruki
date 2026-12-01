import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { ProductResult } from "@/lib/order-close-types";

export function closeProductSummaryLines(row: ProductResult) {
  const sources = row.sources.map((source) => `${source.number} ${STATUS_LABEL[source.status]}`).join(", ");
  const estimated =
    row.confirmedUnits > 0
      ? `${formatCop(row.estimatedMargin)} · ${row.confirmedUnits === 1 ? "1 unidad confirmada" : `${row.confirmedUnits} unidades confirmadas`} · total guardado ${formatCop(row.confirmedAmount)}`
      : "sin unidades confirmadas";
  const realized =
    row.realizedUnits > 0 && row.realizedMissingUnits === row.realizedUnits
      ? "sin costo, no entra"
      : row.realizedUnits > 0
        ? `${formatCop(row.realizedMargin)} · ${row.realizedUnits === 1 ? "1 unidad entregada y cobrada" : `${row.realizedUnits} unidades entregadas y cobradas`}`
        : "todavía no entra";
  const returned =
    row.returnFreight > 0
      ? `${formatCop(row.returnedAmount)} · total guardado · flete de devolución ${formatCop(row.returnFreight)} resta de la utilidad`
      : `${formatCop(row.returnedAmount)} · total guardado · no entra a la utilidad`;
  return {
    sources: sources ? `Pedidos: ${sources}.` : "Sin pedidos en la cuenta.",
    estimated: `Margen estimado: ${estimated}. No es dinero cobrado.`,
    realized: `Utilidad realizada: ${realized}. No es el total guardado.`,
    returned: `Devuelto: ${returned}.`,
  };
}
