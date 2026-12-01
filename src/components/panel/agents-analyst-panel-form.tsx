import { runAnalystAction } from "@/server/agent-panel-actions";
import { PanelFormSubmit, PreservedFilterInputs } from "@/components/panel/panel-agent-form-parts";

export function AgentsAnalystPanelForm({ marginSku, explorerQuery, explorerCategory, creatorSku, enabled }: { marginSku: string; explorerQuery: string; explorerCategory: string; creatorSku: string; enabled: boolean }) {
  return (
    <form action={runAnalystAction} className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Calcular</p>
      <PreservedFilterInputs q={explorerQuery} categoria={explorerCategory} sku={creatorSku} />
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">SKU (opcional)</span>
        <input name="marginSku" disabled={!enabled} defaultValue={marginSku} placeholder="Vacío = todos los productos"
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55" />
      </label>
      <PanelFormSubmit enabled={enabled}>Calcular</PanelFormSubmit>
    </form>
  );
}
