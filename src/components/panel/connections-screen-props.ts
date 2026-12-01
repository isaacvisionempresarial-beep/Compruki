import { type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";

export type ConnectionsScreenProps = {
  healthOk: boolean;
  tenantPilotOk: boolean;
  openaiConnected?: boolean;
  openaiKeyConfigured?: boolean;
  connection: DropiConnectionState;
  jobs: DropiQueuedJob[];
  canProbeOpenAI?: boolean;
  siteUrl?: string | null;
  plannedDomain?: string;
};
