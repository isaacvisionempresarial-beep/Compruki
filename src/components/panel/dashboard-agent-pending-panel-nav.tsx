"use client";

import Link from "next/link";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";

export function DashboardAgentPendingPanelNav({
  agentPendingSummary,
}: {
  agentPendingSummary: AgentPendingSummary;
}) {
  return (
    <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
      <Link href="/panel/agentes#pendientes-humanos" className="inline-flex h-8 items-center rounded-[10px] border border-line bg-canvas px-2.5 text-sm font-semibold text-ink hover:bg-subtle">
        Abrir bandeja
      </Link>
      {agentPendingSummary.preguntas > 0 ? (
        <Link
          href="/panel/catalogo?filtro=preguntas"
          className="inline-flex h-8 items-center rounded-[10px] border border-line bg-canvas px-2.5 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Catálogo
        </Link>
      ) : null}
      {agentPendingSummary.seguimientos > 0 ? (
        <Link
          href="/panel/clientes"
          className="inline-flex h-8 items-center rounded-[10px] border border-line bg-canvas px-2.5 text-sm font-semibold text-ink hover:bg-subtle"
        >
          Clientes
        </Link>
      ) : null}
    </nav>
  );
}
