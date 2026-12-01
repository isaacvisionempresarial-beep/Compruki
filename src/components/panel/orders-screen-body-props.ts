import type { useOrdersScreenState } from "@/components/panel/use-orders-screen-state";
import { type CostGuide, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

type OrdersScreenState = ReturnType<typeof useOrdersScreenState>;

export type OrdersScreenBodyProps = {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  screen: OrdersScreenState;
};