import type { CostGuide, PriceGuide, ProductResult, StoreOrder } from "@/lib/store-order";

export type DashboardProductRowProps = {
  row: ProductResult;
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
};