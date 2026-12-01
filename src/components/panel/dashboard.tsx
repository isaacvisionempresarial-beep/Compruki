"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/panel/dashboard-header";
import { DashboardMainSections } from "@/components/panel/dashboard-main-sections";
import {
  type AgentHomeBriefView,
  type AgentPendingSummary,
  buildOpsCards,
} from "@/components/panel/dashboard-shared";
import type { DashboardProps } from "@/components/panel/dashboard-screen-props";
import { useDashboardData } from "@/components/panel/use-dashboard-data";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { type Period } from "@/lib/demo-data";
import { type CloseBasis } from "@/lib/store-order";

export type { AgentPendingSummary, AgentHomeBriefView };

export function Dashboard({
  storeOrders,
  sizeGuides,
  priceGuides = [],
  costGuides = [],
  today,
  greetingName,
  canManageOrderMoney = false,
  canApproveCatalog = false,
  agentPendingCount = 0,
  agentPendingSummary = null,
  agentHome = null,
  ops = null,
  canOpenInbox = true,
}: DashboardProps) {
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

  const opsCards = ops ? buildOpsCards(ops, canOpenInbox) : [];

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <DashboardHeader
        greetingName={greetingName}
        canManageOrderMoney={canManageOrderMoney}
        orderWorkYours={data.orderWork.yours}
        canOpenInbox={canOpenInbox}
        ops={ops}
        agentPendingSummary={agentPendingSummary}
        agentPendingCount={agentPendingCount}
        syncWorkCount={data.syncWorkCount}
      />

      <DashboardMainSections
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney ?? false}
        canApproveCatalog={canApproveCatalog ?? false}
        agentPendingSummary={agentPendingSummary ?? null}
        agentHome={agentHome ?? null}
        opsCards={opsCards}
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={setStorePeriod}
        onBasisChange={setBasis}
        data={data}
      />
    </div>
  );
}