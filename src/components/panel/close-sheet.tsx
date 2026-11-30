"use client";

import { useMemo } from "react";
import { CloseSheetCopySection } from "@/components/panel/close-sheet-copy-section";
import { CloseSheetProductsSection } from "@/components/panel/close-sheet-products-section";
import { CloseSheetTotalsSection } from "@/components/panel/close-sheet-totals-section";
import {
  closeSheetText,
  closeSpanPhrase,
  costDrift,
  periodCostShiftNote,
  priceDrift,
  resultsByProduct,
  summarizeStoreOrders,
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function CloseSheet({
  orders,
  rest = [],
  period,
  basis,
  guides = [],
  priceGuides = [],
  costGuides = [],
  fieldId,
}: {
  orders: StoreOrder[];
  rest?: StoreOrder[];
  period: OrderSpan;
  basis: CloseBasis;
  guides?: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  fieldId: string;
}) {
  const text = useMemo(
    () => closeSheetText(orders, period, basis, guides, priceGuides, costGuides, rest),
    [orders, period, basis, guides, priceGuides, costGuides, rest],
  );
  const summary = useMemo(() => summarizeStoreOrders(orders), [orders]);
  const products = useMemo(() => resultsByProduct(orders, guides), [orders, guides]);
  const periodShift = useMemo(
    () => periodCostShiftNote(orders, costGuides, period === "todo" ? "" : "este período", period === "todo" ? [] : rest),
    [orders, costGuides, period, rest],
  );
  const drifted = orders.some((order) => priceDrift(order, priceGuides).length > 0);
  const costDrifted = orders.some((order) => costDrift(order, costGuides).length > 0);

  return (
    <section className="mt-3" aria-labelledby={`${fieldId}-titulo`}>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Copia</p>
      <h3 id={`${fieldId}-titulo`} className="mt-0.5 text-sm font-semibold">
        Cierre · resumen para copiar
      </h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Resumen de {closeSpanPhrase(period, basis)}. Sirve para pegarlo en un chat o cuaderno a mano.{" "}
        <span className="font-semibold text-ink">No cobra</span>, no cambia pedidos y no crea nada en Dropi.
        {period !== "todo" && basis === "movidos"
          ? " El total guardado es el del pedido, no lo cobrado ese día."
          : ""}
      </p>
      {drifted ? (
        <p className="mt-2 text-sm leading-5 text-warning">
          Hay pedidos con otro precio en la ficha de hoy. El cierre sigue con el total guardado.
        </p>
      ) : null}
      {costDrifted ? (
        <p className="mt-2 text-sm leading-5 text-warning">
          Hay pedidos con otro costo en la ficha de hoy. El cierre sigue con el costo y el total guardados.
        </p>
      ) : null}
      {periodShift ? <p className="mt-2 text-sm leading-5 text-muted">{periodShift}</p> : null}

      <CloseSheetTotalsSection summary={summary} />
      <CloseSheetProductsSection
        period={period}
        products={products}
        orders={orders}
        priceGuides={priceGuides}
        costGuides={costGuides}
      />
      <CloseSheetCopySection fieldId={fieldId} text={text} />
    </section>
  );
}