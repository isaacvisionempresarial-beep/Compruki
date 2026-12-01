import type { StoreOrder } from "@/lib/store-order";

export type DashboardAttentionWaitingRow = {
  queueTitle: string;
  note: string;
  cta: string;
  also: string[];
  order: StoreOrder;
};