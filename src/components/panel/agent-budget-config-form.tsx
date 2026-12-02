"use client";

import { AgentBudgetConfigFormView } from "@/components/panel/agent-budget-config-form-view";
import type { AgentBudgetConfigFormProps } from "@/components/panel/agent-budget-config-form-props";

export type { AgentBudgetRoleCard } from "@/components/panel/agent-budget-config-form-types";

export function AgentBudgetConfigForm(props: AgentBudgetConfigFormProps) {
  return <AgentBudgetConfigFormView {...props} />;
}
