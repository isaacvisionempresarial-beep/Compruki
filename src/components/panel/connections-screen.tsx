"use client";

import { useActionState } from "react";
import { ConnectionsDropiPausePanel } from "@/components/panel/connections-dropi-pause-panel";
import { ConnectionsScreenIntro } from "@/components/panel/connections-screen-intro";
import { ConnectionsScreenPanels } from "@/components/panel/connections-screen-panels";
import {
  advertisementInitial,
  openaiInitial,
  probeInitial,
} from "@/components/panel/connections-screen-shared";
import { type DropiConnectionState, type DropiQueuedJob } from "@/lib/dropi-provider";
import { inspectDropiAuthorization, probeOfficialDropi } from "@/server/dropi-read";
import { probeOpenAIAction } from "@/server/openai-actions";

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
}: {
  healthOk: boolean;
  tenantPilotOk: boolean;
  openaiConnected?: boolean;
  openaiKeyConfigured?: boolean;
  connection: DropiConnectionState;
  jobs: DropiQueuedJob[];
  canProbeOpenAI?: boolean;
  siteUrl?: string | null;
  plannedDomain?: string;
}) {
  const publicBase = siteUrl ?? `https://${plannedDomain}`;
  const oauthCallback = `${publicBase}/auth/dropi/callback`;
  const storeHome = `${publicBase}/tienda`;
  const [probe, action, pending] = useActionState(probeOfficialDropi, probeInitial);
  const [advertisement, inspect, inspecting] = useActionState(inspectDropiAuthorization, advertisementInitial);
  const [openaiProbe, openaiAction, openaiPending] = useActionState(probeOpenAIAction, openaiInitial);

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <ConnectionsScreenIntro />
      <ConnectionsDropiPausePanel />
      <ConnectionsScreenPanels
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
        advertisement={advertisement}
        inspect={inspect}
        inspecting={inspecting}
        probe={probe}
        action={action}
        pending={pending}
      />
    </div>
  );
}
