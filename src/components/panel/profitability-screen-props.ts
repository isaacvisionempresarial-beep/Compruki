import type { CatalogProduct } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import type { AnalystReading } from "@/server/agent-tools";

export type ProfitabilityScreenProps = {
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
};
