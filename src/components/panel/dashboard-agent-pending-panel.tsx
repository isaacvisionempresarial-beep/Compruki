"use client";

import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";
import { DashboardAgentPendingPanelList } from "@/components/panel/dashboard-agent-pending-panel-list";
import { DashboardAgentPendingPanelNav } from "@/components/panel/dashboard-agent-pending-panel-nav";

export function DashboardAgentPendingPanel({
  agentPendingSummary,
  canApproveCatalog,
}: {
  agentPendingSummary: AgentPendingSummary;
  canApproveCatalog: boolean;
}) {
  if (agentPendingSummary.total <= 0) return null;
  return (
    <section
      className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2.5 sm:px-4"
      aria-labelledby="pendientes-agentes-home"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 id="pendientes-agentes-home" className="text-sm font-semibold">
            Bandeja · {agentPendingSummary.total} pendiente
            {agentPendingSummary.total === 1 ? "" : "s"}
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            {agentPendingSummary.pedidos} pedido{agentPendingSummary.pedidos === 1 ? "" : "s"}
            {" · "}
            {agentPendingSummary.borradores} borrador
            {agentPendingSummary.borradores === 1 ? "" : "es"}
            {" · "}
            {agentPendingSummary.preguntas} pregunta
            {agentPendingSummary.preguntas === 1 ? "" : "s"}
            {" · "}
            {agentPendingSummary.seguimientos} seguimiento
            {agentPendingSummary.seguimientos === 1 ? "" : "s"}
            {canApproveCatalog ? "" : ". Aprobar lo guarda el propietario."}
          </p>
        </div>
        <DashboardAgentPendingPanelNav agentPendingSummary={agentPendingSummary} />
      </div>
      <DashboardAgentPendingPanelList preview={agentPendingSummary.preview} />
    </section>
  );
}
