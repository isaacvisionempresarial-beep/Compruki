import { parsePesos } from "@/lib/catalog";
import {
  collectedWithoutCost,
  type StoreOrder,
} from "@/lib/store-order";

export function freightFormAmounts({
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

  return {
    withoutCost,
    returnAmount,
    returnReady,
    canSaveReturn,
    shipAmount,
    collectionAmount,
    shipInvalid,
    collectionInvalid,
    canSaveDelivered,
    canSave,
  };
}
