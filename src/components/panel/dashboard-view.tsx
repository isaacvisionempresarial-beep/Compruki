"use client";

import { DashboardHeader } from "@/components/panel/dashboard-header";
import { DashboardMainSections } from "@/components/panel/dashboard-main-sections";
import { dashboardViewMainProps } from "@/components/panel/dashboard-view-main-props";
import type { DashboardViewProps } from "@/components/panel/dashboard-view-props";

export function DashboardView(props: DashboardViewProps) {
  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <DashboardHeader greetingName={props.greetingName} canManageOrderMoney={props.canManageOrderMoney ?? false} orderWorkYours={props.data.orderWork.yours} canOpenInbox={props.canOpenInbox ?? false} ops={props.ops ?? null} agentPendingSummary={props.agentPendingSummary ?? null} agentPendingCount={props.agentPendingCount ?? 0} syncWorkCount={props.data.syncWorkCount} />
      <DashboardMainSections {...dashboardViewMainProps(props)} />
    </div>
  );
}
