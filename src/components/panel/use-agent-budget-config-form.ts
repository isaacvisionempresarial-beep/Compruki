"use client";

import { useActionState } from "react";
import { saveAgentConfigAction } from "@/server/agent-config-actions";
import type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

export function useAgentBudgetConfigForm(role: AgentBudgetRoleCard) {
  const [state, action, pending] = useActionState(saveAgentConfigAction, { error: null, message: null });
  const enabled = role.config?.enabled === true, budget = role.config?.monthlyBudgetCop ?? 0, notes = role.config?.notes ?? "";
  return { state, action, pending, enabled, budget, notes };
}
