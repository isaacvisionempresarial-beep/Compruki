import { type CostGuide, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export type OrdersScreenProps = {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  canManageOrderMoney?: boolean;
  today: string;
};