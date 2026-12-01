"use client";

import { useActionState } from "react";
import { applySkuCatalogCostAction, type SkuCostState } from "@/server/store-actions";
import { deriveSkuCostApplyView } from "@/components/panel/catalog-sku-cost-apply-derived";
import { SkuCostApplyBlock } from "@/components/panel/catalog-sku-cost-apply-block";
import type { SkuCostApplyProps } from "@/components/panel/catalog-sku-cost-apply-props";

export const skuCostInitial: SkuCostState = { error: null, saved: 0, scope: null };

export function SkuCostApply({ product, lines, amounts, costPreview, canManageCommerce }: SkuCostApplyProps) {
  const [state, action, pending] = useActionState(applySkuCatalogCostAction, skuCostInitial);
  const view = deriveSkuCostApplyView({ product, lines, amounts, state });
  if (!view.showBlock) return null;
  return <SkuCostApplyBlock product={product} costPreview={costPreview} canManageCommerce={canManageCommerce} view={view} state={state} pending={pending} action={action} />;
}
