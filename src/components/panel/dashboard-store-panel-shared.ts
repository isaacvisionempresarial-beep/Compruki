import { type summarizeStoreOrders } from "@/lib/store-order";

export type DashboardStoreStatCard = {
  label: string;
  count: number;
  amount: number;
  hint: string;
  numbers: string[];
};

export type DashboardStoreSummary = ReturnType<typeof summarizeStoreOrders>;