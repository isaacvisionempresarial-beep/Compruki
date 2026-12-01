import Link from "next/link";
import { CentralRouterPanelResultPending } from "@/components/panel/central-router-panel-result-pending";
import type { CentralRouteResult } from "@/server/agent-central";

export function CentralRouterPanelResultBody({ route }: { route: CentralRouteResult }) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resultado</p>
      <p className="mt-0.5 text-sm">
        <span className="font-semibold">Pedido:</span> {route.intent}
      </p>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
        Fuente: {route.via === "openai" ? "OpenAI" : "reglas"}
        {route.costEstimateCop > 0 ? ` · costo est. ${route.costEstimateCop} COP` : ""} · Agentes:{" "}
        {route.agents.join(", ")}
      </p>
      <ul className="space-y-1.5 text-sm text-muted">
        {route.summary.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <CentralRouterPanelResultPending pending={route.pending} />
      {route.suggestedLinks.length > 0 ? (
        <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          {route.suggestedLinks.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}