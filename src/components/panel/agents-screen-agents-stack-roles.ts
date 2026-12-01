import { agentIsOn } from "@/components/panel/agents-screen-shared";
import type { AgentCenterView } from "@/server/agent-gateway";

type Role = AgentCenterView["roles"][number];

const LATER_ROLE_EXCLUDE = new Set([
  "AG-05",
  "AG-06",
  "AG-07",
  "AG-08",
  "AG-09",
  "AG-10",
  "AG-11",
]);

export function resolveAgentsStackRoles(view: AgentCenterView) {
  const p0 = view.roles.filter((role) => role.priority === "P0-IA");
  const ag05 = view.roles.find((role) => role.id === "AG-05");
  const ag06 = view.roles.find((role) => role.id === "AG-06");
  const ag07 = view.roles.find((role) => role.id === "AG-07");
  const ag08 = view.roles.find((role) => role.id === "AG-08");
  const ag09 = view.roles.find((role) => role.id === "AG-09");
  const ag10 = view.roles.find((role) => role.id === "AG-10");
  const ag11 = view.roles.find((role) => role.id === "AG-11");
  const budgetRoles: Role[] = [
    ...p0,
    ...(ag05 ? [ag05] : []),
    ...(ag06 ? [ag06] : []),
    ...(ag07 ? [ag07] : []),
    ...(ag08 ? [ag08] : []),
    ...(ag09 ? [ag09] : []),
    ...(ag10 ? [ag10] : []),
    ...(ag11 ? [ag11] : []),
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