import { type OrderStatus } from "@/lib/demo-data";
import {
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export type OrdersListSectionProps = {
  span: OrderSpan;
  basis: CloseBasis;
  status: OrderStatus | "todos";
  setStatus: (next: OrderStatus | "todos") => void;
  query: string;
  searched: StoreOrder[];
  present: OrderStatus[];
  visible: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
};
