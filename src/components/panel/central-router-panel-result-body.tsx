import { CentralRouterPanelResultLinks } from "@/components/panel/central-router-panel-result-links";
import { CentralRouterPanelResultPending } from "@/components/panel/central-router-panel-result-pending";
import type { CentralRouteResult } from "@/server/agent-central";

export function CentralRouterPanelResultBody({ route }: { route: CentralRouteResult }) {
  return (
    <><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resultado</p><p className="mt-0.5 text-sm"><span className="font-semibold">Pedido:</span> {route.intent}</p><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fuente: {route.via === "openai" ? "OpenAI" : "reglas"}{route.costEstimateCop > 0 ? ` · costo est. ${route.costEstimateCop} COP` : ""} · Agentes:{" "}{route.agents.join(", ")}</p>
      <ul className="space-y-1.5 text-sm text-muted">{route.summary.map((line) => <li key={line}>{line}</li>)}</ul>
      <CentralRouterPanelResultPending pending={route.pending} />
      <CentralRouterPanelResultLinks links={route.suggestedLinks} />
    </>
  );
}
