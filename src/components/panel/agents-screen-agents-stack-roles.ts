import { agentIsOn } from "@/components/panel/agents-screen-shared";
import { LATER_ROLE_EXCLUDE } from "@/components/panel/agents-screen-agents-stack-roles-constants";
import type { AgentCenterView } from "@/server/agent-gateway";

type Role = AgentCenterView["roles"][number];

export function resolveAgentsStackRoles(view: AgentCenterView) {
  const p0 = view.roles.filter((role) => role.priority === "P0-IA");
  const pick = (id: string) => view.roles.find((role) => role.id === id);
  const ag05 = pick("AG-05");
  const ag06 = pick("AG-06");
  const ag07 = pick("AG-07");
  const ag08 = pick("AG-08");
  const ag09 = pick("AG-09");
  const ag10 = pick("AG-10");
  const ag11 = pick("AG-11");
  const budgetRoles: Role[] = [
    ...p0,
    ...[ag05, ag06, ag07, ag08, ag09, ag10, ag11].filter((role): role is Role => Boolean(role)),
  ];
  const later = view.roles.filter(
    (role) => role.priority !== "P0-IA" && !LATER_ROLE_EXCLUDE.has(role.id),
  );
  const ag02 = agentIsOn(view, "AG-02");
  const ag03 = agentIsOn(view, "AG-03");
  const ag04 = agentIsOn(view, "AG-04");
  const ag08On = agentIsOn(view, "AG-08");
  const ag10On = agentIsOn(view, "AG-10");

  return {
    budgetRoles,
    later,
    ag05,
    ag06,
    ag07,
    ag08,
    ag09,
    ag10,
    ag11,
    ag02,
    ag03,
    ag04,
    ag08On,
    ag10On,
  };
}
