import { ConnectionsBlockedPanel } from "@/components/panel/connections-blocked-panel";
import { ConnectionsDomainPanel } from "@/components/panel/connections-domain-panel";
import { ConnectionsPlatformPanel } from "@/components/panel/connections-platform-panel";
import { ConnectionsRequirementsPanel } from "@/components/panel/connections-requirements-panel";
import type { ConnectionsScreenStackBodyProps } from "@/components/panel/connections-screen-stack-body-props";

export function ConnectionsScreenStackBody({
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
}: ConnectionsScreenStackBodyProps) {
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
