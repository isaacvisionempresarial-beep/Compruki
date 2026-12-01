import { freightFormAmounts } from "@/components/panel/order-panel-money-freight-derived-amounts";
import type { FreightFormDerivedInput } from "@/components/panel/order-panel-money-freight-derived-props";
import { freightFormPreviews } from "@/components/panel/order-panel-money-freight-derived-preview";

export { freightFormFlags } from "@/components/panel/order-panel-money-freight-derived-flags";

export function freightFormDerived(input: FreightFormDerivedInput) {
  const amounts = freightFormAmounts(input);
  const previews = freightFormPreviews({ ...input, ...amounts });

  return {
    withoutCost: amounts.withoutCost,
    canSaveReturn: amounts.canSaveReturn,
    returnReady: amounts.returnReady,
    shipInvalid: amounts.shipInvalid,
    collectionInvalid: amounts.collectionInvalid,
    canSave: amounts.canSave,
    returnPreview: previews.returnPreview,
    realizedPreview: previews.realizedPreview,
  };
}
