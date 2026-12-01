import { type CloseBasis, type CostGuide, type OrderSpan, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export type OrdersSummarySectionProps = {
  spanOrders: StoreOrder[];
  orders: StoreOrder[];
  span: OrderSpan;
  basis: CloseBasis;
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  periodShift: string | null;
};