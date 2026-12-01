import type { ExplorerShortlist } from "@/server/agent-explorer";
import { AgentsExplorerResultsCard } from "@/components/panel/agents-explorer-results-card";

export function AgentsExplorerResults({ explorer }: { explorer: ExplorerShortlist }) {
  return (
    <>
      <p className="mt-2 text-sm text-muted">
        Selección: {explorer.results.length} producto{explorer.results.length === 1 ? "" : "s"}
        {explorer.query ? ` · «${explorer.query}»` : ""}
        {explorer.category ? ` · ${explorer.category}` : ""}
        {" · "}
        fuente {explorer.via === "openai" ? "OpenAI" : "local"}
        {explorer.costEstimateCop > 0 ? ` · costo est. ${explorer.costEstimateCop} COP` : ""}
      </p>
      {explorer.bullets.length > 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Lectura</p>
          <ul className="mt-1.5 space-y-1.5 text-sm text-muted">
            {explorer.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {explorer.results.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">No hay coincidencias en el catálogo local.</p>
        </div>
      ) : (
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          {explorer.results.map((product) => (
            <AgentsExplorerResultsCard key={product.sku} product={product} />
          ))}
        </ul>
      )}
    </>
  );
}
