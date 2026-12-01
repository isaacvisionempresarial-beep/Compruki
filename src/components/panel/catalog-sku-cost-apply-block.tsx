import type { SkuCostState } from "@/server/store-actions";
import { SkuCostApplyActions } from "@/components/panel/catalog-sku-cost-apply-actions";
import { SkuCostApplyCopy } from "@/components/panel/catalog-sku-cost-apply-copy";
import { skuCostApplyScopeData } from "@/components/panel/catalog-sku-cost-apply-scope";
import type { deriveSkuCostApplyView } from "@/components/panel/catalog-sku-cost-apply-derived";
import type { SkuCostApplyProps } from "@/components/panel/catalog-sku-cost-apply-props";

type Props = Pick<SkuCostApplyProps, "product" | "costPreview" | "canManageCommerce"> & {
  view: ReturnType<typeof deriveSkuCostApplyView>; state: SkuCostState; pending: boolean; action: (payload: FormData) => void;
};

export function SkuCostApplyBlock({ product, costPreview, canManageCommerce, view, state, pending, action }: Props) {
  const applyScope = (scope: "cuentan" | "fuera") => action(skuCostApplyScopeData(product.sku, scope));
  return (
    <div className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-2">
      <SkuCostApplyCopy canManageCommerce={canManageCommerce} plan={view.plan} outsideCopy={view.outsideCopy} costPreview={costPreview} dirty={view.dirty} />
      <SkuCostApplyActions canManageCommerce={canManageCommerce} pending={pending} dirty={view.dirty} countedLabel={view.countedLabel} outsideLabel={view.outsideLabel} countedCount={view.groups.counted.length} outsideCount={view.groups.outside.length} savedCostNumbers={view.saved.costNumbers} state={state} onApply={applyScope} />
    </div>
  );
}
