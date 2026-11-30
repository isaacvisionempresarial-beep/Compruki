import Link from "next/link";
import { StatusChip } from "@/components/panel/agents-screen-shared";
import type { AgentCenterView } from "@/server/agent-gateway";

export function AgentsScreenHeader({
  status,
  roleLabel,
  canApproveCatalog,
  policyError = null,
}: {
  status: AgentCenterView["status"];
  roleLabel: string;
  canApproveCatalog: boolean;
  policyError?: { agentId: string | null; message: string } | null;
}) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sistema</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Centro de agentes</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted">{status.message}</p>
      <p className="mt-1 text-sm text-muted">
        Sesión: {roleLabel}.{" "}
        {canApproveCatalog
          ? "Puedes aprobar borradores y cambiar presupuesto."
          : "Puedes usar las herramientas y rechazar borradores. Aprobar y el presupuesto los guarda el propietario."}
      </p>

      <div className="elevate-1 mt-4 flex flex-wrap items-center gap-2 rounded-[14px] border border-line bg-card px-3 py-3">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</span>
        <StatusChip label="OpenAI" ok={status.openaiConnected} />
        <StatusChip label="Dropi" ok={status.dropiConnected} />
        <StatusChip label="Checkout independiente" ok={status.checkoutIndependent} positive />
        <Link
          href="/panel/whatsapp"
          className="inline-flex h-7 items-center rounded-[8px] border border-line bg-canvas px-2 text-[11px] font-semibold text-ink hover:bg-subtle"
        >
          Bot WhatsApp (AG-11)
        </Link>
        <Link
          href="/panel/inbox"
          className="inline-flex h-7 items-center rounded-[8px] border border-line bg-canvas px-2 text-[11px] font-semibold text-ink hover:bg-subtle"
        >
          Inbox
        </Link>
      </div>

      {policyError ? (
        <p role="alert" className="mt-3 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {policyError.agentId ? `${policyError.agentId}: ` : null}
          {policyError.message}
        </p>
      ) : null}
    </>
  );
}