import type { DashboardAttentionWaitingRow } from "@/components/panel/dashboard-attention-shared";
import type { CostGuide, PriceGuide, StoreOrder } from "@/lib/store-order";

export type DashboardAttentionRowProps = {
  row: DashboardAttentionWaitingRow;
  storeOrders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
};
