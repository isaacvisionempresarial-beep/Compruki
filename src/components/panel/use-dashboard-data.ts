import { buildDashboardStoreCards, useDashboardDataAttention } from "@/components/panel/use-dashboard-data-attention";
import { useDashboardDataPeriod } from "@/components/panel/use-dashboard-data-period";
import { type Period } from "@/lib/demo-data";
import {
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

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
}: {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  today: string;
  storePeriod: Period;
  basis: CloseBasis;
  query: string;
  canManageOrderMoney: boolean;
}) {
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