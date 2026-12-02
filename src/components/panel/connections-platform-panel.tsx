import { ConnectionsPlatformOpenAI } from "@/components/panel/connections-platform-openai";
import { ConnectionsPlatformPanelAgents } from "@/components/panel/connections-platform-panel-agents";
import { ConnectionsPlatformPanelHead } from "@/components/panel/connections-platform-panel-head";
import { ConnectionsPlatformPanelStatus } from "@/components/panel/connections-platform-panel-status";
import type { ConnectionsPlatformPanelProps } from "@/components/panel/connections-platform-panel-props";

export function ConnectionsPlatformPanel({ healthOk, tenantPilotOk, openaiConnected, openaiKeyConfigured, canProbeOpenAI, openaiProbe, openaiAction, openaiPending }: ConnectionsPlatformPanelProps) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="plataforma"><ConnectionsPlatformPanelHead />
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm"><ConnectionsPlatformPanelStatus healthOk={healthOk} tenantPilotOk={tenantPilotOk} />
        <ConnectionsPlatformOpenAI openaiConnected={openaiConnected} openaiKeyConfigured={openaiKeyConfigured} canProbeOpenAI={canProbeOpenAI} openaiProbe={openaiProbe} openaiAction={openaiAction} openaiPending={openaiPending} />
        <ConnectionsPlatformPanelAgents /></ul>
    </section>
  );
}
