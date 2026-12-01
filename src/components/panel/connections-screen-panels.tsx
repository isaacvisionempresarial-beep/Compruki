import { ConnectionsScreenProbes } from "@/components/panel/connections-screen-probes";
import { ConnectionsScreenStack } from "@/components/panel/connections-screen-stack";
import type { ConnectionsScreenPanelsProps } from "@/components/panel/connections-screen-panels-props";

export type { ConnectionsScreenPanelsProps } from "@/components/panel/connections-screen-panels-props";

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
}: ConnectionsScreenPanelsProps) {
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
