/** Texto copiable de Cierre. */
import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import {
  closeSpanPhrase,
  listedNumbers,
  orderCountPhrase,
  resultsByProduct,
  summarizeStoreOrders,
  type CloseBasis,
  type CloseOrder,
  type OrderSpan,
} from "@/lib/order-close";
import { accountHoldNote, type CostGuide } from "@/lib/order-costs";
import {
  costDrift,
  costDriftNote,
  orderPriceStayNote,
  resultDriftNote,
  storedSkuLines,
  type PriceGuide,
} from "@/lib/order-drift";
import { outsideCostCopyNote, periodCostShiftNote, skuCostPreviewNote } from "@/lib/order-sku-cost";
import type { SizeGuide } from "@/lib/order-size";

export function closeSheetText<T extends CloseOrder>(
  orders: T[],
  span: OrderSpan,
  basis: CloseBasis = "creados",
  guides: SizeGuide[] = [],
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
  rest: T[] = [],
) {
  const summary = summarizeStoreOrders(orders);
  const products = resultsByProduct(orders, guides);
  const lines = [
    `Cierre · ${closeSpanPhrase(span, basis)}`,
    "Copiar este texto no cobra ni cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (span !== "todo" && basis === "movidos") lines.push("El total guardado es el del pedido, no lo cobrado en ese día.");
  const holdSeen = new Set<string>();
  const driftLine = (order: T, note: string) => {
    const hold = accountHoldNote(order.status);
    const extra = hold && !holdSeen.has(order.number) ? ` ${hold}` : "";
    if (extra) holdSeen.add(order.number);
    return `${order.number}. ${note}${extra}`;
  };
  const drifted = orders.flatMap((order) => {
    const note = orderPriceStayNote(order, priceGuides);
    return note ? [driftLine(order, note)] : [];
  });
  if (drifted.length > 0) {
    lines.push(
      "En estos pedidos la ficha de hoy no es el precio guardado. No hay botón para reescribir ese precio. El cierre sigue con el total guardado. Cambiar la ficha no lo reescribe. No es dinero cobrado.",
      ...drifted,
    );
  }
  const costDrifted = orders.flatMap((order) => {
    const note = costDriftNote(costDrift(order, costGuides));
    return note ? [driftLine(order, note)] : [];
  });
  if (costDrifted.length > 0) {
    lines.push(
      "En estos pedidos la ficha de hoy no es el costo guardado. El cierre sigue con el costo guardado y el total guardado. Cambiar la ficha no los reescribe. No es dinero cobrado.",
      ...costDrifted,
    );
  }
  lines.push(
    "",
    `Registrados: ${formatCop(summary.registered.amount)} · ${orderCountPhrase(summary.registered.count)}.${listedNumbers(summary.registered.numbers)} Total guardado. Sin cancelados ni devueltos. No es dinero cobrado.`,
    `Confirmados: ${formatCop(summary.confirmed.amount)} · ${orderCountPhrase(summary.confirmed.count)}.${listedNumbers(summary.confirmed.numbers)} Total guardado. Ya confirmados. No es dinero cobrado.`,
    `Entregados: ${formatCop(summary.delivered.amount)} · ${orderCountPhrase(summary.delivered.count)}.${listedNumbers(summary.delivered.numbers)} Total guardado. Estado entregado. No es dinero cobrado.`,
    `Cobrados: ${formatCop(summary.collected.amount)} · ${orderCountPhrase(summary.collected.count)}.${listedNumbers(summary.collected.numbers)} Total guardado de los marcados como cobrados. No es un cobro de este sitio ni la utilidad.`,
    "",
    `Margen estimado: ${formatCop(summary.estimatedMargin.amount)}.${listedNumbers(summary.estimatedMargin.numbers)} Margen de confirmados. No es dinero cobrado ni el total guardado.`,
  );
  if (summary.estimatedMargin.missingNumbers.length > 0) {
    lines.push(`Sin costo, no entra al margen estimado:${listedNumbers(summary.estimatedMargin.missingNumbers)}`);
  }
  lines.push(
    `Utilidad realizada: ${formatCop(summary.realized.amount)}.${listedNumbers(summary.realized.numbers)} Utilidad de pedidos entregados y marcados como cobrados. No es un cobro de este sitio ni el total guardado.`,
  );
  if (summary.realized.missingNumbers.length > 0) {
    lines.push(`Cobrado sin costo, no entra a la utilidad:${listedNumbers(summary.realized.missingNumbers)}`);
  }
  const periodShift = periodCostShiftNote(orders, costGuides, span === "todo" ? "" : "este período", span === "todo" ? [] : rest);
  if (periodShift) lines.push(periodShift);
  if (summary.returnFreight > 0) {
    lines.push(`Flete de devolución: ${formatCop(summary.returnFreight)}.${listedNumbers(summary.returnFreightNumbers)} Resta de la utilidad.`);
  }
  if (summary.collectionCost > 0) {
    lines.push(`Recaudo real: ${formatCop(summary.collectionCost)}.${listedNumbers(summary.collectionCostNumbers)} No es el total guardado.`);
  }
  lines.push(
    `Devueltos: ${formatCop(summary.returned.amount)} · ${orderCountPhrase(summary.returned.count)}.${listedNumbers(summary.returned.numbers)} Total guardado. No entra a la utilidad.`,
    "",
    "Por producto",
  );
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
  lines.push("Copiar no cobra. El total guardado no cambia.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}