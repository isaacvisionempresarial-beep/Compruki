import { freightFormAmounts } from "@/components/panel/order-panel-money-freight-derived-amounts";
import type { FreightFormDerivedInput } from "@/components/panel/order-panel-money-freight-derived-props";
import { freightFormPreviews } from "@/components/panel/order-panel-money-freight-derived-preview";

export { freightFormFlags } from "@/components/panel/order-panel-money-freight-derived-flags";

export function freightFormDerived({
  order,
  showShipping,
  showCollection,
  showReturn,
  shipping,
  returning,
  collection,
}: FreightFormDerivedInput) {
  const amounts = freightFormAmounts({
    order,
    showShipping,
    showCollection,
    showReturn,
    shipping,
    returning,
    collection,
  });
  const previews = freightFormPreviews({
    order,
    showShipping,
    showReturn,
    withoutCost: amounts.withoutCost,
    canSaveReturn: amounts.canSaveReturn,
    canSaveDelivered: amounts.canSaveDelivered,
    returnAmount: amounts.returnAmount,
    shipAmount: amounts.shipAmount,
    collectionAmount: amounts.collectionAmount,
    showCollection,
  });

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