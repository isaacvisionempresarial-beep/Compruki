import type { ExplorerShortlist } from "@/server/agent-explorer";

export type AgentsExplorerSearchFormProps = {
  explorer: ExplorerShortlist;
  creatorSku: string;
  enabled: boolean;
};