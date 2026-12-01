"use client";

import { ProfitabilityAnalystPanel } from "@/components/panel/profitability-analyst-panel";
import type { ProfitabilityScreenProps } from "@/components/panel/profitability-screen-props";

export function ProfitabilityScreenAnalyst({
  products,
  analystReading = null,
  analystMarginSku = "",
  analystError = null,
  analystOrders = null,
}: Pick<
  ProfitabilityScreenProps,
  "products" | "analystReading" | "analystMarginSku" | "analystError" | "analystOrders"
>) {
  if (!analystOrders) return null;
  return (
    <ProfitabilityAnalystPanel
      products={products.map((product) => ({ sku: product.sku, title: product.title }))}
      reading={analystReading}
      marginSku={analystMarginSku}
      agentError={analystError}
      ordersSummary={analystOrders}
    />
  );
}
