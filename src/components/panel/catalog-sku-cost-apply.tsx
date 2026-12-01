"use client";

import { useActionState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { type StoredSkuLine } from "@/lib/store-order";
import { applySkuCatalogCostAction, type SkuCostState } from "@/server/store-actions";
import { deriveSkuCostApplyView } from "@/components/panel/catalog-sku-cost-apply-derived";
import { SkuCostApplyActions } from "@/components/panel/catalog-sku-cost-apply-actions";

export const skuCostInitial: SkuCostState = { error: null, saved: 0, scope: null };

export function SkuCostApply({
  product,
  lines,
  amounts,
  costPreview,
  canManageCommerce,
}: {
  product: CatalogProduct;
  lines: StoredSkuLine[];
  amounts: { cost: string; shipping: string; commissions: string };
  costPreview: string;
  canManageCommerce: boolean;
}) {
  const [state, action, pending] = useActionState(applySkuCatalogCostAction, skuCostInitial);
  const view = deriveSkuCostApplyView({ product, lines, amounts, state });
  if (!view.showBlock) return null;

  function applyScope(scope: "cuentan" | "fuera") {
    const data = new FormData();
    data.set("sku", product.sku);
    data.set("scope", scope === "cuentan" ? "cuentan" : "fuera");
    action(data);
  }

  return (
    <div className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pedidos con otra cifra</p>
      <p className="mt-0.5 text-[11px] text-muted">
        {canManageCommerce
          ? "Copia el costo guardado a pedidos. No cambia el precio de cada pedido."
          : "Solo el propietario puede copiar estas cifras a los pedidos."}
      </p>
      {view.plan ? <p className="mt-1 text-[11px] text-warning">{view.plan}</p> : null}
      {view.outsideCopy ? <p className="mt-1 text-[11px]">{view.outsideCopy}</p> : null}
      {costPreview ? <p className="mt-1 text-[11px]">{costPreview}</p> : null}
      {view.dirty ? (
        <p className="mt-1 text-[11px] text-warning">Guarda la ficha primero; usa lo ya guardado.</p>
      ) : null}
      <SkuCostApplyActions
        canManageCommerce={canManageCommerce}
        pending={pending}
        dirty={view.dirty}
        countedLabel={view.countedLabel}
        outsideLabel={view.outsideLabel}
        countedCount={view.groups.counted.length}
        outsideCount={view.groups.outside.length}
        savedCostNumbers={view.saved.costNumbers}
        state={state}
        onApply={applyScope}
      />
    </div>
  );
}