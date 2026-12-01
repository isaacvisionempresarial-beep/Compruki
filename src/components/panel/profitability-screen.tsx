"use client";

import { useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis, type StoreOrder } from "@/lib/store-order";
import { ProfitabilityAnalystPanel } from "@/components/panel/profitability-analyst-panel";
import { ProfitabilityScreenResults } from "@/components/panel/profitability-screen-results";
import { useProfitabilityScreenData } from "@/components/panel/use-profitability-screen-data";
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
  const data = useProfitabilityScreenData({ products, orders, today, storePeriod, basis });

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

      <ProfitabilityScreenResults
        storePeriod={storePeriod}
        basis={basis}
        onBasisChange={setBasis}
        onPeriodChange={setStorePeriod}
        data={data}
        orders={orders}
        canManageOrderMoney={canManageOrderMoney}
      />
      <p className="mt-3 text-xs leading-5 text-muted">Cifras de COMPRUKI. Dropi no está conectado.</p>
    </div>
  );
}
