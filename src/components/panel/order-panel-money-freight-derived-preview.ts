import { formatCop } from "@/lib/format";
import {
  orderRealizedMargin,
  previewMarginsWithFreight,
  type StoreOrder,
} from "@/lib/store-order";

export function freightFormPreviews({
  order,
  showShipping,
  showReturn,
  withoutCost,
  canSaveReturn,
  canSaveDelivered,
  returnAmount,
  shipAmount,
  collectionAmount,
  showCollection,
}: {
  order: StoreOrder;
  showShipping: boolean;
  showReturn: boolean;
  withoutCost: boolean;
  canSaveReturn: boolean;
  canSaveDelivered: boolean;
  returnAmount: number | null;
  shipAmount: number | null;
  collectionAmount: number | null;
  showCollection: boolean;
}) {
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

  return { returnPreview, realizedPreview };
}
