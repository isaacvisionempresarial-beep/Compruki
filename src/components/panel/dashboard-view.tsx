"use client";

import { DashboardHeader } from "@/components/panel/dashboard-header";
import { DashboardMainSections } from "@/components/panel/dashboard-main-sections";
import type { DashboardViewProps } from "@/components/panel/dashboard-view-props";

export function DashboardView(props: DashboardViewProps) {
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <DashboardHeader
        greetingName={props.greetingName}
        canManageOrderMoney={props.canManageOrderMoney ?? false}
        orderWorkYours={props.data.orderWork.yours}
        canOpenInbox={props.canOpenInbox ?? false}
        ops={props.ops ?? null}
        agentPendingSummary={props.agentPendingSummary ?? null}
        agentPendingCount={props.agentPendingCount ?? 0}
        syncWorkCount={props.data.syncWorkCount}
      />
      <DashboardMainSections
        storeOrders={props.storeOrders}
        sizeGuides={props.sizeGuides}
        priceGuides={props.priceGuides ?? []}
        costGuides={props.costGuides ?? []}
        canManageOrderMoney={props.canManageOrderMoney ?? false}
        canApproveCatalog={props.canApproveCatalog ?? false}
        agentPendingSummary={props.agentPendingSummary ?? null}
        agentHome={props.agentHome ?? null}
        opsCards={props.opsCards}
        storePeriod={props.storePeriod}
        basis={props.basis}
        onPeriodChange={props.onPeriodChange}
        onBasisChange={props.onBasisChange}
        data={props.data}
      />
    </div>
  );
}