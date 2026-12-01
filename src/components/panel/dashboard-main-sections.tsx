import { DashboardAgentHomePanel } from "@/components/panel/dashboard-agent-home-panel";
import { DashboardAgentPendingPanel } from "@/components/panel/dashboard-agent-pending-panel";
import { DashboardAttentionSection } from "@/components/panel/dashboard-attention";
import { DashboardEntradasPanel } from "@/components/panel/dashboard-entradas-panel";
import { DashboardOpsPanel } from "@/components/panel/dashboard-ops-panel";
import { DashboardProductSection } from "@/components/panel/dashboard-products";
import { DashboardStorePanel } from "@/components/panel/dashboard-store-panel";
import type { useDashboardData } from "@/components/panel/use-dashboard-data";
import type { AgentHomeBriefView, AgentPendingSummary, DashboardOpsCard } from "@/components/panel/dashboard-shared";
import type { CloseBasis, CostGuide, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";
import { type Period } from "@/lib/demo-data";

type DashboardData = ReturnType<typeof useDashboardData>;

export function DashboardMainSections({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  canApproveCatalog,
  agentPendingSummary,
  agentHome,
  opsCards,
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
  data,
}: {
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
}) {
  return (
    <>
      <DashboardOpsPanel cards={opsCards} />

      {agentHome ? <DashboardAgentHomePanel agentHome={agentHome} /> : null}

      {agentPendingSummary ? (
        <DashboardAgentPendingPanel agentPendingSummary={agentPendingSummary} canApproveCatalog={canApproveCatalog} />
      ) : null}

      <DashboardStorePanel
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={onPeriodChange}
        onBasisChange={onBasisChange}
        storeCards={data.storeCards}
        storeSummary={data.storeSummary}
        periodShift={data.periodShift}
        canManageOrderMoney={canManageOrderMoney}
      />

      <DashboardEntradasPanel
        orderWorkYours={data.orderWork.yours}
        orderWorkOwnerMoney={data.orderWork.ownerMoney}
        syncWorkCount={data.syncWorkCount}
        canManageOrderMoney={canManageOrderMoney}
      />

      <DashboardProductSection
        productResults={data.productResults}
        productRows={data.productRows}
        widerStorePeriod={data.widerStorePeriod}
        storePeriod={storePeriod}
        basis={basis}
        storeInPeriod={data.storeInPeriod}
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />

      <DashboardAttentionSection
        waiting={data.waiting}
        attentionEmpty={data.attention.length === 0}
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </>
  );
}