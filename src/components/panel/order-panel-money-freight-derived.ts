import type { StoreOrder } from "@/lib/store-order";
import { freightFormAmounts } from "@/components/panel/order-panel-money-freight-derived-amounts";
import { freightFormPreviews } from "@/components/panel/order-panel-money-freight-derived-preview";

export function freightFormFlags(order: StoreOrder) {
  const showShipping = order.status === "entregado";
  const showCollection = order.status === "entregado" && order.collected;
  const showReturn = order.status === "devuelto";
  return { showShipping, showCollection, showReturn };
}

export function freightFormDerived({
  order,
  showShipping,
  showCollection,
  showReturn,
  shipping,
  returning,
  collection,
}: {
  order: StoreOrder;
  showShipping: boolean;
  showCollection: boolean;
  showReturn: boolean;
  shipping: string;
  returning: string;
  collection: string;
}) {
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
