import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";

/** True si el descuento de compra agrupada está activo y tiene valor útil. */
export function groupedPurchaseDiscountActive(settings: GroupedPurchaseSettings): boolean {
  if (!settings.enabled) return false;
  if (settings.mode === "percent") return true;
  return settings.sameShipDiscountCop > 0;
}
