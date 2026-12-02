import type { StoreOrder } from "@/lib/store-order";

export type AttentionWaitingQueue = {
  title: string;
  rows: Array<{
    note: string;
    cta: string;
    also: string[];
    order: StoreOrder;
  }>; };