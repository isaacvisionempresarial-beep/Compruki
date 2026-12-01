import type { ExplorerShortlist } from "@/server/agent-explorer";
import { AgentsExplorerResultsCard } from "@/components/panel/agents-explorer-results-card";
import { AgentsExplorerResultsListEmpty } from "@/components/panel/agents-explorer-results-list-empty";

export function AgentsExplorerResultsList({ explorer }: { explorer: ExplorerShortlist }) {
  if (explorer.results.length === 0) {
    return <AgentsExplorerResultsListEmpty />;
  }

  return (
    <ul className="mt-3 grid gap-2 md:grid-cols-2">
      {explorer.results.map((product) => (
        <AgentsExplorerResultsCard key={product.sku} product={product} />
      ))}
    </ul>
  );
}