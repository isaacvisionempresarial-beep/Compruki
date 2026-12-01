import { workQueues } from "@/components/panel/orders-screen-shared";
import { type CostGuide, type PriceGuide } from "@/lib/store-order";

type AttentionQueue = ReturnType<typeof workQueues>[number];
type AttentionRow = AttentionQueue["rows"][number];

export type OrdersAttentionQueueRowProps = {
  queueId: string;
  row: AttentionRow;
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  priceGuides: PriceGuide[];
};