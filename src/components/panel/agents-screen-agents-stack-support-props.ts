import type { AgentCenterView } from "@/server/agent-gateway";
import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";
import type { ExplorerShortlist } from "@/server/agent-explorer";

type Role = AgentCenterView["roles"][number];

export type AgentsScreenAgentsStackSupportProps = {
  view: AgentCenterView;
  analyst: AnalystToolkit;
  analystReading: AnalystReading | null;
  marginSku: string;
  explorer: ExplorerShortlist;
  creatorSku: string;
  budgetRoles: Role[];
  later: Role[];
  ag04: boolean;
  ag05?: Role;
  ag06?: Role;
  ag07?: Role;
  ag08?: Role;
  ag09?: Role;
  ag10?: Role;
  ag11?: Role;
  canApproveCatalog: boolean;
};
