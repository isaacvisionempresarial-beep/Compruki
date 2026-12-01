import type { MarginBreakdown, OrderFinancials, ProductScenarios } from "@/server/agent-tools";

export const analystTestOrders: OrderFinancials = {
  orderCount: 2,
  lineCount: 3,
  revenue: 100_000,
  estimatedCost: 40_000,
  estimatedShipping: 10_000,
  estimatedCommissions: 5_000,
  estimatedMargin: 45_000,
  missingCostLines: 1,
};

export const analystTestMargins: MarginBreakdown[] = [
  {
    sku: "LAM-MES-01",
    title: "Lámpara",
    price: 80_000,
    cost: 30_000,
    shipping: 8_000,
    commissions: 4_000,
    margin: 38_000,
    marginRate: 0.475,
    published: true,
    available: true,
  },
];

export const analystTestScenarios: ProductScenarios[] = [
  {
    sku: "LAM-MES-01",
    title: "Lámpara",
    base: analystTestMargins[0],
    scenarios: [
      { label: "Precio −10 %", price: 72_000, margin: 30_000, marginRate: null },
      { label: "Precio actual", price: 80_000, margin: 38_000, marginRate: null },
      { label: "Precio +10 %", price: 88_000, margin: 46_000, marginRate: null },
    ],
  },
];
