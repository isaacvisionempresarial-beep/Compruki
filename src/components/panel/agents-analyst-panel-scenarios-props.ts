import type { AnalystToolkit } from "@/server/agent-tools";

export type AgentsAnalystPanelScenariosProps = {
  scenarios: AnalystToolkit["scenarios"];
  canApproveCatalog: boolean;
};