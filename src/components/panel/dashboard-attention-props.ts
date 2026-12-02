import type { DashboardAttentionWaitingRow } from "@/components/panel/dashboard-attention-shared"; import type { CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";
export type DashboardAttentionSectionProps = {
  waiting: DashboardAttentionWaitingRow[];
  attentionEmpty: boolean;
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean; };
