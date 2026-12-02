import { formatCop } from "@/lib/format";
import { previewMarginsWithFreight } from "@/lib/store-order";
import type { FreightFormPreviewsInput } from "@/components/panel/order-panel-money-freight-derived-preview-props";

export function freightDraftFreight({ order, showShipping, showReturn, canSaveReturn, canSaveDelivered, returnAmount, shipAmount, collectionAmount, showCollection }: FreightFormPreviewsInput) {
  return showReturn && canSaveReturn ? previewMarginsWithFreight(order, { returnFreight: returnAmount }) : showShipping && canSaveDelivered ? previewMarginsWithFreight(order, { actualShipping: shipAmount, ...(showCollection ? { collectionCost: collectionAmount } : {}) }) : null;
}

export function freightReturnPreview({ showReturn, canSaveReturn, returnAmount }: FreightFormPreviewsInput) {
  return showReturn && canSaveReturn && returnAmount !== null ? `Si anotas, el flete de la devolución resta ${formatCop(returnAmount)} de la utilidad realizada. El total guardado no cambia.` : null;
}
