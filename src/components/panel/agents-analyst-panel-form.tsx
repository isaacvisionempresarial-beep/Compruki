import { runAnalystAction } from "@/server/agent-panel-actions";

export function AgentsAnalystPanelForm({
  marginSku,
  explorerQuery,
  explorerCategory,
  creatorSku,
  enabled,
}: {
  marginSku: string;
  explorerQuery: string;
  explorerCategory: string;
  creatorSku: string;
  enabled: boolean;
}) {
  return (
    <form
      action={runAnalystAction}
      className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Calcular</p>
      {explorerQuery ? <input type="hidden" name="q" value={explorerQuery} /> : null}
      {explorerCategory ? <input type="hidden" name="categoria" value={explorerCategory} /> : null}
      {creatorSku ? <input type="hidden" name="sku" value={creatorSku} /> : null}
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">SKU (opcional)</span>
        <input
          name="marginSku"
          disabled={!enabled}
          defaultValue={marginSku}
          placeholder="Vacío = todos los productos"
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
        />
      </label>
      <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          disabled={!enabled}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          Calcular
        </button>
      </nav>
    </form>
  );
}