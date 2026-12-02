import { attentionSheetText, closeSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

export const SAME_GUIDE = [{ sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }];
export const MOVED_GUIDE = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];

export function costoDriftSheets() {
  const pending = order({ status: "pendiente_confirmacion", number: "P-2033" });
  return {
    sameSheet: attentionSheetText([pending], [], true, [], SAME_GUIDE), movedSheet: attentionSheetText([pending], [], true, [], MOVED_GUIDE),
    closeMoved: closeSheetText([pending], "hoy", "creados", [], [], MOVED_GUIDE),
    closeSame: closeSheetText([pending], "hoy", "creados", [], [], SAME_GUIDE), closeEmpty: closeSheetText([pending], "hoy", "creados"),
  };
}
