import { DashboardAgentHomePanel } from "@/components/panel/dashboard-agent-home-panel";
import { DashboardAgentPendingPanel } from "@/components/panel/dashboard-agent-pending-panel";
import { DashboardAttentionSection } from "@/components/panel/dashboard-attention";
import { DashboardEntradasPanel } from "@/components/panel/dashboard-entradas-panel";
import { DashboardOpsPanel } from "@/components/panel/dashboard-ops-panel";
import { DashboardProductSection } from "@/components/panel/dashboard-products";
import { DashboardStorePanel } from "@/components/panel/dashboard-store-panel";
import type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

export type { DashboardMainSectionsProps } from "@/components/panel/dashboard-main-sections-types";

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
}: DashboardMainSectionsProps) {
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
