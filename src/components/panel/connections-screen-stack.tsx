import { ConnectionsScreenStackBody } from "@/components/panel/connections-screen-stack-body";
import { type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";
import type { ProbeOpenAIState } from "@/server/openai-actions";

export function ConnectionsScreenStack(
  props: {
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
  },
) {
  return <ConnectionsScreenStackBody {...props} />;
}