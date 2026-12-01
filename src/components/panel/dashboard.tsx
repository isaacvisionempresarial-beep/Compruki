"use client";

import { useState } from "react";
import {
  type AgentHomeBriefView,
  type AgentPendingSummary,
  buildOpsCards,
} from "@/components/panel/dashboard-shared";
import type { DashboardProps } from "@/components/panel/dashboard-screen-props";
import { DashboardView } from "@/components/panel/dashboard-view";
import { useDashboardData } from "@/components/panel/use-dashboard-data";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";

export type { AgentPendingSummary, AgentHomeBriefView };

export function Dashboard(props: DashboardProps) {
  const {
    storeOrders,
    sizeGuides,
    priceGuides = [],
    costGuides = [],
    today,
    canManageOrderMoney = false,
    ops = null,
    canOpenInbox = true,
  } = props;
  const [storePeriod, setStorePeriod] = useState<Period>("7d");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const data = useDashboardData({
    storeOrders,
    sizeGuides,
    priceGuides,
    costGuides,
    today,
    storePeriod,
    basis,
    query,
    canManageOrderMoney,
  });

  return (
    <DashboardView
      {...props}
      priceGuides={priceGuides}
      costGuides={costGuides}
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
