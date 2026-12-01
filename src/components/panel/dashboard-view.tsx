"use client";

import { DashboardHeader } from "@/components/panel/dashboard-header";
import { DashboardMainSections } from "@/components/panel/dashboard-main-sections";
import type { DashboardViewProps } from "@/components/panel/dashboard-view-props";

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
}: DashboardViewProps) {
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
