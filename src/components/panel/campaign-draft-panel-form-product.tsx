"use client";

import type { CampaignDraftPanelFormProps } from "@/components/panel/campaign-draft-panel-form-props";

export function CampaignDraftPanelFormProduct({
  products,
  selectedSku,
  enabled,
}: Pick<CampaignDraftPanelFormProps, "products" | "selectedSku" | "enabled">) {
  return (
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
  );
}
