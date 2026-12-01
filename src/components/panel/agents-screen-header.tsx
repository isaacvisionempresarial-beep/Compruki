import { AgentsScreenHeaderStatus } from "@/components/panel/agents-screen-header-status";
import type { AgentsScreenHeaderProps } from "@/components/panel/agents-screen-header-props";

export function AgentsScreenHeader({
  status,
  roleLabel,
  canApproveCatalog,
  policyError = null,
}: AgentsScreenHeaderProps) {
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

      <AgentsScreenHeaderStatus status={status} />

      {policyError ? (
        <p role="alert" className="mt-3 rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {policyError.agentId ? `${policyError.agentId}: ` : null}
          {policyError.message}
        </p>
      ) : null}
    </>
  );
}