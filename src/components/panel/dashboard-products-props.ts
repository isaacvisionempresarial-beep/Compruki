import { type Period } from "@/lib/demo-data";
import { type CloseBasis, type CostGuide, type PriceGuide, type ProductResult, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export type DashboardProductSectionProps = {
  productResults: ProductResult[];
  productRows: ProductResult[];
  widerStorePeriod: Period | null;
  storePeriod: Period;
  basis: CloseBasis;
  storeInPeriod: StoreOrder[];
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
};