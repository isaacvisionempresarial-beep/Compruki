import { ConnectionsPlatformOpenAI } from "@/components/panel/connections-platform-openai";
import { ConnectionsPlatformPanelAgents } from "@/components/panel/connections-platform-panel-agents";
import type { ConnectionsPlatformPanelProps } from "@/components/panel/connections-platform-panel-props";

export function ConnectionsPlatformPanel({
  healthOk,
  tenantPilotOk,
  openaiConnected,
  openaiKeyConfigured,
  canProbeOpenAI,
  openaiProbe,
  openaiAction,
  openaiPending,
}: ConnectionsPlatformPanelProps) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="plataforma">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Local</p>
      <h2 id="plataforma" className="mt-0.5 text-sm font-semibold">
        Plataforma COMPRUKI
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Estado local del piloto. El checkout no depende de Dropi ni de OpenAI.
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
        <li className="rounded-[10px] border border-line px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Listo</p>
          <p className="mt-0.5 font-semibold">{healthOk ? "OK · /api/health" : "Incompleto"}</p>
        </li>
        <li className="rounded-[10px] border border-line px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda piloto</p>
          <p className="mt-0.5 font-semibold">{tenantPilotOk ? "tienda-piloto" : "No responde"}</p>
        </li>
        <ConnectionsPlatformOpenAI
          openaiConnected={openaiConnected}
          openaiKeyConfigured={openaiKeyConfigured}
          canProbeOpenAI={canProbeOpenAI}
          openaiProbe={openaiProbe}
          openaiAction={openaiAction}
          openaiPending={openaiPending}
        />
        <ConnectionsPlatformPanelAgents />
      </ul>
    </section>
  );
}