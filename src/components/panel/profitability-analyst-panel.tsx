"use client";

import { ProfitabilityAnalystPanelForm } from "@/components/panel/profitability-analyst-panel-form";
import { ProfitabilityAnalystPanelReading } from "@/components/panel/profitability-analyst-panel-reading";
import { ProfitabilityAnalystPanelSummary } from "@/components/panel/profitability-analyst-panel-summary";
import type { ProfitabilityAnalystPanelProps } from "@/components/panel/profitability-analyst-panel-props";

export function ProfitabilityAnalystPanel({
  products,
  reading = null,
  marginSku = "",
  agentError = null,
  ordersSummary,
}: ProfitabilityAnalystPanelProps) {
  return (
    <section className="elevate-1 mt-4 rounded-[12px] border border-line bg-card px-3 py-2.5" aria-labelledby="ag04-rent">
      <ProfitabilityAnalystPanelSummary ordersSummary={ordersSummary} />

      <ProfitabilityAnalystPanelForm products={products} marginSku={marginSku} />

      <ProfitabilityAnalystPanelReading reading={reading} agentError={agentError} />
    </section>
  );
}
