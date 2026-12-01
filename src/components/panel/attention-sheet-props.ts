import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";

export type AttentionSheetProps = {
  orders: StoreOrder[];
  guides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  canManageOrderMoney: boolean;
};
