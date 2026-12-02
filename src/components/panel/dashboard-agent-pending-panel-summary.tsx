"use client";

import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";

export function DashboardAgentPendingPanelSummary({ agentPendingSummary, canApproveCatalog }: { agentPendingSummary: AgentPendingSummary; canApproveCatalog: boolean }) {
  const s = agentPendingSummary;
  const parts = [`${s.pedidos} pedido${s.pedidos === 1 ? "" : "s"}`, `${s.borradores} borrador${s.borradores === 1 ? "" : "es"}`, `${s.preguntas} pregunta${s.preguntas === 1 ? "" : "s"}`, `${s.seguimientos} seguimiento${s.seguimientos === 1 ? "" : "s"}`];
  return (
    <div className="min-w-0">
      <h2 id="pendientes-agentes-home" className="text-sm font-semibold">Bandeja · {s.total} pendiente{s.total === 1 ? "" : "s"}</h2>
      <p className="mt-0.5 text-xs text-muted">{parts.join(" · ")}{canApproveCatalog ? "" : ". Aprobar lo guarda el propietario."}</p>
    </div>
  );
}
