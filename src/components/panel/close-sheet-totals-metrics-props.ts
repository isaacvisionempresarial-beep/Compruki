import { summarizeStoreOrders } from "@/lib/store-order";

export type StoreOrderSummary = ReturnType<typeof summarizeStoreOrders>;

export type CloseSheetTotalsMetricsProps = {
  summary: StoreOrderSummary;
};