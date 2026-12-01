export type MarginBreakdown = {
  sku: string;
  title: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  margin: number;
  marginRate: number | null;
  published: boolean;
  available: boolean;
};

export type PriceScenario = {
  label: string;
  price: number;
  margin: number;
  marginRate: number | null;
};

export type ProductScenarios = {
  sku: string;
  title: string;
  base: MarginBreakdown;
  scenarios: PriceScenario[];
};

export type OrderFinancials = {
  orderCount: number;
  lineCount: number;
  revenue: number;
  estimatedCost: number;
  estimatedShipping: number;
  estimatedCommissions: number;
  estimatedMargin: number;
  missingCostLines: number;
};