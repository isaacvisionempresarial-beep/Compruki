"use client";

import { CatalogSkuCostApplyButtons } from "@/components/panel/catalog-sku-cost-apply-buttons";
import { CatalogSkuCostApplyActionsStatus } from "@/components/panel/catalog-sku-cost-apply-actions-status";
import type { SkuCostState } from "@/server/store-actions";

export function SkuCostApplyActions({
  canManageCommerce,
  pending,
  dirty,
  countedLabel,
  outsideLabel,
  countedCount,
  outsideCount,
  savedCostNumbers,
  state,
  onApply,
}: {
  canManageCommerce: boolean;
  pending: boolean;
  dirty: boolean;
  countedLabel: string;
  outsideLabel: string;
  countedCount: number;
  outsideCount: number;
  savedCostNumbers: string[];
  state: SkuCostState;
  onApply: (scope: "cuentan" | "fuera") => void;
}) {
  return (
    <>
      <CatalogSkuCostApplyActionsStatus savedCostNumbers={savedCostNumbers} state={state} />
      <CatalogSkuCostApplyButtons
        canManageCommerce={canManageCommerce}
        pending={pending}
        dirty={dirty}
        countedLabel={countedLabel}
        outsideLabel={outsideLabel}
        countedCount={countedCount}
        outsideCount={outsideCount}
        onApply={onApply}
      />
    </>
  );
}
