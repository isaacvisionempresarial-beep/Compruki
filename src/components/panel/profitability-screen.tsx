"use client";

import { ProfitabilityScreenAnalyst } from "@/components/panel/profitability-screen-analyst";
import { ProfitabilityScreenHeader } from "@/components/panel/profitability-screen-header";
import type { ProfitabilityScreenProps } from "@/components/panel/profitability-screen-props";
import { ProfitabilityScreenResults } from "@/components/panel/profitability-screen-results";
import { useProfitabilityScreenControls } from "@/components/panel/use-profitability-screen-controls";
import { useProfitabilityScreenData } from "@/components/panel/use-profitability-screen-data";

export function ProfitabilityScreen({
  products,
  orders,
  today,
  canManageOrderMoney = false,
  analystReading = null,
  analystMarginSku = "",
  analystError = null,
  analystOrders = null,
}: ProfitabilityScreenProps) {
  const { storePeriod, setStorePeriod, basis, setBasis } = useProfitabilityScreenControls();
  const data = useProfitabilityScreenData({ products, orders, today, storePeriod, basis });

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <ProfitabilityScreenHeader canManageOrderMoney={canManageOrderMoney} />
      <ProfitabilityScreenAnalyst
        products={products}
        analystReading={analystReading}
        analystMarginSku={analystMarginSku}
        analystError={analystError}
        analystOrders={analystOrders}
      />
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
