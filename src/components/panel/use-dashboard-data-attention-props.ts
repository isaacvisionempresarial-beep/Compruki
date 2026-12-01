import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";

export type UseDashboardDataAttentionProps = {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  query: string;
  canManageOrderMoney: boolean;
};