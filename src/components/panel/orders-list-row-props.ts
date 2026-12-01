import { type CostGuide, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export type OrdersListRowProps = {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
};