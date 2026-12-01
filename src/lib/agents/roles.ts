export type { AgentPriority, AgentRoleDefinition } from "@/lib/agents/roles-types";
export { AGENT_ROLES } from "@/lib/agents/roles-catalog";
import { AGENT_ROLES } from "@/lib/agents/roles-catalog";
import type { AgentPriority } from "@/lib/agents/roles-types";

export function agentRolesByPriority(priority: AgentPriority) {
  return AGENT_ROLES.filter((role) => role.priority === priority);
}