import type { CloseBasis, OrderSpan, StoreOrder } from "@/lib/store-order";

export type OrdersScreenPeriodControlsProps = {
  orders: StoreOrder[];
  today: string;
  span: OrderSpan;
  setSpan: (span: OrderSpan) => void;
  basis: CloseBasis;
  setBasis: (basis: CloseBasis) => void;
};