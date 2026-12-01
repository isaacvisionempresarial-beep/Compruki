import { searchExplorerAction } from "@/server/agent-panel-actions";
import type { ExplorerShortlist } from "@/server/agent-explorer";

export function AgentsExplorerSearchForm({
  explorer,
  creatorSku,
  enabled,
}: {
  explorer: ExplorerShortlist;
  creatorSku: string;
  enabled: boolean;
}) {
  return (
    <form
      action={searchExplorerAction}
      className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_12rem_auto]"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-3">Filtro</p>
      {creatorSku ? <input type="hidden" name="sku" value={creatorSku} /> : null}
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Buscar</span>
        <input
          name="q"
          defaultValue={explorer.query}
          disabled={!enabled}
          placeholder="SKU, título o variante"
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Categoría</span>
        <select
          name="categoria"
          defaultValue={explorer.category}
          disabled={!enabled}
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
        >
          <option value="">Todas</option>
          {explorer.categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          disabled={!enabled}
          className="inline-flex h-9 w-full items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55 sm:w-auto"
        >
          Buscar
        </button>
      </nav>
    </form>
  );
}