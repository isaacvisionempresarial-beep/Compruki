import type {
  MarginBreakdown,
  OrderFinancials,
  ProductScenarios,
} from "@/server/agent-tools-margin";

export type AnalystToolkit = {
  margins: MarginBreakdown[];
  scenarios: ProductScenarios[];
  orders: OrderFinancials;
};

export type AnalystReadingSource = "cifras" | "openai";

export type AnalystReading = {
  focusSku: string;
  bullets: string[];
  via: AnalystReadingSource;
  costEstimateCop: number;
};