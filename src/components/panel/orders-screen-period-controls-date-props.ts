import { type CloseBasis, type OrderSpan, type StoreOrder } from "@/lib/store-order";

export type OrdersScreenPeriodControlsDateProps = {
  orders: StoreOrder[];
  today: string;
  span: OrderSpan;
  basis: CloseBasis;
  setBasis: (basis: CloseBasis) => void;
};