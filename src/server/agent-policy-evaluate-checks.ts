import { formatCop } from "@/lib/format";
import type { AgentPolicy } from "@/server/agent-policy-types";

export function agentPolicyFromConfig(input: {
  agentId: string;
  enabled: boolean;
  monthlyBudgetCop: number;
  monthSpendCop: number;
}): AgentPolicy {
  if (!input.enabled) {
    return {
      ok: false,
      code: "disabled",
      reason: `${input.agentId} está apagado. Actívalo en Presupuesto y activación (P0-IA).`,
    };
  }

  if (input.monthlyBudgetCop > 0 && input.monthSpendCop >= input.monthlyBudgetCop) {
    return {
      ok: false,
      code: "over_budget",
      reason: `${input.agentId} superó el tope del mes (${formatCop(input.monthSpendCop)} / ${formatCop(input.monthlyBudgetCop)}). Sube el presupuesto o espera al próximo mes.`,
    };
  }

  return {
    ok: true,
    enabled: input.enabled,
    monthlyBudgetCop: input.monthlyBudgetCop,
    monthSpendCop: input.monthSpendCop,
  };
}

export function agentPolicyVerifyError(agentId: string, kind: "config" | "spend"): AgentPolicy {
  return {
    ok: false,
    code: "disabled",
    reason:
      kind === "config"
        ? `${agentId} no pudo verificar la política. Intenta de nuevo en unos minutos.`
        : `${agentId} no pudo verificar el gasto del mes. Intenta de nuevo en unos minutos.`,
  };
}
