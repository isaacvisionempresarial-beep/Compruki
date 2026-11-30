"use client";

import { useMemo, useState } from "react";
import { DashboardAgentHomePanel } from "@/components/panel/dashboard-agent-home-panel";
import { DashboardAgentPendingPanel } from "@/components/panel/dashboard-agent-pending-panel";
import { DashboardAttentionSection } from "@/components/panel/dashboard-attention";
import { DashboardEntradasPanel } from "@/components/panel/dashboard-entradas-panel";
import { DashboardHeader } from "@/components/panel/dashboard-header";
import { DashboardOpsPanel } from "@/components/panel/dashboard-ops-panel";
import { DashboardProductSection, productSearchHaystack } from "@/components/panel/dashboard-products";
import {
  type AgentHomeBriefView,
  type AgentPendingSummary,
  buildOpsCards,
} from "@/components/panel/dashboard-shared";
import { DashboardStorePanel } from "@/components/panel/dashboard-store-panel";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { type Period } from "@/lib/demo-data";
import {
  accountHoldNote,
  attentionCostAside,
  attentionQueueIsOwnerMoney,
  attentionQueues,
  awaitsDropiNumber,
  costDrift,
  costDriftNote,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  orderCostCopyNote,
  orderPriceStayNote,
  ordersInSpan,
  periodCostShiftNote,
  priceDrift,
  resultsByProduct,
  summarizeStoreOrders,
  widerPeriodWithResults,
  type CloseBasis,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { OpsSnapshot } from "@/server/ops-snapshot";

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
}: {
  storeOrders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  today: string;
  greetingName: string;
  canManageOrderMoney?: boolean;
  canApproveCatalog?: boolean;
  agentPendingCount?: number;
  agentPendingSummary?: AgentPendingSummary | null;
  agentHome?: AgentHomeBriefView | null;
  ops?: OpsSnapshot | null;
  /** Sin whatsapp_manage las tarjetas CRM van a Clientes, no a Inbox. */
  canOpenInbox?: boolean;
}) {
  const [storePeriod, setStorePeriod] = useState<Period>("7d");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const query = usePanelQuery().trim().toLocaleLowerCase("es");

  const storeInPeriod = useMemo(
    () => ordersInSpan(storeOrders, storePeriod, today, basis),
    [storeOrders, storePeriod, today, basis],
  );
  const storeSummary = useMemo(() => summarizeStoreOrders(storeInPeriod), [storeInPeriod]);
  const periodShift = useMemo(() => {
    const seen = new Set(storeInPeriod.map((order) => order.number));
    return periodCostShiftNote(storeInPeriod, costGuides, "este período", storeOrders.filter((order) => !seen.has(order.number)));
  }, [costGuides, storeInPeriod, storeOrders]);
  const productRows = useMemo(() => resultsByProduct(storeInPeriod, sizeGuides), [storeInPeriod, sizeGuides]);
  const widerStorePeriod =
    productRows.length === 0 ? widerPeriodWithResults(storeOrders, storePeriod, sizeGuides, today, basis) : null;
  const productResults = useMemo(() => {
    if (!query) return productRows;
    return productRows.filter((row) =>
      productSearchHaystack(row, storeInPeriod, storeOrders, priceGuides, costGuides).some((value) => value.toLocaleLowerCase("es").includes(query)),
    );
  }, [costGuides, priceGuides, productRows, query, storeInPeriod]);
  const attention = useMemo(
    () => attentionQueues(storeOrders, sizeGuides, canManageOrderMoney, costGuides),
    [storeOrders, sizeGuides, canManageOrderMoney, costGuides],
  );
  const waiting = useMemo(() => {
    const rows = attention.flatMap((queue) => queue.rows.map((row) => ({ ...row, queueTitle: queue.title })));
    if (!query) return rows;
    return rows.filter((row) =>
      [
        row.queueTitle,
        row.note,
        row.cta,
        ...row.also,
        row.order.number,
        row.order.customerName,
        row.order.city,
        row.order.department ?? "",
        row.order.campaignEntry ? "campaña" : "",
        priceDrift(row.order, priceGuides).length > 0 ? "la ficha cambió" : "",
        orderPriceStayNote(row.order, priceGuides),
        costDriftNote(costDrift(row.order, costGuides)),
        orderCostCopyNote(row.order, costGuides),
        attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney),
        priceDrift(row.order, priceGuides).length > 0 || costDrift(row.order, costGuides).length > 0 ? accountHoldNote(row.order.status) : "",
        ...row.order.lines.flatMap((line) => [line.title, line.sku, line.variant ?? ""]),
      ].some((value) => value.toLocaleLowerCase("es").includes(query)),
    );
  }, [attention, canManageOrderMoney, costGuides, priceGuides, query]);

  const orderWork = useMemo(() => {
    let yours = 0;
    let ownerMoney = 0;
    for (const queue of attention) {
      const money = attentionQueueIsOwnerMoney(queue.id);
      if (!canManageOrderMoney && money) ownerMoney += queue.rows.length;
      else yours += queue.rows.length;
    }
    return { yours, ownerMoney };
  }, [attention, canManageOrderMoney]);
  const syncWorkCount = useMemo(
    () =>
      storeOrders.filter(
        (order) => awaitsDropiNumber(order) || needsIncidenceDropiNumber(order) || needsClosedDropiNumber(order),
      ).length,
    [storeOrders],
  );

  const storeCards = [
    { label: "Registrados", ...storeSummary.registered, hint: "Sin cancelados ni devueltos. No es cobro." },
    { label: "Confirmados", ...storeSummary.confirmed, hint: "Ya confirmados. No es cobro." },
    { label: "Entregados", ...storeSummary.delivered, hint: "Estado entregado. No es cobro." },
    { label: "Cobrados", ...storeSummary.collected, hint: "Marcados cobrados. No es utilidad." },
  ];

  const opsCards = ops ? buildOpsCards(ops, canOpenInbox) : [];

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <DashboardHeader
        greetingName={greetingName}
        canManageOrderMoney={canManageOrderMoney}
        orderWorkYours={orderWork.yours}
        canOpenInbox={canOpenInbox}
        ops={ops}
        agentPendingSummary={agentPendingSummary}
        agentPendingCount={agentPendingCount}
        syncWorkCount={syncWorkCount}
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
        storeCards={storeCards}
        storeSummary={storeSummary}
        periodShift={periodShift}
        canManageOrderMoney={canManageOrderMoney}
      />

      <DashboardEntradasPanel
        orderWorkYours={orderWork.yours}
        orderWorkOwnerMoney={orderWork.ownerMoney}
        syncWorkCount={syncWorkCount}
        canManageOrderMoney={canManageOrderMoney}
      />

      <DashboardProductSection
        productResults={productResults}
        productRows={productRows}
        widerStorePeriod={widerStorePeriod}
        storePeriod={storePeriod}
        basis={basis}
        storeInPeriod={storeInPeriod}
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />

      <DashboardAttentionSection
        waiting={waiting}
        attentionEmpty={attention.length === 0}
        storeOrders={storeOrders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </div>
  );
}