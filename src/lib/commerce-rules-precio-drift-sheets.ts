import { attentionSheetText, closeSheetText, orderPriceStayNote, priceDrift } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

type Order = ReturnType<typeof order>;
export const at = (price: number) => [{ sku: "SKU-1", price }];

export function precioDriftSheets(current: Order, pending: Order, countedPrice: Order) {
  return {
    sameSheet: attentionSheetText([pending], [], true, at(80_000)), movedSheet: attentionSheetText([pending], [], true, at(90_000)),
    countedSheet: attentionSheetText([countedPrice], [], true, at(90_000)), staySame: orderPriceStayNote(current, at(80_000)),
    stayMoved: orderPriceStayNote(current, at(90_000)), stayPending: orderPriceStayNote(pending, at(90_000)),
    closeMoved: closeSheetText([pending], "hoy", "creados", [], at(90_000)), closeSame: closeSheetText([pending], "hoy", "creados", [], at(80_000)),
    closeBare: closeSheetText([pending], "hoy", "creados"), sameDrift: priceDrift(current, at(80_000)), emptyDrift: priceDrift(current, []),
  };
}
