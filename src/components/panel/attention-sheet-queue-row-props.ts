import { type CostGuide, type PriceGuide, type StoreOrder, attentionQueues } from "@/lib/store-order";

type AttentionSheetQueueRow = ReturnType<typeof attentionQueues<StoreOrder>>[number]["rows"][number];

export type AttentionSheetQueueRowProps = {
  queueId: string;
  queueTitle: string;
  row: AttentionSheetQueueRow;
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, text: string) => void;
};