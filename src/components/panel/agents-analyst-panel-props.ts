import type { AnalystReading, AnalystToolkit } from "@/server/agent-tools";

export type AgentsAnalystPanelProps = {
  analyst: AnalystToolkit;
  analystReading: AnalystReading | null;
  marginSku: string;
  explorerQuery: string;
  explorerCategory: string;
  creatorSku: string;
  enabled: boolean;
  canApproveCatalog: boolean;
};