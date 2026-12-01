import { formatCop } from "@/lib/format";
import type { AgentMonthSpend } from "@/server/agent-gateway";
import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

export function AgentBudgetConfigFormHeader({
  role,
  spend,
  enabled,
  budget,
}: {
  role: AgentBudgetRoleCard;
  spend: AgentMonthSpend;
  enabled: boolean;
  budget: number;
}) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{role.id}</p>
          <h3 className="mt-0.5 text-sm font-semibold">{role.name}</h3>
        </div>
        <span className="shrink-0 rounded-[10px] border border-line px-2 py-1 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
          {enabled ? "Activo" : "Apagado"}
        </span>
      </div>
      <p className="mt-2 text-sm leading-5 text-muted">{role.job}</p>
      <p className="mt-2 text-xs text-muted">
        Este mes: {spend.runCount} corrida{spend.runCount === 1 ? "" : "s"} · costo {formatCop(spend.costEstimateCop)}
        {budget > 0 ? ` · tope ${formatCop(budget)}` : ""}
      </p>
      {budget > 0 ? (
        <div className="mt-2" aria-hidden="true">
          <div className="h-1.5 overflow-hidden rounded-full bg-subtle">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${Math.min(100, Math.round((spend.costEstimateCop / budget) * 100))}%` }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}