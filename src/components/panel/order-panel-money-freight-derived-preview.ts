import { formatCop } from "@/lib/format";
import { orderRealizedMargin } from "@/lib/store-order";
import { freightDraftFreight, freightReturnPreview } from "@/components/panel/order-panel-money-freight-derived-preview-draft";
import type { FreightFormPreviewsInput } from "@/components/panel/order-panel-money-freight-derived-preview-props";

export function freightFormPreviews(input: FreightFormPreviewsInput) {
  const { order, showShipping, withoutCost, canSaveDelivered } = input;
  const currentRealized = orderRealizedMargin(order);
  const draftFreight = freightDraftFreight(input);
  const returnPreview = freightReturnPreview(input);
  const realizedPreview = showShipping && canSaveDelivered && !withoutCost && draftFreight && draftFreight.realized !== null && draftFreight.realized !== currentRealized
    ? `Si anotas, la utilidad realizada de este pedido queda en ${formatCop(draftFreight.realized)}. El margen estimado no cambia. El total guardado no cambia.`
      : null;
  return { returnPreview, realizedPreview };
}
