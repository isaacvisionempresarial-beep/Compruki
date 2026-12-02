import { priceDrift, priceDriftNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
import { at, precioDriftSheets } from "@/lib/commerce-rules-precio-drift-sheets";

export function buildPrecioDriftCase() {
  const current = order({ status: "confirmado", number: "P-2030" });
  const pending = order({ status: "pendiente_confirmacion", number: "P-2031" });
  const countedPrice = order({ status: "confirmado", number: "P-2112", providerRef: "DP-2112", customerNotifiedAt: "2026-11-20T16:00:00.000Z", id: "abababab-abab-4bab-8bab-abababababab" });
  const moved = priceDrift(current, at(90_000));
  return { current, pending, countedPrice, moved, movedNote: priceDriftNote(moved), ...precioDriftSheets(current, pending, countedPrice) };
}
