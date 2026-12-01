import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";

export type UseOrdersScreenStateProps = {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  today: string;
};