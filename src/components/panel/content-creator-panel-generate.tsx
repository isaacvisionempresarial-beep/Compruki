import { generateContentDraftsAction } from "@/server/agent-panel-actions";
import { PanelFormSubmit, PreservedFilterInputs } from "@/components/panel/panel-agent-form-parts";
import type { ContentCreatorGenerateFormProps } from "@/components/panel/content-creator-panel-generate-props";

export function ContentCreatorGenerateForm({ products, selectedSku, preserveQuery = "", preserveCategory = "", enabled }: ContentCreatorGenerateFormProps) {
  return (
    <form action={generateContentDraftsAction} className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Generar</p>
      <PreservedFilterInputs q={preserveQuery} categoria={preserveCategory} />
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Producto</span>
        <select name="sku" defaultValue={selectedSku} disabled={!enabled} className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55">
          <option value="">Elige un SKU</option>
          {products.map((product) => <option key={product.sku} value={product.sku}>{product.title} · {product.sku}</option>)}
        </select>
      </label>
      <PanelFormSubmit enabled={enabled} title="Generar no publica.">Generar borradores</PanelFormSubmit>
    </form>
  );
}
