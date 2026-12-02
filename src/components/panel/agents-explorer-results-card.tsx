import { publicationLabel } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import type { ExplorerShortlist } from "@/server/agent-explorer";
import { AgentsExplorerResultsCardHead, AgentsExplorerResultsCardNav } from "@/components/panel/agents-explorer-results-card-parts";

export function AgentsExplorerResultsCard({ product }: { product: ExplorerShortlist["results"][number] }) {
  return (
    <li className="elevate-1 rounded-[14px] border border-line bg-card px-4 py-3">
      <AgentsExplorerResultsCardHead product={product} />
      <p className="mt-2 text-sm text-muted">{product.category} · {publicationLabel(product)} · Precio de la ficha {formatCop(product.price)}</p>
      <p className="mt-1 text-sm">Margen estimado {formatCop(product.margin)}. No es dinero cobrado.{product.variants.length > 0 ? ` · ${product.variants.length} variantes` : ""}</p>
      <AgentsExplorerResultsCardNav sku={product.sku} />
    </li>
  );
}
