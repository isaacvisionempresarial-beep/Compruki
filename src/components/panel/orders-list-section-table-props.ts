import type { OrderStatus } from "@/lib/demo-data";
import type { CostGuide, OrderSpan, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";

export type OrdersListSectionTableProps = {
  query: string;
  status: OrderStatus | "todos";
  span: OrderSpan;
  visible: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
};