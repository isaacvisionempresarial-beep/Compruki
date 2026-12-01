import { useMemo } from "react";
import {
  attentionQueueIsOwnerMoney,
  attentionQueues,
  awaitsDropiNumber,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import { filterDashboardAttentionWaiting } from "@/components/panel/use-dashboard-data-attention-waiting";

export { buildDashboardStoreCards } from "@/components/panel/use-dashboard-data-attention-cards";

export function useDashboardDataAttention({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  query,
  canManageOrderMoney,
}: {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  query: string;
  canManageOrderMoney: boolean;
}) {
  const attention = useMemo(
    () => attentionQueues(storeOrders, sizeGuides, canManageOrderMoney, costGuides),
    [storeOrders, sizeGuides, canManageOrderMoney, costGuides],
  );
  const waiting = useMemo(
    () => filterDashboardAttentionWaiting(attention, query, priceGuides, costGuides, canManageOrderMoney),
    [attention, canManageOrderMoney, costGuides, priceGuides, query],
  );
  const orderWork = useMemo(() => {
    let yours = 0;
    let ownerMoney = 0;
    for (const queue of attention) {
      const money = attentionQueueIsOwnerMoney(queue.id);
      if (!canManageOrderMoney && money) ownerMoney += queue.rows.length;
      else yours += queue.rows.length;
    }
    return { yours, ownerMoney };
  }, [attention, canManageOrderMoney]);
  const syncWorkCount = useMemo(
    () =>
      storeOrders.filter(
        (order) => awaitsDropiNumber(order) || needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order),
      ).length,
    [storeOrders],
  );
  return { attention, waiting, orderWork, syncWorkCount };
}
