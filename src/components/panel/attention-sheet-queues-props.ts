import {
  attentionQueues,
  type CostGuide,
  type PriceGuide,
  type StoreOrder,
} from "@/lib/store-order";

export type AttentionSheetQueue = ReturnType<typeof attentionQueues<StoreOrder>>[number];

export type AttentionSheetQueuesProps = {
  queues: AttentionSheetQueue[];
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, text: string) => void;
};