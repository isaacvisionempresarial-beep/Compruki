import { buildDashboardStoreCards, useDashboardDataAttention } from "@/components/panel/use-dashboard-data-attention";
import { useDashboardDataPeriod } from "@/components/panel/use-dashboard-data-period";
import type { UseDashboardDataProps } from "@/components/panel/use-dashboard-data-props";

export function useDashboardData({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  today,
  storePeriod,
  basis,
  query,
  canManageOrderMoney,
}: UseDashboardDataProps) {
  const period = useDashboardDataPeriod({
    storeOrders,
    sizeGuides,
    priceGuides,
    costGuides,
    today,
    storePeriod,
    basis,
    query,
  });
  const attentionSlice = useDashboardDataAttention({
    storeOrders,
    sizeGuides,
    priceGuides,
    costGuides,
    query,
    canManageOrderMoney,
  });

  return {
    ...period,
    ...attentionSlice,
    storeCards: buildDashboardStoreCards(period.storeSummary),
  };
}