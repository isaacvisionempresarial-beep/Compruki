import type { ExplorerShortlist } from "@/server/agent-explorer";
import { AgentsExplorerSearchForm } from "@/components/panel/agents-explorer-search-form";
import { AgentsExplorerResults } from "@/components/panel/agents-explorer-results";

export function AgentsExplorerPanel({
  explorer,
  creatorSku,
  enabled,
  canApproveCatalog,
}: {
  explorer: ExplorerShortlist;
  creatorSku: string;
  enabled: boolean;
  canApproveCatalog: boolean;
}) {
  return (
    <section className="mt-3" aria-labelledby="explorador">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Buscar</p>
      <h2 id="explorador" className="mt-0.5 text-base font-bold">
        Explorador de productos
      </h2>
      <p className="mt-1 text-sm text-muted">
        AG-02: shortlist del catálogo local; si OpenAI responde, ordena y resume. Fuente: {explorer.sourceLabel}.
        Buscar no cambia el catálogo ni cobra. No es Dropi en vivo.
        {canApproveCatalog ? "" : " El precio y la publicación los guarda el propietario."}
      </p>
      {!enabled ? (
        <p role="status" className="mt-2 text-sm font-medium text-coral">
          {canApproveCatalog
            ? "AG-02 está apagado. Actívalo en Presupuesto y activación."
            : "AG-02 está apagado. Lo enciende el propietario en Presupuesto y activación."}
        </p>
      ) : null}

      <AgentsExplorerSearchForm explorer={explorer} creatorSku={creatorSku} enabled={enabled} />
      <AgentsExplorerResults explorer={explorer} />
    </section>
  );
}