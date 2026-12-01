"use client";

import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";

export function DashboardAgentPendingPanelSummary({ agentPendingSummary, canApproveCatalog }: {
  agentPendingSummary: AgentPendingSummary;
  canApproveCatalog: boolean;
}) {
  return (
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
  );
}