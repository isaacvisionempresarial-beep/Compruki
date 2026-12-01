import { DashboardAgentHomePanel } from "@/components/panel/dashboard-agent-home-panel";
import { DashboardAgentPendingPanel } from "@/components/panel/dashboard-agent-pending-panel";
import { DashboardOpsPanel } from "@/components/panel/dashboard-ops-panel";
import { DashboardMainSectionsStore } from "@/components/panel/dashboard-main-sections-store";
import { DashboardMainSectionsTail } from "@/components/panel/dashboard-main-sections-tail";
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
      <DashboardMainSectionsStore
        canManageOrderMoney={canManageOrderMoney}
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={onPeriodChange}
        onBasisChange={onBasisChange}
        data={data}
      />
      <DashboardMainSectionsTail
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
        storePeriod={storePeriod}
        basis={basis}
        data={data}
      />
    </>
  );
}
