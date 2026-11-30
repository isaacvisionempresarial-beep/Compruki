"use client";

import { useActionState } from "react";
import { ConnectionsAdvertisementPanel } from "@/components/panel/connections-advertisement-panel";
import { ConnectionsBlockedPanel } from "@/components/panel/connections-blocked-panel";
import { ConnectionsDomainPanel } from "@/components/panel/connections-domain-panel";
import { ConnectionsDropiPausePanel } from "@/components/panel/connections-dropi-pause-panel";
import { ConnectionsPlatformPanel } from "@/components/panel/connections-platform-panel";
import { ConnectionsProbePanel } from "@/components/panel/connections-probe-panel";
import { ConnectionsRequirementsPanel } from "@/components/panel/connections-requirements-panel";
import {
  advertisementInitial,
  openaiInitial,
  probeInitial,
} from "@/components/panel/connections-screen-shared";
import { ConnectionsSyncLinkPanel } from "@/components/panel/connections-sync-link-panel";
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
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Operación</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Conexiones</h1>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        Dropi está en pausa a propósito: no hay envío automático ni OAuth. WhatsApp y OpenAI se gestionan en sus pantallas.
        El total guardado no cambia.
      </p>

      <ConnectionsDropiPausePanel />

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

      <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
        <ConnectionsAdvertisementPanel advertisement={advertisement} inspect={inspect} inspecting={inspecting} />

        <ConnectionsProbePanel probe={probe} action={action} pending={pending} />

        <ConnectionsSyncLinkPanel />
      </div>
    </div>
  );
}