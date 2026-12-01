import type { AgentRoleDefinition } from "@/lib/agents/roles-types";
import { AGENT_ROLES_P0 } from "@/lib/agents/roles-catalog-p0";
import { AGENT_ROLES_P1 } from "@/lib/agents/roles-catalog-p1";
import { AGENT_ROLES_P2 } from "@/lib/agents/roles-catalog-p2";

/** Catálogo de diseño del Documento Maestro. No implica que estén desplegados. */
export const AGENT_ROLES: AgentRoleDefinition[] = [
  ...AGENT_ROLES_P0,
  ...AGENT_ROLES_P1,
  ...AGENT_ROLES_P2,
];
