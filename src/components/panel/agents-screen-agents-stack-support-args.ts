import type { AgentsScreenAgentsStackProps } from "@/components/panel/agents-screen-agents-stack-types";
import type { resolveAgentsStackRoles } from "@/components/panel/agents-screen-agents-stack-roles";

type StackRoles = ReturnType<typeof resolveAgentsStackRoles>;

export function agentsStackSupportArgs(props: AgentsScreenAgentsStackProps, roles: StackRoles) {
  const {
    view,
    analyst,
    analystReading = null,
    marginSku = "",
    explorer,
    creator,
    canApproveCatalog = false,
  } = props;
  return {
    view,
    analyst,
    analystReading,
    marginSku,
    explorer,
    creatorSku: creator.selectedSku,
    budgetRoles: roles.budgetRoles,
    later: roles.later,
    ag04: roles.ag04,
    ag05: roles.ag05,
    ag06: roles.ag06,
    ag07: roles.ag07,
    ag08: roles.ag08,
    ag09: roles.ag09,
    ag10: roles.ag10,
    ag11: roles.ag11,
    canApproveCatalog,
  };
}
