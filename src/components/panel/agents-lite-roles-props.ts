import type { AgentCenterView } from "@/server/agent-gateway";

type Role = AgentCenterView["roles"][number];

export type AgentsLiteRolesProps = {
  ag05?: Role;
  ag06?: Role;
  ag07?: Role;
  ag08?: Role;
  ag09?: Role;
  ag10?: Role;
  ag11?: Role;
};
