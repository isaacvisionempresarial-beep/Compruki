import { useMemo } from "react";
import { attentionQueues } from "@/lib/store-order";
import { filterDashboardAttentionWaiting } from "@/components/panel/use-dashboard-data-attention-waiting";
import {
  dashboardAttentionOrderWork,
  dashboardAttentionSyncWorkCount,
} from "@/components/panel/use-dashboard-data-attention-derived";
import type { UseDashboardDataAttentionProps } from "@/components/panel/use-dashboard-data-attention-props";

export { buildDashboardStoreCards } from "@/components/panel/use-dashboard-data-attention-cards";

export function useDashboardDataAttention({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  query,
  canManageOrderMoney,
}: UseDashboardDataAttentionProps) {
  const attention = useMemo(
    () => attentionQueues(storeOrders, sizeGuides, canManageOrderMoney, costGuides),
    [storeOrders, sizeGuides, canManageOrderMoney, costGuides],
  );
  const waiting = useMemo(
    () => filterDashboardAttentionWaiting(attention, query, priceGuides, costGuides, canManageOrderMoney),
    [attention, canManageOrderMoney, costGuides, priceGuides, query],
  );
  const orderWork = useMemo(
    () => dashboardAttentionOrderWork(attention, canManageOrderMoney),
    [attention, canManageOrderMoney],
  );
  const syncWorkCount = useMemo(() => dashboardAttentionSyncWorkCount(storeOrders), [storeOrders]);
  return { attention, waiting, orderWork, syncWorkCount };
}