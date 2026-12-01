import { AGENT_ROLES } from "@/lib/agents/roles";

export const editableAgentConfigIds = new Set(
  AGENT_ROLES.filter(
    (role) =>
      role.priority === "P0-IA" ||
      role.id === "AG-05" ||
      role.id === "AG-06" ||
      role.id === "AG-07" ||
      role.id === "AG-08" ||
      role.id === "AG-09" ||
      role.id === "AG-10" ||
      role.id === "AG-11",
  ).map((role) => role.id),
);

export type SaveAgentConfigState = { error: string | null; message: string | null };
