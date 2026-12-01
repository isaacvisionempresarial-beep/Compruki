"use client";

import { ConnectionsDropiPausePanel } from "@/components/panel/connections-dropi-pause-panel";
import { useConnectionsScreenActions } from "@/components/panel/connections-screen-actions";
import { ConnectionsScreenIntro } from "@/components/panel/connections-screen-intro";
import { ConnectionsScreenPanels } from "@/components/panel/connections-screen-panels";
import type { ConnectionsScreenProps } from "@/components/panel/connections-screen-props";

export function ConnectionsScreen({
  healthOk,
  tenantPilotOk,
  openaiConnected = false,
  openaiKeyConfigured = false,
  connection,
  jobs,
  canProbeOpenAI = false,
  siteUrl = null,
  plannedDomain = "compruki.com",
}: ConnectionsScreenProps) {
  const publicBase = siteUrl ?? `https://${plannedDomain}`;
  const a = useConnectionsScreenActions();

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <ConnectionsScreenIntro />
      <ConnectionsDropiPausePanel />
      <ConnectionsScreenPanels
        plannedDomain={plannedDomain}
        siteUrl={siteUrl}
        oauthCallback={`${publicBase}/auth/dropi/callback`}
        storeHome={`${publicBase}/tienda`}
        connection={connection}
        jobs={jobs}
        healthOk={healthOk}
        tenantPilotOk={tenantPilotOk}
        openaiConnected={openaiConnected}
        openaiKeyConfigured={openaiKeyConfigured}
        canProbeOpenAI={canProbeOpenAI}
        openaiProbe={a.openaiProbe}
        openaiAction={a.openaiAction}
        openaiPending={a.openaiPending}
        advertisement={a.advertisement}
        inspect={a.inspect}
        inspecting={a.inspecting}
        probe={a.probe}
        action={a.action}
        pending={a.pending}
      />
    </div>
  );
}
