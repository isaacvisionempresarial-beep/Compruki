import { ConnectionsScreenProbes } from "@/components/panel/connections-screen-probes";
import { ConnectionsScreenStack } from "@/components/panel/connections-screen-stack";
import { type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";
import type { DropiAdvertisement, DropiProbe } from "@/server/dropi-read";
import type { ProbeOpenAIState } from "@/server/openai-actions";

export function ConnectionsScreenPanels({
  plannedDomain,
  siteUrl,
  oauthCallback,
  storeHome,
  connection,
  jobs,
  healthOk,
  tenantPilotOk,
  openaiConnected,
  openaiKeyConfigured,
  canProbeOpenAI,
  openaiProbe,
  openaiAction,
  openaiPending,
  advertisement,
  inspect,
  inspecting,
  probe,
  action,
  pending,
}: {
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
}) {
  return (
    <>
      <ConnectionsScreenStack
        plannedDomain={plannedDomain}
        siteUrl={siteUrl}
        oauthCallback={oauthCallback}
        storeHome={storeHome}
        connection={connection}
        jobs={jobs}
        healthOk={healthOk}
        tenantPilotOk={tenantPilotOk}
        openaiConnected={openaiConnected}
        openaiKeyConfigured={openaiKeyConfigured}
        canProbeOpenAI={canProbeOpenAI}
        openaiProbe={openaiProbe}
        openaiAction={openaiAction}
        openaiPending={openaiPending}
      />
      <ConnectionsScreenProbes
        advertisement={advertisement}
        inspect={inspect}
        inspecting={inspecting}
        probe={probe}
        action={action}
        pending={pending}
      />
    </>
  );
}
