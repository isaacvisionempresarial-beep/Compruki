import { type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";
import type { DropiAdvertisement, DropiProbe } from "@/server/dropi-read";
import type { ProbeOpenAIState } from "@/server/openai-actions";

export type ConnectionsScreenPanelsProps = {
  plannedDomain: string;
  siteUrl: string | null;
  oauthCallback: string;
  storeHome: string;
  connection: DropiConnectionState;
  jobs: DropiQueuedJob[];
  healthOk: boolean;
  tenantPilotOk: boolean;
  openaiConnected: boolean;
  openaiKeyConfigured: boolean;
  canProbeOpenAI: boolean;
  openaiProbe: ProbeOpenAIState;
  openaiAction: (payload: FormData) => void;
  openaiPending: boolean;
  advertisement: DropiAdvertisement | null;
  inspect: (payload: FormData) => void;
  inspecting: boolean;
  probe: DropiProbe | null;
  action: (payload: FormData) => void;
  pending: boolean;
};
