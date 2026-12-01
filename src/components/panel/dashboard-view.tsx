"use client";

import { DashboardHeader } from "@/components/panel/dashboard-header";
import { DashboardMainSections } from "@/components/panel/dashboard-main-sections";
import type {
  AgentHomeBriefView,
  AgentPendingSummary,
  DashboardOpsCard,
} from "@/components/panel/dashboard-shared";
import type { DashboardProps } from "@/components/panel/dashboard-screen-props";
import type { useDashboardData } from "@/components/panel/use-dashboard-data";
import type { Period } from "@/lib/demo-data";
import type { CloseBasis } from "@/lib/store-order";

type DashboardData = ReturnType<typeof useDashboardData>;

export function DashboardView({
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  canApproveCatalog,
  agentPendingCount,
  agentPendingSummary,
  agentHome,
  ops,
  canOpenInbox,
  greetingName,
  opsCards,
  storePeriod,
  basis,
  onPeriodChange,
  onBasisChange,
  data,
}: DashboardProps & {
  opsCards: DashboardOpsCard[];
  storePeriod: Period;
  basis: CloseBasis;
  onPeriodChange: (period: Period) => void;
  onBasisChange: (basis: CloseBasis) => void;
  data: DashboardData;
  agentPendingSummary: AgentPendingSummary | null;
  agentHome: AgentHomeBriefView | null;
}) {
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <DashboardHeader
        greetingName={greetingName}
        canManageOrderMoney={canManageOrderMoney ?? false}
        orderWorkYours={data.orderWork.yours}
        canOpenInbox={canOpenInbox ?? false}
        ops={ops ?? null}
        agentPendingSummary={agentPendingSummary ?? null}
        agentPendingCount={agentPendingCount ?? 0}
        syncWorkCount={data.syncWorkCount}
      />

      <DashboardMainSections
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides ?? []}
        costGuides={costGuides ?? []}
        canManageOrderMoney={canManageOrderMoney ?? false}
        canApproveCatalog={canApproveCatalog ?? false}
        agentPendingSummary={agentPendingSummary ?? null}
        agentHome={agentHome ?? null}
        opsCards={opsCards}
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={onPeriodChange}
        onBasisChange={onBasisChange}
        data={data}
      />
    </div>
  );
}
