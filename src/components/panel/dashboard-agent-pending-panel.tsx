"use client";

import Link from "next/link";
import type { AgentPendingSummary } from "@/components/panel/dashboard-shared";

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
            Bandeja · {agentPendingSummary.total} pendiente{agentPendingSummary.total === 1 ? "" : "s"}
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            {agentPendingSummary.pedidos} pedido{agentPendingSummary.pedidos === 1 ? "" : "s"}
            {" · "}
            {agentPendingSummary.borradores} borrador{agentPendingSummary.borradores === 1 ? "" : "es"}
            {" · "}
            {agentPendingSummary.preguntas} pregunta{agentPendingSummary.preguntas === 1 ? "" : "s"}
            {" · "}
            {agentPendingSummary.seguimientos} seguimiento
            {agentPendingSummary.seguimientos === 1 ? "" : "s"}
            {canApproveCatalog ? "" : ". Aprobar lo guarda el propietario."}
          </p>
        </div>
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
      </div>
      <ul className="mt-2 space-y-1">
        {agentPendingSummary.preview.map((item) => (
          <li key={`${item.kind}-${item.id}`} className="truncate text-sm">
            <span className="mr-2 rounded-[8px] border border-line px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
              {item.kind}
            </span>
            <Link href={item.href} className="font-semibold text-accent-strong">
              {item.label}
            </Link>
            <span className="text-muted"> · {item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}