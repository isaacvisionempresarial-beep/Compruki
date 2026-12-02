import { costDrift, costDriftNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
import { MOVED_GUIDE as movedGuide, SAME_GUIDE as sameGuide, costoDriftSheets } from "@/lib/commerce-rules-costo-drift-sheets";

export function costoDriftCaseNotes() {
  const current = order({ status: "confirmado", number: "P-2032" });
  const bare = order({ status: "confirmado", lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }] });
  return {
    sameLen: costDrift(current, sameGuide).length, bareLen: costDrift(bare, movedGuide).length,
    movedNote: costDriftNote(costDrift(current, movedGuide)),
    freightNote: costDriftNote(costDrift(current, [{ sku: "SKU-1", cost: 40_000, shipping: 9_000, commissions: 2_000 }])),
    emptyLen: costDrift(current, []).length, ...costoDriftSheets(),
  };
}
