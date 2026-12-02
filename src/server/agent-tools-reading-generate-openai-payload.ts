import type { MarginBreakdown, OrderFinancials, ProductScenarios } from "@/server/agent-tools-margin";
import { ANALYST_OPENAI_SYSTEM } from "@/server/agent-tools-reading-generate-openai-system";
export function buildAnalystOpenAIPayload(input: { focus: string; margins: MarginBreakdown[]; scenarios: ProductScenarios[]; orders: OrderFinancials }) {
  const { focus, margins, scenarios, orders } = input;
  const productPayload = (focus ? margins : margins.slice(0, 8)).map((row) => ({ sku: row.sku, title: row.title, price: row.price, margin: row.margin, marginRate: row.marginRate, published: row.published }));
  const scenarioPayload = (focus ? scenarios : scenarios.slice(0, 8)).map((row) => ({ sku: row.sku, downMargin: row.scenarios[0]?.margin ?? null, upMargin: row.scenarios[2]?.margin ?? null }));
  return {
    system: ANALYST_OPENAI_SYSTEM,
    user: JSON.stringify({
      focusSku: focus || null, products: productPayload, scenarios: scenarioPayload,
      orders: { orderCount: orders.orderCount, revenue: orders.revenue, estimatedMargin: orders.estimatedMargin, missingCostLines: orders.missingCostLines },
    }),
  };
}
