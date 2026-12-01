import type { ExplorerShortlist } from "@/server/agent-explorer";
import { AgentsExplorerResultsCard } from "@/components/panel/agents-explorer-results-card";
import { AgentsExplorerResultsBullets, AgentsExplorerResultsEmpty } from "@/components/panel/agents-explorer-results-notes";

export function AgentsExplorerResults({ explorer }: { explorer: ExplorerShortlist }) {
  return (
    <>
      <p className="mt-2 text-sm text-muted">
        Selección: {explorer.results.length} producto{explorer.results.length === 1 ? "" : "s"}{explorer.query ? ` · «${explorer.query}»` : ""}{explorer.category ? ` · ${explorer.category}` : ""}{" · "}fuente {explorer.via === "openai" ? "OpenAI" : "local"}{explorer.costEstimateCop > 0 ? ` · costo est. ${explorer.costEstimateCop} COP` : ""}
      </p>
      {explorer.bullets.length > 0 ? <AgentsExplorerResultsBullets bullets={explorer.bullets} /> : null}
      {explorer.results.length === 0 ? <AgentsExplorerResultsEmpty /> : <ul className="mt-3 grid gap-2 md:grid-cols-2">{explorer.results.map((product) => <AgentsExplorerResultsCard key={product.sku} product={product} />)}</ul>}
    </>
  );
}
