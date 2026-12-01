"use client";

import { useState } from "react";
import { DashboardAgentHomePanel } from "@/components/panel/dashboard-agent-home-panel";
import { DashboardAgentPendingPanel } from "@/components/panel/dashboard-agent-pending-panel";
import { DashboardAttentionSection } from "@/components/panel/dashboard-attention";
import { DashboardEntradasPanel } from "@/components/panel/dashboard-entradas-panel";
import { DashboardHeader } from "@/components/panel/dashboard-header";
import { DashboardOpsPanel } from "@/components/panel/dashboard-ops-panel";
import { DashboardProductSection } from "@/components/panel/dashboard-products";
import {
  type AgentHomeBriefView,
  type AgentPendingSummary,
  buildOpsCards,
} from "@/components/panel/dashboard-shared";
import type { DashboardProps } from "@/components/panel/dashboard-screen-props";
import { DashboardStorePanel } from "@/components/panel/dashboard-store-panel";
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

      <DashboardOpsPanel cards={opsCards} />

      {agentHome ? <DashboardAgentHomePanel agentHome={agentHome} /> : null}

      {agentPendingSummary ? (
        <DashboardAgentPendingPanel agentPendingSummary={agentPendingSummary} canApproveCatalog={canApproveCatalog} />
      ) : null}

      <DashboardStorePanel
        storePeriod={storePeriod}
        basis={basis}
        onPeriodChange={setStorePeriod}
        onBasisChange={setBasis}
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
    </div>
  );
}