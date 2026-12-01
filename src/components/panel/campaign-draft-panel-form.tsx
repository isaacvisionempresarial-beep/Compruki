"use client";

import { generateCampaignDraftAction } from "@/server/agent-panel-actions";

export function CampaignDraftPanelForm({
  products,
  selectedSku,
  preserveQuery,
  preserveCategory,
  preserveContentSku,
  enabled,
}: {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  preserveQuery: string;
  preserveCategory: string;
  preserveContentSku: string;
  enabled: boolean;
}) {
  return (
    <form
      action={generateCampaignDraftAction}
      className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Generar</p>
      {preserveQuery ? <input type="hidden" name="q" value={preserveQuery} /> : null}
      {preserveCategory ? <input type="hidden" name="categoria" value={preserveCategory} /> : null}
      {preserveContentSku ? <input type="hidden" name="sku" value={preserveContentSku} /> : null}
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Producto</span>
        <select
          name="campanaSku"
          defaultValue={selectedSku}
          disabled={!enabled}
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
        >
          <option value="">Elige un SKU</option>
          {products.map((product) => (
            <option key={product.sku} value={product.sku}>
              {product.title} · {product.sku}
            </option>
          ))}
        </select>
      </label>
      <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          title="Generar no compra anuncios ni cobra en la tienda."
          disabled={!enabled}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          Generar campaña
        </button>
      </nav>
    </form>
  );
}