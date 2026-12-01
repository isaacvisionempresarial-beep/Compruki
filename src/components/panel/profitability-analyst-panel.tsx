"use client";

import { ProfitabilityAnalystPanelReading } from "@/components/panel/profitability-analyst-panel-reading";
import { ProfitabilityAnalystPanelSummary } from "@/components/panel/profitability-analyst-panel-summary";
import { runAnalystAction } from "@/server/agent-panel-actions";
import type { AnalystReading } from "@/server/agent-tools";

export function ProfitabilityAnalystPanel({
  products,
  reading = null,
  marginSku = "",
  agentError = null,
  ordersSummary,
}: {
  products: Array<{ sku: string; title: string }>;
  reading?: AnalystReading | null;
  marginSku?: string;
  agentError?: string | null;
  ordersSummary: {
    revenue: number;
    estimatedMargin: number;
    orderCount: number;
    missingCostLines: number;
  };
}) {
  return (
    <section className="elevate-1 mt-4 rounded-[12px] border border-line bg-card px-3 py-2.5" aria-labelledby="ag04-rent">
      <ProfitabilityAnalystPanelSummary ordersSummary={ordersSummary} />

      <form action={runAnalystAction} className="mt-2 flex flex-wrap items-end gap-2">
        <input type="hidden" name="returnTo" value="rentabilidad" />
        <label className="min-w-[12rem] flex-1">
          <span className="mb-0.5 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            SKU (opcional)
          </span>
          <select
            name="marginSku"
            defaultValue={marginSku}
            className="h-9 w-full rounded-[8px] border border-line bg-canvas px-2 text-[12px] text-ink focus:border-accent focus:outline-none"
          >
            <option value="">Todo el catálogo</option>
            {products.map((product) => (
              <option key={product.sku} value={product.sku}>
                {product.sku} · {product.title}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft"
        >
          Calcular lectura
        </button>
      </form>

      <ProfitabilityAnalystPanelReading reading={reading} agentError={agentError} />
    </section>
  );
}
