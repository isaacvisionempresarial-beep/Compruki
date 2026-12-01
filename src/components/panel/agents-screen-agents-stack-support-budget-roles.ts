import type { AgentsScreenAgentsStackSupportProps } from "@/components/panel/agents-screen-agents-stack-support-props";

export function agentsScreenAgentsStackSupportBudgetRoles(
  budgetRoles: AgentsScreenAgentsStackSupportProps["budgetRoles"],
) {
  return budgetRoles.map((role) => ({
    id: role.id,
    name: role.name,
    job: role.job,
    config: role.config,
  }));
}