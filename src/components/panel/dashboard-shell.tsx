"use client";

import { buildOpsCards } from "@/components/panel/dashboard-shared";
import type { DashboardProps } from "@/components/panel/dashboard-screen-props";
import { DashboardView } from "@/components/panel/dashboard-view";
import { useDashboardShellData } from "@/components/panel/dashboard-shell-derived";

export function Dashboard(props: DashboardProps) {
  const { ops = null, canOpenInbox = true } = props;
  const { storePeriod, setStorePeriod, basis, setBasis, data, canManageOrderMoney } =
    useDashboardShellData(props);

  return (
    <DashboardView
      {...props}
      priceGuides={props.priceGuides ?? []}
      costGuides={props.costGuides ?? []}
      canManageOrderMoney={canManageOrderMoney}
      canApproveCatalog={props.canApproveCatalog ?? false}
      agentPendingCount={props.agentPendingCount ?? 0}
      agentPendingSummary={props.agentPendingSummary ?? null}
      agentHome={props.agentHome ?? null}
      ops={ops}
      canOpenInbox={canOpenInbox}
      opsCards={ops ? buildOpsCards(ops, canOpenInbox) : []}
      storePeriod={storePeriod}
      basis={basis}
      onPeriodChange={setStorePeriod}
      onBasisChange={setBasis}
      data={data}
    />
  );
}