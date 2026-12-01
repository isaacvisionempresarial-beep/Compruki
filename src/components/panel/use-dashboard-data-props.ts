import type { Period } from "@/lib/demo-data";
import type { CloseBasis, CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";

export type UseDashboardDataProps = {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  today: string;
  storePeriod: Period;
  basis: CloseBasis;
  query: string;
  canManageOrderMoney: boolean;
};