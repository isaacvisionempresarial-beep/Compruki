import type { CostGuide, PriceGuide, StoreOrder } from "@/lib/store-order";

export type OrderEditorStatusMoneyProps = {
  order: StoreOrder;
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
};