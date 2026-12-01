"use client";

import { AgentBudgetConfigForm } from "@/components/panel/agent-budget-config-form";
import { AgentBudgetPanelUsage } from "@/components/panel/agent-budget-panel-usage";
import type { AgentConfigRow, AgentMonthSpend } from "@/server/agent-gateway";

type RoleCard = {
  id: string;
  name: string;
  job: string;
  config: AgentConfigRow | null;
};

export function AgentBudgetPanel({
  roles,
  monthSpend,
  canEdit = false,
}: {
  roles: RoleCard[];
  monthSpend: {
    periodLabel: string;
    totalCostEstimateCop: number;
    totalRuns: number;
    byAgent: AgentMonthSpend[];
  };
  canEdit?: boolean;
}) {
  const spendById = new Map(monthSpend.byAgent.map((row) => [row.agentId, row]));

  return (
    <section className="mt-6" aria-labelledby="presupuesto-ia">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tope</p>
      <h2 id="presupuesto-ia" className="mt-0.5 text-base font-bold">
        Presupuesto y activación
      </h2>
      <p className="mt-1 text-sm text-muted">
        Activación y tope mensual por rol. Solo el propietario los cambia. Si un rol está apagado o sin presupuesto,
        Enrutar / Buscar / Generar / Calcular se cancelan. OpenAI solo se usa si hay clave y responde; si no, plantilla. El costo estimado no es dinero cobrado.
      </p>

      <AgentBudgetPanelUsage
        periodLabel={monthSpend.periodLabel}
        totalRuns={monthSpend.totalRuns}
        totalCostEstimateCop={monthSpend.totalCostEstimateCop}
      />

      <ul className="mt-3 grid gap-3 md:grid-cols-2">
        {roles.map((role) => (
          <li key={role.id}>
            <AgentBudgetConfigForm
              role={role}
              spend={spendById.get(role.id) ?? { agentId: role.id, runCount: 0, costEstimateCop: 0 }}
              canEdit={canEdit}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}