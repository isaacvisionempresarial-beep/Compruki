import { attentionSheetText, closeSheetText, orderPriceStayNote, priceDrift, priceDriftNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

const at = (price: number) => [{ sku: "SKU-1", price }];

export function buildPrecioDriftCase() {
  const current = order({ status: "confirmado", number: "P-2030" });
  const pending = order({ status: "pendiente_confirmacion", number: "P-2031" });
  const countedPrice = order({ status: "confirmado", number: "P-2112", providerRef: "DP-2112", customerNotifiedAt: "2026-11-20T16:00:00.000Z", id: "abababab-abab-4bab-8bab-abababababab" });
  const moved = priceDrift(current, at(90_000));
  return {
    current, pending, countedPrice, moved, movedNote: priceDriftNote(moved),
    sameSheet: attentionSheetText([pending], [], true, at(80_000)), movedSheet: attentionSheetText([pending], [], true, at(90_000)),
    countedSheet: attentionSheetText([countedPrice], [], true, at(90_000)), staySame: orderPriceStayNote(current, at(80_000)),
    stayMoved: orderPriceStayNote(current, at(90_000)), stayPending: orderPriceStayNote(pending, at(90_000)),
    closeMoved: closeSheetText([pending], "hoy", "creados", [], at(90_000)),
    closeSame: closeSheetText([pending], "hoy", "creados", [], at(80_000)),
    closeBare: closeSheetText([pending], "hoy", "creados"), sameDrift: priceDrift(current, at(80_000)), emptyDrift: priceDrift(current, []),
  };
}
