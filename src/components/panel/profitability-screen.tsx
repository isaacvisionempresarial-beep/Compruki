"use client";

import { useMemo, useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { type Period } from "@/lib/demo-data";
import {
  closePhrase,
  ordersInSpan,
  pendingSizeHolds,
  periodCostShiftNote,
  resultDriftNote,
  resultsByProduct,
  widerPeriodWithResults,
  type CloseBasis,
  type StoreOrder,
} from "@/lib/store-order";
import { ProfitabilityAnalystPanel } from "@/components/panel/profitability-analyst-panel";
import { ProfitabilityFilters } from "@/components/panel/profitability-filters";
import { ProfitabilityResultsPanel } from "@/components/panel/profitability-results-panel";
import { outsideCopyNote, periodCostPreview } from "@/components/panel/profitability-screen-shared";
import { usePanelQuery } from "@/components/panel/panel-shell";
import type { AnalystReading } from "@/server/agent-tools";

export function ProfitabilityScreen({
  products,
  orders,
  today,
  canManageOrderMoney = false,
  analystReading = null,
  analystMarginSku = "",
  analystError = null,
  analystOrders = null,
}: {
  products: CatalogProduct[];
  orders: StoreOrder[];
  today: string;
  canManageOrderMoney?: boolean;
  analystReading?: AnalystReading | null;
  analystMarginSku?: string;
  analystError?: string | null;
  analystOrders?: {
    revenue: number;
    estimatedMargin: number;
    orderCount: number;
    missingCostLines: number;
  } | null;
}) {
  const [storePeriod, setStorePeriod] = useState<Period>("7d");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const guides = useMemo(
    () => products.map((product) => ({ sku: product.sku, variants: product.variants, sizeKind: product.sizeKind ?? null })),
    [products],
  );
  const priceGuides = useMemo(() => products.map((product) => ({ sku: product.sku, price: product.price })), [products]);
  const costGuides = useMemo(
    () => products.map((product) => ({ sku: product.sku, cost: product.cost, shipping: product.shipping, commissions: product.commissions })),
    [products],
  );
  const holds = useMemo(() => pendingSizeHolds(orders, guides), [orders, guides]);
  const spanOrders = useMemo(() => ordersInSpan(orders, storePeriod, today, basis), [orders, storePeriod, today, basis]);
  const periodShift = useMemo(() => {
    const seen = new Set(spanOrders.map((order) => order.number));
    return periodCostShiftNote(spanOrders, costGuides, "este período", orders.filter((order) => !seen.has(order.number)));
  }, [costGuides, orders, spanOrders]);
  const results = useMemo(() => resultsByProduct(spanOrders, guides), [spanOrders, guides]);
  const wider = results.length === 0 ? widerPeriodWithResults(orders, storePeriod, guides, today, basis) : null;
  const visible = results.filter(
    (row) =>
      !query ||
      row.title.toLocaleLowerCase("es").includes(query) ||
      row.sku.toLocaleLowerCase("es").includes(query) ||
      row.sources.some((source) => source.number.toLocaleLowerCase("es").includes(query)) ||
      resultDriftNote(spanOrders, row.sku, priceGuides, costGuides).toLocaleLowerCase("es").includes(query) ||
      periodCostPreview(spanOrders, orders, row.sku, costGuides).toLocaleLowerCase("es").includes(query) ||
      outsideCopyNote(orders, row.sku, costGuides).toLocaleLowerCase("es").includes(query),
  );

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Rentabilidad</h1>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        {canManageOrderMoney
          ? "Resultados. Lo que dejaron los pedidos. No es el margen del precio actual. Dropi no está conectado."
          : "Resultados. Lo que dejaron los pedidos. No es el margen del precio actual. Esta página solo lee. El flete, el costo y el cobro los guarda el propietario. Dropi no está conectado."}
      </p>

      {analystOrders ? (
        <ProfitabilityAnalystPanel
          products={products.map((product) => ({ sku: product.sku, title: product.title }))}
          reading={analystReading}
          marginSku={analystMarginSku}
          agentError={analystError}
          ordersSummary={analystOrders}
        />
      ) : null}

      <section className="mt-5" aria-labelledby="resultados-reales">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cuenta</p>
        <h2 id="resultados-reales" className="mt-0.5 text-base font-bold">Qué dejaron los pedidos</h2>
        <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
          Cifras de {closePhrase(storePeriod, basis)}. Entran confirmados y devoluciones. Devuelto es el total guardado, no el margen. La muestra no entra.
          {basis === "movidos" ? " El total guardado es el del pedido, no lo cobrado en ese día." : ""}
        </p>
        <ProfitabilityFilters
          basis={basis}
          storePeriod={storePeriod}
          onBasisChange={setBasis}
          onPeriodChange={setStorePeriod}
        />
        <ProfitabilityResultsPanel
          results={results}
          visible={visible}
          wider={wider}
          storePeriod={storePeriod}
          basis={basis}
          spanOrders={spanOrders}
          orders={orders}
          guides={guides}
          priceGuides={priceGuides}
          costGuides={costGuides}
          holds={holds}
          periodShift={periodShift}
          canManageOrderMoney={canManageOrderMoney}
        />
      </section>
      <p className="mt-3 text-xs leading-5 text-muted">Cifras de COMPRUKI. Dropi no está conectado.</p>
    </div>
  );
}