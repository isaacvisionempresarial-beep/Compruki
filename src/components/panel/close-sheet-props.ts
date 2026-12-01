import type {
  CloseBasis,
  CostGuide,
  OrderSpan,
  PriceGuide,
  SizeGuide,
  StoreOrder,
} from "@/lib/store-order";

export type CloseSheetProps = {
  orders: StoreOrder[];
  rest?: StoreOrder[];
  period: OrderSpan;
  basis: CloseBasis;
  guides?: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  fieldId: string;
};
