import { ConnectionsBlockedPanel } from "@/components/panel/connections-blocked-panel";
import { ConnectionsDomainPanel } from "@/components/panel/connections-domain-panel";
import { ConnectionsPlatformPanel } from "@/components/panel/connections-platform-panel";
import { ConnectionsRequirementsPanel } from "@/components/panel/connections-requirements-panel";
import { type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";
import type { ProbeOpenAIState } from "@/server/openai-actions";

export function ConnectionsScreenStack({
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
}) {
  return (
    <div className="mt-3 space-y-3">
      <ConnectionsDomainPanel
        plannedDomain={plannedDomain}
        siteUrl={siteUrl}
        oauthCallback={oauthCallback}
        storeHome={storeHome}
      />
      <ConnectionsRequirementsPanel plannedDomain={plannedDomain} connection={connection} jobs={jobs} />
      <ConnectionsPlatformPanel
        healthOk={healthOk}
        tenantPilotOk={tenantPilotOk}
        openaiConnected={openaiConnected}
        openaiKeyConfigured={openaiKeyConfigured}
        canProbeOpenAI={canProbeOpenAI}
        openaiProbe={openaiProbe}
        openaiAction={openaiAction}
        openaiPending={openaiPending}
      />
      <ConnectionsBlockedPanel />
    </div>
  );
}
