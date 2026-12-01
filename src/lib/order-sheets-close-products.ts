import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { resultsByProduct, type CloseOrder, type OrderSpan } from "@/lib/order-close";
import type { CostGuide } from "@/lib/order-costs";
import { resultDriftNote, type PriceGuide } from "@/lib/order-drift";
import { outsideCostCopyNote, periodCostShiftNote, skuCostPreviewNote } from "@/lib/order-sku-cost";
import type { SizeGuide } from "@/lib/order-size";
import { storedSkuLines } from "@/lib/order-drift";

export function appendCloseProductSection<T extends CloseOrder>(
  lines: string[],
  orders: T[],
  span: OrderSpan,
  guides: SizeGuide[],
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
  rest: T[],
) {
  const products = resultsByProduct(orders, guides);
  lines.push("", "Por producto");
  if (products.length === 0) {
    lines.push(span === "todo" ? "No hay pedidos confirmados ni devueltos." : "En este período no hay pedidos confirmados ni devueltos.");
  } else {
    if (products.some((row) => resultDriftNote(orders, row.sku, priceGuides, costGuides))) {
      lines.push("Si la ficha de hoy no es el precio o el costo guardado, va bajo ese producto. El margen y la utilidad siguen con lo guardado.");
    }
    for (const row of products) {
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
      const drift = resultDriftNote(orders, row.sku, priceGuides, costGuides);
      const guide = costGuides.find((item) => item.sku === row.sku);
      const preview = guide ? skuCostPreviewNote(orders, row.sku, guide, span === "todo" ? "" : "este período", span === "todo" ? [] : rest) : "";
      lines.push(
        `${row.title} (${row.sku})`,
        sources ? `Pedidos: ${sources}.` : "Sin pedidos en la cuenta.",
        `Margen estimado: ${estimated}. No es dinero cobrado.`,
        `Utilidad realizada: ${realized}. No es el total guardado.`,
        `Devuelto: ${returned}.`,
        ...(drift ? [drift] : []),
        ...(preview ? [preview] : []),
        ...(guide ? [outsideCostCopyNote(storedSkuLines([...orders, ...rest], row.sku), guide)].filter(Boolean) : []),
        "",
      );
    }
  }
}

export function appendClosePeriodShift<T extends CloseOrder>(
  lines: string[],
  orders: T[],
  span: OrderSpan,
  costGuides: CostGuide[],
  rest: T[],
) {
  const periodShift = periodCostShiftNote(orders, costGuides, span === "todo" ? "" : "este período", span === "todo" ? [] : rest);
  if (periodShift) lines.push(periodShift);
}