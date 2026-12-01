import type { AnalystReading } from "@/server/agent-tools";

export type ProfitabilityAnalystPanelProps = {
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
};