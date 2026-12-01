import type { useDashboardData } from "@/components/panel/use-dashboard-data";
import type { AgentHomeBriefView, AgentPendingSummary, DashboardOpsCard } from "@/components/panel/dashboard-shared";
import type { CloseBasis, CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";
import { type Period } from "@/lib/demo-data";

export type DashboardData = ReturnType<typeof useDashboardData>;

export type DashboardMainSectionsProps = {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  canApproveCatalog: boolean;
  agentPendingSummary: AgentPendingSummary | null;
  agentHome: AgentHomeBriefView | null;
  opsCards: DashboardOpsCard[];
  storePeriod: Period;
  basis: CloseBasis;
  onPeriodChange: (period: Period) => void;
  onBasisChange: (basis: CloseBasis) => void;
  data: DashboardData;
};
