import { parsePesos } from "@/lib/catalog";
import { formatCop } from "@/lib/format";
import {
  collectedWithoutCost,
  orderRealizedMargin,
  previewMarginsWithFreight,
  type StoreOrder,
} from "@/lib/store-order";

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
  const withoutCost = collectedWithoutCost(order);
  const returnAmount = parsePesos(returning);
  const currentReturn = typeof order.returnFreight === "number" ? order.returnFreight : null;
  const returnReady = returnAmount !== null && returnAmount <= 5_000_000;
  const canSaveReturn = showReturn && returnReady && returnAmount !== currentReturn;

  const shipAmount = shipping.trim() ? parsePesos(shipping) : null;
  const collectionAmount = collection.trim() ? parsePesos(collection) : null;
  const currentShip = typeof order.actualShipping === "number" ? order.actualShipping : null;
  const currentCollection = typeof order.collectionCost === "number" ? order.collectionCost : null;
  const shipInvalid = Boolean(shipping.trim()) && (shipAmount === null || shipAmount > 5_000_000);
  const collectionInvalid =
    showCollection && Boolean(collection.trim()) && (collectionAmount === null || collectionAmount > 5_000_000);
  const shipChanged = shipAmount !== currentShip;
  const collectionChanged = showCollection && collectionAmount !== currentCollection;
  const canSaveDelivered = showShipping && !shipInvalid && !collectionInvalid && (shipChanged || collectionChanged);
  const canSave = showReturn ? canSaveReturn : canSaveDelivered;

  const currentRealized = orderRealizedMargin(order);
  const draftFreight =
    showReturn && canSaveReturn
      ? previewMarginsWithFreight(order, { returnFreight: returnAmount })
      : showShipping && canSaveDelivered
        ? previewMarginsWithFreight(order, {
            actualShipping: shipAmount,
            ...(showCollection ? { collectionCost: collectionAmount } : {}),
          })
        : null;
  const returnPreview =
    showReturn && canSaveReturn && returnAmount !== null
      ? `Si anotas, el flete de la devolución resta ${formatCop(returnAmount)} de la utilidad realizada. El total guardado no cambia.`
      : null;
  const realizedPreview =
    showShipping &&
    canSaveDelivered &&
    !withoutCost &&
    draftFreight &&
    draftFreight.realized !== null &&
    draftFreight.realized !== currentRealized
      ? `Si anotas, la utilidad realizada de este pedido queda en ${formatCop(draftFreight.realized)}. El margen estimado no cambia. El total guardado no cambia.`
      : null;

  return {
    withoutCost,
    canSaveReturn,
    returnReady,
    shipInvalid,
    collectionInvalid,
    canSave,
    returnPreview,
    realizedPreview,
  };
}