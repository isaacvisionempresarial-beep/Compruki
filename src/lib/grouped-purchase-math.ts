import { dropiShipGroupKey } from "@/lib/dropi-ship-group";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";

type ShipLine = {
  quantity: number;
  product: { sku: string; dropiShipGroupId?: string } | null | undefined;
};

/** Unidades extras (después de la primera) por cada grupo de envío real (con código). */
export function sameShipExtraUnits(lines: ShipLine[]): number {
  const byGroup = new Map<string, number>();
  for (const line of lines) {
    if (!line.product) continue;
    const group = (line.product.dropiShipGroupId ?? "").trim();
    if (!group) continue;
    const key = dropiShipGroupKey({ sku: line.product.sku, dropiShipGroupId: group });
    byGroup.set(key, (byGroup.get(key) ?? 0) + Math.max(0, Math.floor(line.quantity)));
  }
  let extras = 0;
  for (const qty of byGroup.values()) {
    if (qty > 1) extras += qty - 1;
  }
  return extras;
}

export function sameShipDiscountCop(lines: ShipLine[], settings: GroupedPurchaseSettings): number {
  if (!settings.enabled || settings.sameShipDiscountCop <= 0) return 0;
  return sameShipExtraUnits(lines) * Math.max(0, Math.floor(settings.sameShipDiscountCop));
}
