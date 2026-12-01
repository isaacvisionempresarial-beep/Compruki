import {
  attentionSheetText,
  closeSheetText,
  costDrift,
  costDriftNote,
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

export function costoDriftCaseNotes() {
  const current = order({ status: "confirmado", number: "P-2032" });
  const sameGuide = [{ sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }];
  const movedGuide = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
  const bare = order({
    status: "confirmado",
    lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
  });
  const pending = order({ status: "pendiente_confirmacion", number: "P-2033" });
  return {
    sameLen: costDrift(current, sameGuide).length,
    movedNote: costDriftNote(costDrift(current, movedGuide)),
    freightNote: costDriftNote(costDrift(current, [{ sku: "SKU-1", cost: 40_000, shipping: 9_000, commissions: 2_000 }])),
    bareLen: costDrift(bare, movedGuide).length,
    emptyLen: costDrift(current, []).length,
    sameSheet: attentionSheetText([pending], [], true, [], sameGuide),
    movedSheet: attentionSheetText([pending], [], true, [], movedGuide),
    closeMoved: closeSheetText([pending], "hoy", "creados", [], [], movedGuide),
    closeSame: closeSheetText([pending], "hoy", "creados", [], [], sameGuide),
    closeEmpty: closeSheetText([pending], "hoy", "creados"),
  };
}
